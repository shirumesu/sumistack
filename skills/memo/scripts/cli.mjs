// The one command surface behind `memo <command>` (bin/memo) and `sumistack memo <command>` (bin/sumistack.mjs).
// Memory itself is read and written with file tools; these commands search it, check it and sync it.
import { setup } from "./setup.mjs";

const HELP = `Usage: memo <command>   (the same as sumistack memo <command>)

  map                       What a session start hands the agent for this project: the rules of both
                            MEMORY.md files and the map of every other memory file.
  search <word> [word...]   Lines of this project's and the shared memory that hold the words.
      [--sessions]          Also the turns of this project's past sessions that hold every word.
      [--limit <n>]         At most n results (default 20 lines, 10 turns; never more than 50).
  sessions [--limit <n>]    This project's archived sessions, newest first.
  session <id> [--turn <n>] Part of one session: the turns around n, or its first turns.
  check [--all]             Check this project's and the shared memory against the limits and the
                            entry format; --all checks every project. Exits 1 when something fails.
  sync                      Sync the store with its remote now.
  setup [<repository-url>] [--yes]
                            Clone or create ~/.agents/sumistack-memory and wire Claude Code and Codex to it.
                            Shows each change and asks first; --yes applies them all.`;

// Flags take a value unless listed as switches; --name=value also works.
function parse(args, flags, switches = []) {
  const options = Object.fromEntries([...flags.map(name => [name, null]), ...switches.map(name => [name, false])]);
  const positional = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith("--")) { positional.push(arg); continue; }
    const [name, inline] = arg.slice(2).split(/=(.*)/su);
    if (switches.includes(name)) { options[name] = true; continue; }
    if (!flags.includes(name)) throw new Error(`Unknown option --${name}.\n\n${HELP}`);
    const value = inline === undefined ? args[++index] : inline;
    if (value === undefined) throw new Error(`--${name} needs a value.`);
    options[name] = value;
  }
  return { options, positional };
}

function count(value, name) {
  if (value === null) return undefined;
  if (!/^[1-9]\d*$/u.test(value)) throw new Error(`--${name} needs a positive whole number, not "${value}".`);
  return Number(value);
}

export async function main(args) {
  const [command, ...rest] = args;
  if (!command || command === "--help" || command === "-h" || command === "help") { console.log(HELP); return; }
  if (command === "setup") return setup(rest);
  const { options, positional } = parse(rest, ["limit", "turn"], ["sessions", "all"]);
  const { resolveProject } = await import("./project.mjs");
  const project = () => resolveProject(process.cwd()).projectId;
  const say = text => console.log(text);
  switch (command) {
    case "map": return say((await import("./files.mjs")).context(project()));
    case "search": {
      const search = await import("./search.mjs");
      say(search.searchMemory(project(), positional, count(options.limit, "limit")));
      if (options.sessions) say(`\n${search.searchSessions(project(), positional, count(options.limit, "limit"))}`);
      return;
    }
    case "sessions": return say((await import("./search.mjs")).listSessions(project(), count(options.limit, "limit")));
    case "session": {
      if (positional.length !== 1) throw new Error("Usage: memo session <id> [--turn <n>]");
      return say((await import("./search.mjs")).readSession(project(), positional[0], count(options.turn, "turn") ?? null));
    }
    case "check": {
      const { check } = await import("./check.mjs");
      const { SHARED, projectScope } = await import("./files.mjs");
      const { knownProjects } = await import("./project.mjs");
      const scopes = [SHARED, ...(options.all ? [...knownProjects()].sort() : [project()]).map(projectScope)];
      const problems = scopes.flatMap(scope => check(scope));
      say(problems.length ? problems.join("\n") : `${scopes.join(", ")}: no problems.`);
      if (problems.length) process.exitCode = 1;
      return;
    }
    case "sync": {
      const { sync } = await import("./sync.mjs");
      const result = sync();
      return say(result.kind === "plain" ? "The store has no git repository; nothing to sync." : result.done.length ? result.done.join("; ") : "Already in sync.");
    }
    default: throw new Error(`Unknown command: ${command}\n\n${HELP}`);
  }
}
