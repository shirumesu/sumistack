#!/usr/bin/env node
// PostToolUse on a memory file: tell the agent once per session what is wrong with it, and note
// its own edits for the review at the end of the turn. Silent when the file is fine.
import path from "node:path";
import { additionalContext, digest, hook, journal, sessionId } from "./lib.mjs";

// TODO.md is a working list, and other folders belong to other skills.
const REVIEWED = /^(?:instruction\.md|ARCHITECTURE\.md|(?:memory|skills)\/.+\.md)$/u;
// Git knows this object in every repository; it stands for the state before the first commit.
const EMPTY_TREE = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";

await hook("PostToolUse", async input => {
  // A subagent's work is its caller's business, and the reviewer's own edits must not call for a review.
  if (input.agent_id) return {};
  const { git, hasCommits, storeDir } = await import("../skills/memo/scripts/store.mjs");
  const file = path.relative(storeDir(), input.tool_input.file_path).split(path.sep).join("/");
  const [, projectId, rel] = /^projects\/([^/]+)\/(?!sessions\/)(.+\.md)$/u.exec(file) || [];
  if (!rel) return {};
  const { read, add } = journal(sessionId(input));
  if (input.tool_name !== "Read" && REVIEWED.test(rel)) {
    add("changed", { file, base: hasCommits(storeDir()) ? git(["rev-parse", "HEAD"]) : EMPTY_TREE });
  }
  const { fileProblems } = await import("../skills/memo/scripts/check.mjs");
  const { projectDir } = await import("../skills/memo/scripts/files.mjs");
  const { resolveProject } = await import("../skills/memo/scripts/project.mjs");
  const here = resolveProject(input.cwd);
  const told = new Set(read().filter(([kind]) => kind === "told").map(([, value]) => value));
  // The same problem with another character count is the same problem.
  const key = problem => digest(`${file}\n${problem.replace(/\d+ characters/u, "")}`);
  const problems = fileProblems(projectDir(projectId), rel, here.projectId === projectId ? here.checkoutRoot : null)
    .filter(problem => !told.has(key(problem)));
  if (!problems.length) return {};
  for (const problem of problems) add("told", key(problem));
  return additionalContext("PostToolUse", `Memory file ${file}: ${problems.join("; ")}.`);
});
