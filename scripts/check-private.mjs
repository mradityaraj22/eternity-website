// Looks for secrets and private data in every file git would publish. Run: npm run check:private
// Extra private words can go in .private-patterns (one regular expression per line, never committed).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const patterns = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\b(gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})/, "GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS key"],
  [/\bsk-[A-Za-z0-9_-]{20,}/, "API key"],
  [/\b(api[_-]?key|secret|password|token)\b\s*[:=]\s*["'][^"']{8,}["']/i, "hard-coded secret"],
  [/\b[\w.+-]+@(?!users\.noreply\.github\.com)[\w-]+\.(com|org|net|in|uk|ac\.uk)\b/i, "email address"],
  [/\/Users\/[a-z]/i, "personal file path"],
];
if (existsSync(".private-patterns")) {
  for (const line of readFileSync(".private-patterns", "utf8").split("\n")) {
    if (line.trim()) patterns.push([new RegExp(line.trim(), "i"), "private pattern"]);
  }
}

const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter((file) => file && existsSync(file));
let found = 0;
for (const file of files) {
  if (/(^|\/)\.env|\.(pem|key|p12|pfx)$|(^|\/)(id_rsa|id_ed25519|credentials\.json)$/.test(file)) {
    console.error(`${file}: environment or key file`);
    found++;
  }
  if (file === "package-lock.json") continue;
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const [pattern, name] of patterns) {
      if (pattern.test(line)) {
        console.error(`${file}:${i + 1}: ${name}`);
        found++;
      }
    }
  });
}
console.log(found ? `${found} problem(s) found` : `ok   ${files.length} files, no secrets or private data found`);
process.exit(found ? 1 : 0);
