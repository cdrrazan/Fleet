// Syntax-checks every shipped browser script with `node --check`.
// Fleet has no build step, so this is the "build": a parse error here would
// break the page in every browser.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const dir = "assets/js";
const files = readdirSync(dir).filter((f) => f.endsWith(".js"));
let failed = 0;

for (const file of files) {
  const path = join(dir, file);
  try {
    execFileSync(process.execPath, ["--check", path], { stdio: "pipe" });
    console.log(`ok   ${path}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL ${path}\n${err.stderr}`);
  }
}

if (failed) process.exit(1);
