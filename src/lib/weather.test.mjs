import assert from "node:assert/strict";
import { test } from "node:test";
import { kindOf } from "./weather.ts";

test("weather codes map to what the street draws", () => {
    const cases = { 0: "clear", 1: "clear", 2: "cloudy", 3: "cloudy", 45: "fog", 48: "fog", 53: "rain", 66: "rain", 71: "snow", 77: "snow", 81: "rain", 86: "snow", 95: "storm", 99: "storm" };
    for (const [code, kind] of Object.entries(cases)) assert.equal(kindOf(Number(code)), kind, `code ${code}`);
});
