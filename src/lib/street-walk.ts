/** Moves Dev and the dog along the street. Positions are in art pixels, and one art pixel is 3 screen pixels. */

const SCALE = 3;
const WORLD_WIDTH = 4500;
const LEFT_END = 40;
const RIGHT_END = 1392;
const START = 170;
const DOG_GAP = 32;
const STEP = 25;

export type StreetView = { stop: number; dark: boolean; intro: boolean; walking: boolean };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const ramp = (value: number, from: number, to: number) => clamp((value - from) / (to - from), 0, 1);

export function nearestStop(stops: number[], x: number) {
    return stops.reduce((best, stop, i) => (Math.abs(stop - x) < Math.abs(stops[best] - x) ? i : best), 0);
}

export function createWalk(scene: HTMLElement, stops: number[], onChange: (view: StreetView) => void) {
    const part = (name: string) => scene.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const world = part("world");
    const dusk = part("dusk");
    const nightSky = part("night-sky");
    const night = part("night");
    const dev = part("dev");
    const dog = part("dog");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let x = START;
    let dogX = START - DOG_GAP;
    let facing = 1;
    let dogFacing = 1;
    let direction = 0;
    let target: number | null = null;
    let forcedNight: boolean | null = null;
    let pressedAt = 0;
    let frame: number | null = null;
    let lastTime = 0;
    let strides = 0;
    let view: StreetView = { stop: 0, dark: false, intro: true, walking: false };

    // Night falls between two stops, so the menu never sits on a half-dark sky
    const nightness = () => (forcedNight === null ? ramp(x, 610, 700) : Number(forcedNight));
    const camera = () =>
        Math.round(clamp(x * SCALE - scene.clientWidth / 2, 0, Math.max(0, WORLD_WIDTH - scene.clientWidth)));

    function paint() {
        const dark = nightness();
        const cam = camera();
        const sprite = (pace: number) => (frame === null ? 0 : [1, 0, 2, 0][Math.floor(strides / pace) % 4]);

        world.style.transform = `translateX(${-cam}px)`;
        dusk.style.opacity = String(forcedNight === null ? ramp(x, 330, 600) : 0);
        nightSky.style.opacity = night.style.opacity = String(dark);
        dusk.style.backgroundPositionX = nightSky.style.backgroundPositionX = `${-Math.round(cam * 0.15)}px`;
        dev.style.transform = `translateX(${Math.round(x * SCALE - 36)}px) scaleX(${facing})`;
        dev.style.backgroundPositionX = `${-sprite(9) * 72}px`;
        dog.style.transform = `translateX(${Math.round(dogX * SCALE - 51)}px) scaleX(${dogFacing})`;
        dog.style.backgroundPositionX = `${-sprite(6) * 102}px`;
        dog.toggleAttribute("data-idle", frame === null); // Wags its tail when it stops
        dev.style.filter = dog.style.filter = `brightness(${1 - dark * 0.25})`;

        const next = { stop: nearestStop(stops, x), dark: dark > 0.5, intro: x < 300, walking: frame !== null };
        if (
            next.stop !== view.stop ||
            next.dark !== view.dark ||
            next.intro !== view.intro ||
            next.walking !== view.walking
        ) {
            view = next;
            onChange(view);
        }
    }

    function tick(now: number) {
        const seconds = clamp((now - lastTime) / 1000, 0, 0.05);
        lastTime = now;
        strides += seconds * 60;

        let move = direction;
        if (!move && target !== null) {
            if (Math.abs(target - x) < 2) target = null;
            else move = Math.sign(target - x);
        }
        if (move) {
            facing = move;
            x = clamp(x + move * 105 * seconds, LEFT_END, RIGHT_END);
        }

        const dogDistance = x - facing * DOG_GAP - dogX;
        const dogMoves = Math.abs(dogDistance) > 2;
        dogFacing = dogMoves ? Math.sign(dogDistance) : facing;
        if (dogMoves) dogX += dogFacing * Math.min(Math.abs(dogDistance), 125 * seconds);

        frame = move || dogMoves ? requestAnimationFrame(tick) : null;
        paint();
    }

    function start() {
        if (frame !== null) return;
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
    }

    function goTo(place: number) {
        target = clamp(place, LEFT_END, RIGHT_END);
        if (!calm.matches) return start();
        facing = dogFacing = target < x ? -1 : 1;
        x = target;
        dogX = x - facing * DOG_GAP;
        target = null;
        paint();
    }

    function walk(way: 1 | -1) {
        if (calm.matches) return goTo(x + way * STEP);
        if (direction !== way) pressedAt = performance.now();
        direction = way;
        target = null;
        start();
    }

    /** A quick tap takes one step. A longer press has already walked. */
    function halt() {
        const way = direction;
        direction = 0;
        if (way && performance.now() - pressedAt < 200) goTo(x + way * STEP);
    }

    const release = () => {
        direction = 0;
    };
    window.addEventListener("resize", paint);
    window.addEventListener("blur", release);
    paint();

    return {
        goTo,
        walk,
        halt,
        step: (way: 1 | -1) => goTo(x + way * STEP),
        goToStart: () => goTo(START),
        goToScreen: (left: number) => goTo((left + camera()) / SCALE),
        /** Walks to a place only when it is off screen. */
        reveal(place: number) {
            const left = place * SCALE - camera();
            if (left < 40 || left > scene.clientWidth - 40) goTo(place);
        },
        toggleNight() {
            forcedNight = !view.dark;
            paint();
        },
        destroy() {
            if (frame !== null) cancelAnimationFrame(frame);
            window.removeEventListener("resize", paint);
            window.removeEventListener("blur", release);
        },
    };
}
