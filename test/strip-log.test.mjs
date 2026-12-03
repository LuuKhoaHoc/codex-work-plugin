// stripLog: runner timestamps go, continuation lines join, token values are hidden.
import fs from "fs";
import assert from "assert";
const src = fs.readFileSync(new URL("../src/work/40-review.jsx", import.meta.url), "utf8");
const at = src.indexOf("function stripLog"), end = src.indexOf("const LOG_TAIL");
const stripLog = new Function(src.slice(at, end) + "; return stripLog;")();
const trace = [
  "2026-12-02T12:36:13.386427Z 00O \u001b[32;1mUploading artifacts...\u001b[0;m",
  "2026-12-02T12:36:13.386500Z 00O+ ok",
  "2026-12-02T12:36:13.4Z 01E url?token=eyJraWQiO next",
  "2026-12-02T12:36:13.5Z 00O section_start:1700000000:step_script\r",
  "2026-12-02T12:36:13.6Z 00O ",
  "2026-12-02T12:36:13.7Z 00O Job succeeded",
  "plain line",
].join("\n");
assert.strictEqual(stripLog(trace), "Uploading artifacts... ok\nurl?token=[hidden] next\n\nJob succeeded\nplain line");
console.log("strip-log ok");
