/* test-node.js — the entry point a checker looks for.
 *
 * The suite is `test/engine.test.js`, which is where it belongs and which CI runs directly. Every
 * other tool in the fleet runs `node test-node.js` by convention, so this runs it and prints the
 * count in the fleet's own shape.
 */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path");

const run = spawnSync(process.execPath, [path.join(__dirname, "test", "engine.test.js")], { encoding: "utf8", timeout: 300000 });
const out = String(run.stdout || "") + String(run.stderr || "");
const passing = /(\d+)\s+passing/.exec(out);
const failing = /(\d+)\s+failing/.exec(out);
const passed = passing ? Number(passing[1]) : 0;
const failed = failing ? Number(failing[1]) : 0;
console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(run.status === 0 && failed === 0 ? 0 : 1);
