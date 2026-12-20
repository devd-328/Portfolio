"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ANIME } from "@/content/life";
import { stamp } from "@/lib/passport";
import { cn } from "@/lib/utils";

// Positions are screen pixels in the street art, as in street-day.png
const NODS = [
    { id: "notebook", left: 3712, top: 372, w: 30, h: 15, label: "a black notebook on the bench", says: "A black notebook. Better not write any names in it." },
    { id: "cloth", left: 655, top: 396, w: 36, h: 18, label: "a checkered cloth on the tea stall", says: "Green and black checks. Someone left in a hurry to train." },
    { id: "poster", left: 2722, top: 330, w: 30, h: 42, label: "a poster on the lamp post", says: "Scouts wanted. Must not be afraid of very tall visitors." },
    { id: "rod", left: 3992, top: 338, w: 72, h: 102, label: "a fishing rod by the sea", says: "Someone's fishing rod. Its owner went off to take a very hard exam." },
    { id: "boat", left: 4315, top: 305, w: 90, h: 100, label: "the boat on the sea", says: "A boat sailing west, looking for a land with no war." },
] as const;

/** A kiosk with Dev's top anime, and five things only fans will spot */
export function AnimeCorner({ reveal, goTo, dark }: { reveal: (place: number) => void; goTo: (place: number) => void; dark: boolean }) {
    const [found, setFound] = useState<string[]>([]);
    const [shown, setShown] = useState<(typeof NODS)[number] | null>(null);

    const look = (nod: (typeof NODS)[number]) => {
        goTo(Math.round((nod.left + nod.w / 2) / 3)); // Dev walks over, so the bubble is on screen
        setShown((now) => (now?.id === nod.id ? null : nod));
        if (found.includes(nod.id)) return;
        const next = [...found, nod.id];
        setFound(next);
        if (next.length === NODS.length) stamp("anime");
    };

    return (
        <>
            <Dialog>
                <DialogTrigger asChild>
                    <button
                        id="anime-kiosk"
                        type="button"
                        className={cn(
                            "anime-kiosk absolute top-[330px] left-[3560px] h-[111px] w-[120px] cursor-pointer focus-visible:outline-cream",
                            dark && "brightness-75"
                        )}
                        onFocus={() => reveal(1206)}
                    >
                        <span className="absolute inset-x-0 top-0 font-pixel text-[24px] leading-[24px] text-cream">Anime</span>
                        <span className="sr-only">: see my top eight</span>
                    </button>
                </DialogTrigger>
                <DialogContent className="pixel-border max-h-[88vh] max-w-md gap-0 overflow-y-auto rounded-none border-0 bg-cream p-7 text-plum shadow-none sm:rounded-none [&>button]:text-plum [&>button]:opacity-100">
                    <DialogTitle className="font-pixel text-[44px] leading-none font-normal">My anime shelf</DialogTitle>
                    <DialogDescription className="mt-1 text-base text-plum">
                        I watch a lot of anime. These are my top eight. Fans might spot a few more things on the street.
                    </DialogDescription>
                    <ol className="mt-5 flex flex-col gap-2">
                        {ANIME.map((title, i) => (
                            <li key={title} className="flex items-baseline gap-3">
                                <span className="w-9 font-pixel text-[28px] leading-none text-truck">#{i + 1}</span>
                                {title}
                            </li>
                        ))}
                    </ol>
                    <Link href="/life#anime" className="pixel-button mt-6 bg-marigold text-plum">
                        More about life outside code
                    </Link>
                </DialogContent>
            </Dialog>

            {NODS.map((nod) => (
                <button
                    key={nod.id}
                    type="button"
                    aria-label={`Look at ${nod.label}`}
                    className={cn(
                        "absolute cursor-pointer focus-visible:outline-cream",
                        nod.id !== "boat" && `nod-${nod.id}`,
                        dark && "brightness-75" // Matches the street at night
                    )}
                    style={{ left: nod.left, top: nod.top, width: nod.w, height: nod.h }}
                    onClick={() => look(nod)}
                    onFocus={() => reveal(Math.round((nod.left + nod.w / 2) / 3))}
                />
            ))}
            {shown && (
                <p
                    role="status"
                    className="pixel-border absolute z-10 w-[230px] -translate-x-1/2 bg-cream p-2 text-center font-pixel text-[24px] leading-[26px] text-plum"
                    style={{ left: shown.left + shown.w / 2, top: shown.top - 110 }}
                >
                    {shown.says}
                </p>
            )}
        </>
    );
}
