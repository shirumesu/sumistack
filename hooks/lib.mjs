// Shared by the hook scripts: read the event JSON from stdin, run, print at most one JSON object.
// A failure becomes a systemMessage shown to the user, never a crash, so a broken hook never
// blocks the session. Each hook imports git and the memo scripts only after its fast exits.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { stateDir } from "../skills/memo/scripts/store.mjs";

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

export function sessionId(input) {
  const id = input.session_id;
  if (typeof id !== "string" || !/^[A-Za-z0-9_-]+$/u.test(id)) throw new Error(`Unexpected session_id ${JSON.stringify(id)} in the hook input.`);
  return id;
}

export const digest = text => crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);

// What the hooks remember about one session: a file of [kind, value] lines that is only appended
// to, because hooks of parallel tool calls run at the same time.
const journals = () => path.join(stateDir(), "sessions");
export function journal(session) {
  const file = path.join(journals(), `${session}.jsonl`);
  return {
    read: () => (fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim().split("\n").map(line => JSON.parse(line)) : []),
    add: (kind, value) => {
      fs.mkdirSync(journals(), { recursive: true });
      fs.appendFileSync(file, `${JSON.stringify([kind, value])}\n`);
    },
  };
}

export function dropOldJournals(days = 30) {
  if (!fs.existsSync(journals())) return;
  for (const name of fs.readdirSync(journals())) {
    const file = path.join(journals(), name);
    if (Date.now() - fs.statSync(file).mtimeMs > days * 24 * 60 * 60 * 1000) fs.rmSync(file, { force: true });
  }
}
