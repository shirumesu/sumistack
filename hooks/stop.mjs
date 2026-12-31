#!/usr/bin/env node
// Stop: archive the session, sync when the rules say so, and once the work is done have a fresh
// subagent review what this turn changed in memory.
import { additionalContext, hook, journal, sessionId } from "./lib.mjs";

// Edits since the last review: the files, and the commit the first of them started from.
function unreviewed(entries) {
  const edits = entries.slice(entries.findLastIndex(([kind]) => kind === "reviewed") + 1).filter(([kind]) => kind === "changed").map(([, edit]) => edit);
  return edits.length ? { base: edits[0].base, files: [...new Set(edits.map(edit => edit.file))] } : null;
}

// A file name as one word of a shell command.
const word = file => /^[\p{L}\p{N}._/-]+$/u.test(file) ? file : `'${file.replaceAll("'", "'\\''")}'`;

// While these run the task is not over: they wake the agent again, and it may still write memory.
const WAITING = ["subagent", "workflow", "teammate"];

await hook("Stop", async (input, warnings) => {
  const session = sessionId(input);
  const { git, storeKind } = await import("../skills/memo/scripts/store.mjs");
  const kind = storeKind();
  if (kind === "missing") return {};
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
  if (syncDue()) {
    try { sync(); }
    catch (error) { warnings.push(`Sumistack memo sync failed at the end of this turn; the changes stay local until the next sync. ${error.message}`); }
  }
  const { read, add } = journal(session);
  const edits = unreviewed(read());
  if (!edits || input.background_tasks?.some(task => WAITING.includes(task.type))) return {};
  // The reviewer deletes lines, so the original must be in git history first.
  if (git(["status", "--porcelain", "--", ...edits.files]) !== "") return {};
  add("reviewed", edits.base);
  const changed = git(["diff", "--name-only", "-z", edits.base, "HEAD", "--", ...edits.files]).split("\0").filter(Boolean);
  if (!changed.length) return {};
  return additionalContext("Stop", `This task changed project memory. Start one background subagent (model: sonnet) with exactly this prompt and nothing from this conversation: "Run \`memo review ${edits.base.slice(0, 12)} ${changed.map(word).join(" ")}\` and do what it prints." When it is done, give its result in one line.`);
});
