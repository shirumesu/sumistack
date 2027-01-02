// `sumistack memo setup [<repository-url>] [--yes]`: put this machine's memory store and the
// configuration around it in place. Every change is shown first and applied only when confirmed.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";
import { git, stateDir, storeDir, storeKind } from "./store.mjs";

const home = os.homedir();
const IMPORT_LINE = "@~/.agents/sumistack-memory/AGENTS.md";
const read = file => fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
// git checks the store out with CRLF on Windows, which is no difference between instructions.
const instructions = file => (read(file) ?? "").replaceAll("\r\n", "\n").trim();

function storeStep(url) {
  const dir = storeDir();
  const kind = storeKind(dir);
  if (kind === "plain") {
    throw new Error(`${dir} exists but is not a git repository. Move it aside (for example into ~/.agents/sumistack-memory-backups/) and run setup again; nothing was changed.`);
  }
  if (kind === "git") {
    const remotes = git(["remote"], { cwd: dir }).split("\n");
    const remote = remotes.includes("origin") ? git(["remote", "get-url", "origin"], { cwd: dir }) : null;
    if (url && remote !== url) throw new Error(`${dir} already has ${remote ? `origin ${remote}` : "no origin"}, not ${url}. Change it by hand if that is intended.`);
    return null;
  }
  return url
    ? { title: `Clone ${url} into ${dir}`, apply: () => git(["clone", "-q", url, dir], { cwd: home, timeout: 120000 }) }
    : { title: `Create ${dir} as a local git repository with no remote`, apply: () => { fs.mkdirSync(dir, { recursive: true }); git(["init", "-q"], { cwd: dir }); } };
}

function difference(file, agents) {
  const diff = spawnSync("git", ["diff", "--no-index", "--no-color", "--no-ext-diff", "--ignore-cr-at-eol", "-U0", "--", file, agents], { encoding: "utf8", windowsHide: true });
  if (diff.error) throw diff.error;
  if (diff.status !== 1) throw new Error(`git diff of ${file} and ${agents}: ${diff.stderr.trim() || `exit code ${diff.status}`}`);
  return diff.stdout.slice(diff.stdout.indexOf("\n@@") + 1).replace(/^@@.*$/gmu, "").replace(/^\\ No newline.*\n/gmu, "").trimEnd();
}

// Makes `file` follow the store's AGENTS.md, the one copy of the user's standing instructions.
// `current` is what the file says now, and only the user can choose when the store says otherwise.
function instructionsStep(file, current, title, link) {
  const agents = path.join(storeDir(), "AGENTS.md");
  const stored = instructions(agents);
  const moveIn = () => fs.writeFileSync(agents, `${current}\n`);
  if (!current || current === stored) return { title, apply: link };
  if (!stored) return { title: `${title}, moving its current ${current.split("\n").length} lines into ${agents}`, apply: () => { moveIn(); link(); } };
  const backup = `${file}.${new Date().toISOString().replace(/[:.]/gu, "-")}.bak`;
  return {
    title: `${file} and ${agents} have different instructions ("-" is only in the first, "+" only in the second):\n${difference(file, agents)}\n`,
    choices: {
      1: { title: `Use ${agents}; the other is kept as ${backup}`, apply: () => { fs.copyFileSync(file, backup, fs.constants.COPYFILE_EXCL); link(); } },
      2: { title: `Use ${file}; it replaces the store's for every computer, and git keeps the old text`, apply: () => { moveIn(); link(); } },
    },
  };
}

function claudeStep() {
  const file = path.join(home, ".claude", "CLAUDE.md");
  const current = instructions(file);
  if (current === IMPORT_LINE) return null;
  return instructionsStep(file, current, `Replace ${file} with the single line ${IMPORT_LINE}`, () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `${IMPORT_LINE}\n`);
  });
}

function codexStep() {
  const dir = path.join(home, ".codex");
  if (!fs.existsSync(dir)) return null;
  const file = path.join(dir, "AGENTS.md");
  const agents = path.join(storeDir(), "AGENTS.md");
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat?.isSymbolicLink() && path.resolve(dir, fs.readlinkSync(file)) === agents) return null;
  const current = stat && !stat.isSymbolicLink() ? instructions(file) : "";
  const copy = process.platform === "win32";
  if (copy && current === instructions(agents)) return null;
  const title = copy ? `Copy ${agents} to ${file} (a copy does not follow later changes)` : `Make ${file} a symbolic link to ${agents}`;
  return instructionsStep(file, current, title, () => {
    if (stat) fs.rmSync(file);
    if (copy) fs.copyFileSync(agents, file); else fs.symlinkSync(agents, file);
  });
}

// Claude Code reads and edits the store's files and runs `memo` without asking.
// Auto memory stays off so memory is not split in two.
function settingsStep() {
  const file = path.join(home, ".claude", "settings.json");
  const settings = read(file) === null ? {} : JSON.parse(read(file));
  const permissions = settings.permissions || {};
  const allow = permissions.allow || [];
  const rules = ["Bash(memo *)", "Read(~/.agents/sumistack-memory/**)", "Edit(~/.agents/sumistack-memory/**)"];
  const changes = [
    ...rules.filter(rule => !allow.includes(rule)).map(rule => `permissions.allow += ${rule}`),
    ...(settings.autoMemoryEnabled === false ? [] : ["autoMemoryEnabled = false (move any notes from ~/.claude/projects/*/memory/ into the store first)"]),
  ];
  if (!changes.length) return null;
  return {
    title: `Update ${file}: ${changes.join("; ")}`,
    apply: () => {
      settings.permissions = { ...permissions, allow: [...new Set([...allow, ...rules])] };
      settings.autoMemoryEnabled = false;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`);
    },
  };
}

// The agent edits the store's files, and the hooks keep their state under sumistack-state.
function codexSandboxNote() {
  const config = read(path.join(home, ".codex", "config.toml"));
  if (config === null || !/^\s*sandbox_mode\s*=\s*"workspace-write"/mu.test(config) || (config.includes(storeDir()) && config.includes(stateDir()))) return null;
  return `Codex runs in workspace-write mode and cannot write memory. Add this to ~/.codex/config.toml by hand:\n  [sandbox_workspace_write]\n  writable_roots = ["${storeDir()}", "${stateDir()}"]`;
}

export async function setup(args) {
  const yes = args.includes("--yes");
  const url = args.find(arg => !arg.startsWith("--"));
  if (!yes && !process.stdin.isTTY) {
    throw new Error("setup asks before each change; run it in a terminal, or pass --yes to apply every change.");
  }
  const prompt = yes ? null : readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = async question => (await prompt.question(question)).trim().toLowerCase();
  const confirmed = async step => {
    if (step.choices) {
      if (yes) throw new Error(`${step.title}\n--yes cannot choose between them. Run setup in a terminal without it.`);
      const choices = Object.entries(step.choices).map(([key, choice]) => `  ${key}  ${choice.title}`).join("\n");
      return step.choices[await ask(`${step.title}\n${choices}\nWhich one? [1/2, Enter leaves both as they are] `)]?.apply;
    }
    return yes || ["y", "yes"].includes(await ask(`${step.title}\nApply? [y/N] `)) ? step.apply : undefined;
  };
  const run = async step => {
    if (!step) return;
    const apply = await confirmed(step);
    apply?.();
    console.log(apply ? "  done" : "  skipped");
  };
  try {
    await run(storeStep(url));
    // The other steps read the store, so they are planned only once it exists.
    if (storeKind() === "missing") return;
    for (const plan of [claudeStep, codexStep, settingsStep]) await run(plan());
  } finally { prompt?.close(); }
  const note = codexSandboxNote();
  if (note) console.log(note);
  if (storeKind() === "git" && git(["remote"], { cwd: storeDir() })) {
    git(["ls-remote", "-q", "origin"], { cwd: storeDir(), timeout: 20000 });
    console.log("The remote answers without a prompt, so the hooks can pull and push.");
  }
  console.log("Setup finished.");
}
