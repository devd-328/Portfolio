"use client";

import { useState } from "react";

const LEFT = 4075; // Screen pixels in the street art: between the fishing rod and the campfire, in view on phones too

/** A fried chicken cart that only comes out at night. Dev's days end at KFC. */
export function NightCart({ dark, goTo }: { dark: boolean; goTo: (place: number) => void }) {
    const [talking, setTalking] = useState(false);
    if (!dark) return null;

    return (
        <>
            <button
                type="button"
                aria-label="Look at the fried chicken cart"
                className="night-cart absolute top-[365px] h-[75px] w-[90px] cursor-pointer focus-visible:outline-cream"
                style={{ left: LEFT }}
                onClick={() => {
                    goTo(Math.round((LEFT - 24) / 3)); // Dev stops beside the cart, not in front of it
                    setTalking((now) => !now);
                }}
            />
            {talking && (
                <p
                    role="status"
                    className="pixel-border absolute top-[230px] z-10 w-[220px] -translate-x-1/2 bg-cream p-2 text-center font-pixel text-[24px] leading-[26px] text-plum"
                    style={{ left: LEFT + 45 }}
                >
                    Good day, bad day, deadline day: it ends at KFC.
                </p>
            )}
        </>
    );
}
