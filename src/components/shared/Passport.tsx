"use client";

import { useSyncExternalStore } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { onStamp, readStamps, STAMPS } from "@/lib/passport";
import { cn } from "@/lib/utils";

/** The visitor's stamp card for the street */
export function Passport({ className }: { className: string }) {
    const have = useSyncExternalStore(onStamp, readStamps, () => "").split(",");
    const count = STAMPS.filter((s) => have.includes(s.id)).length;

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button type="button" className={className}>
                    Passport {count} of {STAMPS.length}
                </button>
            </DialogTrigger>
            <DialogContent className="pixel-border max-h-[88vh] max-w-lg gap-0 overflow-y-auto rounded-none border-0 bg-cream p-7 text-plum shadow-none sm:rounded-none [&>button]:text-plum [&>button]:opacity-100">
                <DialogTitle className="font-pixel text-[44px] leading-none font-normal">Street passport</DialogTitle>
                <DialogDescription className="mt-1 text-base text-plum">
                    {count === STAMPS.length
                        ? "Every stamp! You know this street better than I do."
                        : "Collect a stamp for each thing you find on the street."}
                </DialogDescription>
                <ul className="mt-6 grid grid-cols-2 gap-4">
                    {STAMPS.map((s, i) => {
                        const got = have.includes(s.id);
                        return (
                            <li
                                key={s.id}
                                className={cn(
                                    "flex min-h-28 flex-col justify-center border-4 p-3 text-center",
                                    got ? "border-truck text-truck" : "border-dashed border-plum/40 text-plum/70",
                                    got && (i % 2 ? "rotate-2" : "-rotate-2")
                                )}
                            >
                                <span className="font-pixel text-[26px] leading-none">{got ? s.name : "?"}</span>
                                {!got && <span className="mt-1 text-sm">{s.hint}</span>}
                                <span className="sr-only">{got ? "Collected" : "Not collected yet"}</span>
                            </li>
                        );
                    })}
                </ul>
            </DialogContent>
        </Dialog>
    );
}
