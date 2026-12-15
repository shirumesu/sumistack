#!/usr/bin/env node
// Stop: check the memory files this turn changed, archive the session, and sync when the rules
// say so. A failed check sends the agent back once with the problems; the same problems a second
// time in one session are shown to the user instead, so a turn can always end.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { hook, sessionId } from "./lib.mjs";

// Memory files with uncommitted changes, grouped by scope: { "projects/x": ["notes/a.md"] }.
function changedMemory(dir, git) {
  const scopes = {};
  for (const rel of git(["ls-files", "-m", "-o", "--exclude-standard", "-z"], { cwd: dir }).split("\0").filter(Boolean)) {
    const match = /^(context|projects\/[^/]+)\/(.+\.md)$/u.exec(rel);
    if (!match || match[2].startsWith("sessions/") || !fs.existsSync(path.join(dir, rel))) continue;
    (scopes[match[1]] ||= []).push(match[2]);
  }
  return scopes;
}

// Whether this session was already sent back with exactly these problems.
function alreadyReported(stateDir, session, problems) {
  const file = path.join(stateDir, "reported.json");
  const seen = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const digest = crypto.createHash("sha256").update(problems.join("\n")).digest("hex");
  if (seen[session] === digest) return true;
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(Object.fromEntries([...Object.entries(seen).filter(([id]) => id !== session).slice(-19), [session, digest]]))}\n`);
  return false;
}

await hook("Stop", async (input, warnings) => {
  const session = sessionId(input);
  const { git, stateDir, storeDir, storeKind } = await import("../skills/memo/scripts/store.mjs");
  const kind = storeKind();
  if (kind === "missing") return {};
  if (kind === "git") {
    const { check } = await import("../skills/memo/scripts/check.mjs");
    const problems = Object.entries(changedMemory(storeDir(), git)).flatMap(([scope, files]) => check(scope, files));
    if (problems.length) {
      const text = `Sumistack memo: the memory files changed in this session break the store's rules. Fix each one (the memo skill has the rules), then finish.\n${problems.join("\n")}`;
      if (!alreadyReported(stateDir(), session, problems)) return { decision: "block", reason: text.slice(0, 4000) };
      warnings.push(text);
    }
  }
  try {
    const { findCodexTranscript } = await import("../skills/memo/scripts/transcript.mjs");
    // Codex exports PLUGIN_ROOT to plugin hooks and may leave transcript_path out.
    const transcript = input.transcript_path || (process.env.PLUGIN_ROOT !== undefined ? findCodexTranscript(session) : null);
    if (!transcript) throw new Error("the hook input has no transcript_path.");
    const { archive } = await import("../skills/memo/scripts/archive.mjs");
    archive({ session, transcript, cwd: input.cwd });
  } catch (error) { warnings.push(`Sumistack memo could not archive this session: ${error.message}`); }
  if (kind !== "git") return {};
  const { sync, syncDue } = await import("../skills/memo/scripts/sync.mjs");
  if (!syncDue()) return {};
  try { sync(); }
  catch (error) { warnings.push(`Sumistack memo sync failed at the end of this turn; the changes stay local until the next sync. ${error.message}`); }
  return {};
});
