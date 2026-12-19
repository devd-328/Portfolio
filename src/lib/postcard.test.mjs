import assert from "node:assert/strict";
import { test } from "node:test";
import { windowLeft } from "./postcard.ts";

test("the postcard window keeps Dev in the middle without running off the street", () => {
    assert.equal(windowLeft(2000, 1152, 4500), 1424);
    assert.equal(windowLeft(100, 1152, 4500), 0); // At the start
    assert.equal(windowLeft(4400, 1152, 4500), 3348); // At the end
    assert.equal(windowLeft(300, 1152, 900), 0); // A street narrower than the card
});
