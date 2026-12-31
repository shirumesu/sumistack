// Mechanical problems of memory files: too long to be read whole, naming files that are gone, or
// holding a key. The PostToolUse hook asks about the file just read or written; `memo check` about
// a whole project.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { INSTRUCTION, LIMITS, TODO, allFiles, descriptionOf, memoryFiles, projectDir, readingList } from "./files.mjs";
import { hasKey } from "./secrets.mjs";
import { storeDir } from "./store.mjs";

// A build output is named rightly even when it is not there now.
function ignored(checkout, rel) {
  try { execFileSync("git", ["-C", checkout, "check-ignore", "-q", rel], { stdio: "ignore", timeout: 2000 }); return true; }
  catch (error) { if (error.status === 1 || error.status === 128) return false; throw error; }
}

// A link target with a stray "%" is no URL escape; it means itself.
function decoded(target) {
  try { return decodeURI(target); }
  catch (error) { if (error instanceof URIError) return target; throw error; }
}

// Paths the text names that do not exist: relative Markdown links, paths into the store, and
// `dir/file.ext` in backticks whose first directory exists in the repository or in the project's
// memory. Everything else (commands, globs, placeholders, URLs, other machines' paths) is left
// alone, because a false alarm costs more than a missed one. `checkout` is null when the
// repository of this memory is not the one at hand.
function staleReferences(text, file, root, checkout, store = storeDir()) {
  const prose = text.replace(/^(```|~~~)[\s\S]*?^\1/gmu, "");
  const stale = new Set();
  // A link shown as code is an example, not a link.
  for (const [, target] of prose.replace(/`[^`\n]*`/gu, "").matchAll(/\]\(<?([^)\s>#]+)(?:#[^)]*)?>?\)/gu)) {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|~)/iu.test(target)) continue;
    if (!fs.existsSync(path.resolve(path.dirname(file), decoded(target)))) stale.add(target);
  }
  for (const [, code] of prose.matchAll(/`([^`\n]+)`/gu)) {
    const target = code.replace(/(?::\d+)+$/u, "").replace(/\/$/u, "");
    if (/[\s*?<>{}$|…]|:\/\//u.test(target)) continue;
    const inStore = /^~\/\.agents\/sumistack-memory\/(.+)$/u.exec(target)?.[1] ?? (target.startsWith(`${store}/`) ? target.slice(store.length + 1) : null);
    if (inStore !== null) { if (!fs.existsSync(path.join(store, inStore))) stale.add(target); continue; }
    if (!checkout || !/^[^/~.][^/]*\/.*\.[A-Za-z0-9]{1,8}$/u.test(target)) continue;
    const bases = [checkout, root, path.dirname(file)];
    if (!bases.some(base => fs.existsSync(path.join(base, target.split("/")[0]))) || bases.some(base => fs.existsSync(path.join(base, target)))) continue;
    if (!ignored(checkout, target)) stale.add(target);
  }
  return [...stale];
}

// What the reminder tells while a file is in use: over a limit, or a reference that is gone.
// `rel` is the file's path in the project's memory folder.
export function fileProblems(root, rel, checkout, store = storeDir()) {
  const file = path.join(root, rel);
  const text = fs.readFileSync(file, "utf8");
  const problems = [];
  const limit = rel === INSTRUCTION ? LIMITS.instruction : LIMITS.file;
  if (text.length > limit) {
    problems.push(`it has ${text.length} characters (limit ${limit}); ${rel === INSTRUCTION ? "delete what most tasks here do not need, or move it to a file under memory/" : "delete what no longer helps, then split the rest by topic"}`);
  }
  const description = descriptionOf(text);
  if (description?.length > LIMITS.description) problems.push(`its description has ${description.length} characters (limit ${LIMITS.description})`);
  const stale = staleReferences(text, file, root, checkout, store);
  if (stale.length) problems.push(`it names ${stale.join(", ")}, which no longer exist${stale.length === 1 ? "s" : ""}; correct or delete that line`);
  return problems;
}

// Problems of a project's whole memory, one line each.
export function check(projectId, checkout, dir = storeDir()) {
  const root = projectDir(projectId, dir);
  const lines = memoryFiles(root).flatMap(rel => {
    const problems = fileProblems(root, rel, checkout, dir);
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    if (hasKey(text)) problems.push("it holds what looks like a key or token; remove it");
    if (rel !== INSTRUCTION && rel !== TODO && descriptionOf(text) === null) {
      problems.push("it needs frontmatter with `description: <when to read this file>`");
    }
    return problems.map(problem => `projects/${projectId}/${rel}: ${problem}`);
  });
  // A session is shown Markdown files, and of a folder with an index only the index: any other file is
  // found only through one that names it.
  const shown = new Set(memoryFiles(root, { indexed: true }));
  const texts = memoryFiles(root).map(rel => [rel, fs.readFileSync(path.join(root, rel), "utf8")]);
  for (const rel of allFiles(root).filter(item => !shown.has(item))) {
    const name = path.posix.basename(rel).replace(/\.[^.]+$/u, "");
    if (!texts.some(([other, text]) => other !== rel && text.includes(name))) lines.push(`projects/${projectId}/${rel}: no session will find it; name it in the file that leads to it`);
  }
  const length = readingList(projectId, dir).join("\n").length;
  if (length > LIMITS.list) lines.push(`projects/${projectId}/: the reading list every session starts with has ${length} characters (limit ${LIMITS.list}); merge files, or put related ones in a folder with an index file named after it`);
  return lines;
}
