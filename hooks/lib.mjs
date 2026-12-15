// Shared by the hook scripts: read the event JSON from stdin, run, print at most one JSON object.
// A failure becomes a systemMessage shown to the user, never a crash, so a broken hook never
// blocks the session. Heavy modules (git) are imported inside each hook, after its fast exits.
// SessionStart hands the agent the rules and the file map; Stop checks what the turn wrote to
// memory, archives the session and syncs.
import fs from "node:fs";

export function sessionId(input) {
  const id = input.session_id;
  if (typeof id !== "string" || !/^[A-Za-z0-9_-]+$/u.test(id)) throw new Error(`Unexpected session_id ${JSON.stringify(id)} in the hook input.`);
  return id;
}

export const additionalContext = (event, text) => text ? { hookSpecificOutput: { hookEventName: event, additionalContext: text } } : {};

export async function hook(event, run) {
  const output = {};
  const warnings = [];
  try {
    const input = JSON.parse(fs.readFileSync(0, "utf8"));
    Object.assign(output, await run(input, warnings));
  } catch (error) {
    warnings.push(`Sumistack memo ${event} hook failed. ${error.stack || error.message}`);
  }
  if (warnings.length) output.systemMessage = warnings.join("\n").slice(0, 1500);
  if (Object.keys(output).length) process.stdout.write(`${JSON.stringify(output)}\n`);
}
