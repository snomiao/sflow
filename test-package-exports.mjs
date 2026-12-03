import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { Readable } from "node:stream";

// Run after building: source-level tests cannot catch missing published targets.
const packageJson = JSON.parse(readFileSync(new URL("./package.json", import.meta.url)));
for (const [subpath, conditions] of Object.entries(packageJson.exports)) {
  for (const [condition, target] of Object.entries(conditions)) {
    assert.ok(
      existsSync(new URL(target, import.meta.url)),
      `${subpath} (${condition}) points to missing build output: ${target}`,
    );
  }
}

const alias = await import("sflow/fromNodeStream");
const canonical = await import("sflow/lib/from-node-stream");
assert.equal(alias.fromReadable, canonical.fromReadable);
assert.equal(alias.fromWritable, canonical.fromWritable);
const values = [];
for await (const value of alias.fromReadable(Readable.from(["first", "second"]))) {
  values.push(value);
}
assert.deepEqual(values, ["first", "second"]);
console.log("Package export targets and Node stream aliases work.");
