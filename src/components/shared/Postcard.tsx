"use client";

import { useState, type RefObject } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { stamp } from "@/lib/passport";
import type { PostcardInfo } from "@/lib/postcard";

const FILE = "postcard-from-devs-street.png";

/** A button that turns the street, as it looks now, into a postcard to download or share */
export function Postcard({ scene, info, className }: { scene: RefObject<HTMLElement | null>; info: PostcardInfo; className: string }) {
    const [card, setCard] = useState<{ blob: Blob; url: string } | null>(null);
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);

    const take = async () => {
        setBusy(true);
        setFailed(false);
        try {
            await document.fonts.ready; // The pixel font must be in before the canvas writes with it
            const { drawPostcard } = await import("@/lib/postcard"); // Loaded on the first tap, not with the page
            const blob = await drawPostcard(scene.current!, info);
            setCard({ blob, url: URL.createObjectURL(blob) });
            stamp("postcard");
        } catch {
            setFailed(true);
        } finally {
            setBusy(false);
        }
    };

    const close = () => {
        if (card) URL.revokeObjectURL(card.url);
        setCard(null);
    };

    const file = card && new File([card.blob], FILE, { type: "image/png" });
    const canShare = !!file && typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [file] });

    return (
        <>
            <button type="button" className={className} onClick={take} disabled={busy}>
                {busy ? "Drawing your postcard" : failed ? "Postcard failed. Try again" : "Take a postcard"}
            </button>
            <Dialog open={!!card} onOpenChange={(open) => !open && close()}>
                <DialogContent className="pixel-border max-h-[90vh] max-w-3xl gap-0 overflow-y-auto rounded-none border-0 bg-cream p-6 text-plum shadow-none sm:rounded-none [&>button]:text-plum [&>button]:opacity-100">
                    <DialogTitle className="font-pixel text-[40px] leading-none font-normal">Your postcard</DialogTitle>
                    <DialogDescription className="mt-1 text-base text-plum">
                        The street as you saw it, with today&apos;s date and weather. Keep it, or send it to a friend.
                    </DialogDescription>
                    {card && (
                        // A blob URL, which next/image cannot load
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={card.url}
                            alt="A pixel postcard of Dev's street, with the date and weather"
                            className="pixel-border mt-5 h-auto w-full [image-rendering:pixelated]"
                        />
                    )}
                    <div className="mt-6 flex flex-wrap gap-4">
                        {card && (
                            <a href={card.url} download={FILE} className="pixel-button bg-truck text-white">
                                Download
                            </a>
                        )}
                        {canShare && (
                            <button
                                type="button"
                                className="pixel-button cursor-pointer bg-marigold text-plum"
                                onClick={() =>
                                    navigator
                                        .share({ files: [file!], title: "Greetings from Dev's street", url: "https://devdas-portfolio.vercel.app" })
                                        .catch(() => {}) // Closing the share sheet is not an error
                                }
                            >
                                Share
                            </button>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
