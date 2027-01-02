#!/usr/bin/env node
// SessionStart: sync the store, then hand the agent the project's memory (`memo map` prints it)
// and, when the host has no global instruction file of its own, the user's AGENTS.md.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { additionalContext, digest, dropOldJournals, hook, journal, sessionId } from "./lib.mjs";

// Codex sets PLUGIN_ROOT for plugin hooks; Claude Code sets CLAUDECODE.
const GLOBAL_FILES = process.env.PLUGIN_ROOT !== undefined ? [".codex/AGENTS.override.md", ".codex/AGENTS.md"]
  : process.env.CLAUDECODE ? [".claude/CLAUDE.md"]
  : [];

const SETUP = `node "${fileURLToPath(new URL("../bin/sumistack.mjs", import.meta.url))}" memo setup`;
const NOT_SET_UP = `Sumistack memory is not set up on this computer, so this session has no project memory and keeps none. At the end of your first reply, tell the user this in one or two sentences, in their language, with the command to run in their own terminal:

${SETUP} <repository-url>

The URL is their private memory repository, when they already have one from another computer. Without a URL, setup starts an empty store on this computer only. Setup asks before each change. Do not run it yourself: it changes the user's global instructions and your own permissions.`;

function userInstructions(store) {
  const text = file => (fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() : "");
  if (GLOBAL_FILES.some(file => text(path.join(os.homedir(), file)))) return "";
  return text(path.join(store, "AGENTS.md"));
}

await hook("SessionStart", async (input, warnings) => {
  const { storeDir, storeKind } = await import("../skills/memo/scripts/store.mjs");
  const { resolveProject } = await import("../skills/memo/scripts/project.mjs");
  if (storeKind() === "missing") {
    warnings.push(`Sumistack memo: memory is not set up on this computer. Run in a terminal: ${SETUP} [<repository-url>]`);
    // The host may show a warning where the user does not look, so the agent says it too.
    const starts = input.source === "startup" || input.source === "clear";
    return starts && resolveProject(input.cwd).projectId ? additionalContext("SessionStart", NOT_SET_UP) : {};
  }
  const { sync } = await import("../skills/memo/scripts/sync.mjs");
  try { sync(); }
  catch (error) { warnings.push(`Sumistack memo sync failed; this session sees the local copy. ${error.message}`); }
  dropOldJournals();
  const { context } = await import("../skills/memo/scripts/files.mjs");
  const { projectId } = resolveProject(input.cwd);
  const text = [userInstructions(storeDir()), projectId && context(projectId)].filter(Boolean).join("\n\n");
  // A resumed session still has what it was given; it needs the text again only when that changed.
  const { read, add } = journal(sessionId(input));
  if (input.source === "resume" && read().findLast(([kind]) => kind === "sent")?.[1] === digest(text)) return {};
  add("sent", digest(text));
  // Claude Code passes at most 10,000 characters from a hook and cuts the rest to a preview.
  if (text.length > 10000) warnings.push(`Sumistack memo: the session-start text is ${text.length} characters, past the 10,000 a hook may pass, so the agent sees only its beginning. Run \`memo check\` and shorten what it names.`);
  return additionalContext("SessionStart", text);
});
