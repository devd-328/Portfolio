/** Stamps a visitor collects on the street. Kept in their browser only. */
export const STAMPS = [
    { id: "walk", name: "Walked the street", hint: "Walk all the way to the campfire" },
    { id: "dogs", name: "Met every dog", hint: "Say hello to all five dogs" },
    { id: "cat", name: "Found the cat", hint: "Some say an old game code calls it" },
    { id: "poke", name: "Annoyed Dev", hint: "Dev doesn't like being poked. Over and over." },
    { id: "note", name: "Left a note", hint: "Pin a note on the wall" },
    { id: "anime", name: "Anime fan", hint: "Fans will spot five things on the street" },
    { id: "postcard", name: "Sent a postcard", hint: "Take a postcard of the street" },
] as const;

export type StampId = (typeof STAMPS)[number]["id"];

const KEY = "street-passport";

/** The stamps collected so far, as a comma list, so React can compare it cheaply */
export function readStamps(): string {
    try {
        return localStorage.getItem(KEY) ?? "";
    } catch {
        return ""; // Storage is blocked, as in some private windows
    }
}

export function stamp(id: StampId) {
    const have = readStamps().split(",").filter(Boolean);
    if (have.includes(id)) return;
    try {
        localStorage.setItem(KEY, [...have, id].join(","));
    } catch {
        return;
    }
    window.dispatchEvent(new Event(KEY));
}

export function onStamp(callback: () => void) {
    window.addEventListener(KEY, callback);
    return () => window.removeEventListener(KEY, callback);
}
