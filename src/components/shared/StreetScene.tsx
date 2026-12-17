import type { ReactNode } from "react";

interface StreetSceneProps {
    /** The place to centre, in art pixels, as in brain/design/art/street.py */
    x: number;
    label: string;
    children?: ReactNode;
}

/** A still piece of the street. The sky is see-through, so the page colour shows behind it. */
export function StreetScene({ x, label, children }: StreetSceneProps) {
    return (
        <div
            role="img"
            aria-label={label}
            className="relative h-[340px] overflow-clip [image-rendering:pixelated]"
        >
            <div
                className="absolute inset-y-0 w-[4500px] bg-[url(/pixel/street-day.png)] bg-bottom bg-no-repeat"
                // Centres the place, but never shows past the end of the street
                style={{ left: `max(50vw - ${x * 3}px, 100vw - 4500px)` }}
            >
                {children}
            </div>
        </div>
    );
}
