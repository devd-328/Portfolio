import assert from "node:assert/strict";
import { test } from "node:test";
import { createWalk, nearestStop } from "./street-walk.ts";

const STOPS = [110, 241, 1392];

function setup({ calm = false } = {}) {
    let clock = 0;
    let queued = null;
    const parts = {};
    globalThis.window = { matchMedia: () => ({ matches: calm }), addEventListener() {}, removeEventListener() {} };
    globalThis.performance = { now: () => clock };
    globalThis.requestAnimationFrame = (callback) => ((queued = callback), 1);
    const scene = { clientWidth: 1000, querySelector: (name) => (parts[name] ??= { style: {}, toggleAttribute(key, on) { this[key] = on; } }) };
    const views = [];
    const walk = createWalk(scene, STOPS, (view) => views.push(view));
    const devX = () => (Number(parts['[data-part="dev"]'].style.transform.match(/-?\d+/)[0]) + 36) / 3;
    const run = (seconds) => {
        for (let i = 0; i < seconds * 60; i++) {
            clock += 1000 / 60;
            const callback = queued;
            queued = null;
            callback?.(clock);
        }
    };
    const dogIsIdle = () => parts['[data-part="dog"]']["data-idle"];
    return { walk, views, devX, run, dogIsIdle, isIdle: () => queued === null };
}

test("finds the nearest stop", () => {
    assert.equal(nearestStop(STOPS, 0), 0);
    assert.equal(nearestStop(STOPS, 230), 1);
    assert.equal(nearestStop(STOPS, 9999), 2);
});

test("walks to a stop, then rests", () => {
    const s = setup();
    assert.ok(s.dogIsIdle());
    s.walk.goTo(241);
    s.run(0.5);
    assert.ok(!s.dogIsIdle());
    s.run(3);
    assert.ok(s.dogIsIdle());
    assert.ok(Math.abs(s.devX() - 241) < 3);
    assert.equal(s.views.at(-1).stop, 1);
    assert.ok(s.isIdle());
});

test("stays on the street, and night falls by the end", () => {
    const s = setup();
    s.walk.goTo(99999);
    s.run(20);
    assert.ok(Math.abs(s.devX() - 1392) < 3);
    assert.deepEqual(s.views.at(-1), { stop: 2, dark: true, intro: false, walking: false });
});

test("a tap takes one step, a hold walks until released", () => {
    const s = setup();
    s.walk.walk(1);
    s.walk.halt();
    s.run(2);
    assert.ok(Math.abs(s.devX() - 195) < 3);
    s.walk.walk(1);
    s.run(1);
    s.walk.halt();
    const stoppedAt = s.devX();
    assert.ok(stoppedAt > 290);
    s.run(2);
    assert.equal(s.devX(), stoppedAt);
});

test("with reduced motion, jumps without animating", () => {
    const s = setup({ calm: true });
    s.walk.goTo(241);
    assert.equal(s.devX(), 241);
    assert.ok(s.isIdle());
});

test("the night button works both ways", () => {
    const s = setup();
    s.walk.toggleNight();
    assert.equal(s.views.at(-1).dark, true);
    s.walk.toggleNight();
    assert.equal(s.views.at(-1).dark, false);
});
