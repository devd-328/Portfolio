import assert from "node:assert/strict";
import { test } from "node:test";
import { onStamp, readStamps, stamp } from "./passport.ts";

test("stamps are kept once each and announced", () => {
    const store = new Map();
    globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
    const target = new EventTarget();
    globalThis.window = target;
    let heard = 0;
    onStamp(() => heard++);

    stamp("dogs");
    stamp("cat");
    stamp("dogs");
    assert.equal(readStamps(), "dogs,cat");
    assert.equal(heard, 2);
});

test("blocked storage reads as no stamps", () => {
    globalThis.localStorage = { getItem: () => { throw new Error("blocked"); } };
    assert.equal(readStamps(), "");
});
