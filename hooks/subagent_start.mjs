#!/usr/bin/env node
// SubagentStart: a subagent does not get the session-start text, so tell it where the project's
// standing rules are. One line: most subagents only read and never need them.
import fs from "node:fs";
import path from "node:path";
import { additionalContext, hook } from "./lib.mjs";

await hook("SubagentStart", async input => {
  const { INSTRUCTION, projectDir } = await import("../skills/memo/scripts/files.mjs");
  const { resolveProject } = await import("../skills/memo/scripts/project.mjs");
  const { projectId } = resolveProject(input.cwd);
  if (!projectId) return {};
  const file = path.join(projectDir(projectId), INSTRUCTION);
  return additionalContext("SubagentStart", fs.existsSync(file) ? `Before you change files in this project, read its standing rules: ${file}` : "");
});
