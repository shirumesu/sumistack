#!/usr/bin/env node
// SessionStart (startup, resume, clear, compact, fork): sync the store, then hand the agent the
// rules of the shared and the project's MEMORY.md and the map of every other memory file.
// `memo map` prints the same text.
import { additionalContext, hook } from "./lib.mjs";

await hook("SessionStart", async (input, warnings) => {
  const { refreshCodexCopy, storeKind } = await import("../skills/memo/scripts/store.mjs");
  if (storeKind() === "missing") {
    warnings.push("Sumistack memo: ~/.agents/sumistack-memory does not exist, so memory is unavailable. Run `sumistack memo setup` (node <sumistack>/bin/sumistack.mjs memo setup).");
    return {};
  }
  const { sync } = await import("../skills/memo/scripts/sync.mjs");
  try { sync(); refreshCodexCopy(); }
  catch (error) { warnings.push(`Sumistack memo sync failed; this session sees the local copy. ${error.message}`); }
  const { resolveProject } = await import("../skills/memo/scripts/project.mjs");
  const { context } = await import("../skills/memo/scripts/files.mjs");
  const text = context(resolveProject(input.cwd).projectId);
  // Claude Code passes at most 10,000 characters from a hook and cuts the rest to a preview.
  if (text.length > 10000) warnings.push(`Sumistack memo: the session-start text is ${text.length} characters, past the 10,000 a hook may pass, so the agent sees only its beginning. Run \`memo check\` and shorten what it names.`);
  return additionalContext("SessionStart", text);
});
