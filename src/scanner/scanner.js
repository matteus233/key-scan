// src/scanner/scanner.js
import { KEYWORDS, KEY_PATTERNS } from "./regex.js";

export function scanText(text) {
  const lower = text.toLowerCase();
  if (!KEYWORDS.some(k => lower.includes(k))) return [];

  const found = [];

  for (const pattern of KEY_PATTERNS) {
    const matches = text.match(pattern);
    if (matches) found.push(...matches);
  }

  return [...new Set(found)];
}
