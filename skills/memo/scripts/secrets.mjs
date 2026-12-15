// Likely secrets. `hasKey` guards memory files (the check refuses a file that holds a key);
// `redact` masks them in session archives, which carry free text and shell commands and so need
// more than the token prefixes.
const PREFIXES = [
  String.raw`-----BEGIN [A-Z ]*PRIVATE KEY-----`, String.raw`\bAKIA[0-9A-Z]{16}\b`, String.raw`\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}`,
  String.raw`\bgithub_pat_[A-Za-z0-9_]{20,}`, String.raw`\bsk-(?:ant-)?[A-Za-z0-9_-]{20,}`, String.raw`\bxox[abprs]-[A-Za-z0-9-]{10,}`,
  String.raw`\bAIza[0-9A-Za-z_-]{35}\b`, String.raw`\bglpat-[A-Za-z0-9_-]{20,}`, String.raw`\bnpm_[A-Za-z0-9]{36}\b`,
  String.raw`\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}`,
];
// Only the shapes of real keys: prose about a "token:" or a "password =" setting is not a secret.
const KEYS = PREFIXES.map(source => new RegExp(source, "u"));
export const hasKey = text => KEYS.some(pattern => pattern.test(text));

const MASK = "[redacted]";
// Each rule keeps its first group (the name or prefix) and masks the rest of the match.
const RULES = [
  ...PREFIXES.map(source => [new RegExp(`()${source}`, "gu")]),
  [/(\bauthorization\s*:\s*(?:bearer|basic|token)\s+)[^\s'"]+/giu],
  [/(\bbearer\s+)[A-Za-z0-9._~+/=-]{12,}/giu],
  [/(\b[a-z][a-z0-9+.-]*:\/\/)[^\s/@:]+:[^\s/@]+@/giu, "@"],
  [/(\b[A-Za-z_][A-Za-z0-9_]*(?:TOKEN|SECRET|PASSWORD|PASSWD|PWD|KEY|CREDENTIALS?)[A-Za-z0-9_]*=)[^\s'"]+/gu],
  [/(\b(?:password|passwd|pwd|secret|token|api[_-]?key|access[_-]?key|client[_-]?secret)\s*[=:]\s*)[^\s'"]{4,}/giu],
  [/(--(?:password|passwd|pass|token|api-key|secret)(?:=|\s+))[^\s'"]+/giu],
  [/((?:^|\s)-p)(?=[^\s-])[^\s'"]+/gu],
];

// A long run of mixed-case letters and digits with high entropy reads as a key, not a word,
// path or hash (hashes and UUIDs are single-case hex).
function entropy(text) {
  const counts = new Map();
  for (const char of text) counts.set(char, (counts.get(char) || 0) + 1);
  return [...counts.values()].reduce((sum, n) => sum - (n / text.length) * Math.log2(n / text.length), 0);
}
const looksRandom = token => /[a-z]/u.test(token) && /[A-Z]/u.test(token) && /[0-9]/u.test(token) && entropy(token) >= 4;

export function redact(text) {
  let out = text;
  for (const [pattern, tail = ""] of RULES) out = out.replace(pattern, (match, kept) => `${kept}${MASK}${tail}`);
  return out.replace(/[A-Za-z0-9+/=_-]{32,}/gu, token => looksRandom(token) ? MASK : token);
}
