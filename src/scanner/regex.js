// src/scanner/regex.js
export const KEYWORDS = [
  "key",
  "free key",
  "dlc",
  "humble",
  "bundle",
  "giveaway",
  "keys"
];

export const KEY_PATTERNS = [
  /[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}/g,
  /[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/g
];
