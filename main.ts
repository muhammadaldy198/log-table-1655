import fs from "node:fs";

// Log secret redactor, lane B rebuild 2026-12-18.
// Order is fixed by the brief: keys, then emails on the
// key-masked text, then cards on the result. Keys and cards
// keep the brief's regexes. The email regex dominates CPU on
// megabyte logs, so emails use an '@'-anchored scanner with
// char-code class tables instead of per-character regex tests.
// Every pattern character is ASCII, so latin1 decode/encode
// preserves each non-ASCII byte exactly.
const KEY = /(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function classTable(chars) {
  const table = new Uint8Array(128);
  for (let i = 0; i < chars.length; i++) table[chars.charCodeAt(i)] = 1;
  return table;
}
const ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const LOCAL = classTable(ALNUM + "._%+-");
const DOMAIN = classTable(ALNUM + ".-");
const LETTER = classTable("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz");

function maskEmails(text) {
  const parts = [];
  const n = text.length;
  let i = 0;
  while (i < n) {
    const at = text.indexOf("@", i);
    if (at < 0) {
      parts.push(text.slice(i));
      break;
    }
    let start = at;
    while (start > i) {
      const c = text.charCodeAt(start - 1);
      if (c < 128 && LOCAL[c]) start--;
      else break;
    }
    let end = at + 1;
    while (end < n) {
      const c = text.charCodeAt(end);
      if (c < 128 && DOMAIN[c]) end++;
      else break;
    }
    // Greedy domain: rightmost dot whose following letter run
    // is a TLD of 2+ letters; the match ends after that run,
    // even when more domain characters follow it.
    let cut = -1;
    for (let d = end - 1; d > at + 1; d--) {
      if (text.charCodeAt(d) !== 46) continue;
      let tld = 0;
      while (d + 1 + tld < end) {
        const c = text.charCodeAt(d + 1 + tld);
        if (c < 128 && LETTER[c]) tld++;
        else break;
      }
      if (tld >= 2) {
        cut = d + 1 + tld;
        break;
      }
    }
    if (start < at && cut > at + 1) {
      parts.push(text.slice(i, start), "[EMAIL]");
      i = cut;
    } else {
      parts.push(text.slice(i, at + 1));
      i = at + 1;
    }
  }
  return parts.join("");
}

export function redact(text) {
  const keyed = text.replace(KEY, "[KEY]");
  const mailed = keyed.indexOf("@") < 0 ? keyed : maskEmails(keyed);
  return mailed.replace(CARD, "[CARD]");
}

function main() {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  let inputs = [];
  try {
    inputs = fs.readdirSync(inDir).filter((name) => name.endsWith(".in")).sort();
  } catch {
    inputs = [];
  }
  try {
    fs.mkdirSync(outDir, { recursive: true });
  } catch {}
  for (const name of inputs) {
    const raw = fs.readFileSync(inDir + "/" + name, "latin1");
    fs.writeFileSync(outDir + "/" + name.replace(/\.in$/, ".out"), redact(raw), "latin1");
  }
}

main();
