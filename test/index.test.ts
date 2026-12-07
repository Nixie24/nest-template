import assert from "node:assert/strict";
import { test } from "node:test";
import { greet } from "../src/index.ts";

await test("greet", () => {
    assert.equal(greet("廿肆"), "你好，廿肆");
});
