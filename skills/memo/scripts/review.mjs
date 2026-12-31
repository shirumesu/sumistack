// What the reviewer of a memory change is given, and nothing else: the brief, where things are,
// and the diff. The Stop hook has the agent start that reviewer with one `memo review` command.
import fs from "node:fs";
import { projectDir } from "./files.mjs";
import { git, storeDir } from "./store.mjs";

const BRIEF = new URL("../references/review.md", import.meta.url);

// `files` are paths in the store; `here` is the project the command runs in.
export function review(base, files, here, dir = storeDir()) {
  const diff = git(["-c", "core.quotePath=false", "diff", base, "--", ...files], { cwd: dir });
  if (!diff) throw new Error(`Nothing changed since ${base} in ${files.join(", ")}.`);
  const projects = [...new Set(files.map(file => file.split("/")[1]))];
  return [
    fs.readFileSync(BRIEF, "utf8").trim(),
    `## This Change\n\n${projects.map(id => `- Memory: ${projectDir(id, dir)}\n- Repository: ${id === here.projectId ? here.checkoutRoot : `of ${id}, not at hand; judge only what the memory itself shows`}`).join("\n")}`,
    `\`\`\`diff\n${diff}\n\`\`\``,
  ].join("\n\n");
}
