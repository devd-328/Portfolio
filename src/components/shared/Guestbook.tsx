"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GuestNote } from "@/lib/guestbook";
import { stamp } from "@/lib/passport";

const fieldClass =
    "rounded-none border-4 border-plum bg-white text-lg text-plum shadow-none focus-visible:ring-0 focus-visible:outline-4 focus-visible:outline-solid focus-visible:outline-scarf md:text-lg";

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

/** A wall where visitors pin notes. Notes show once Dev approves them in admin. */
export default function Guestbook({ notes }: { notes: GuestNote[] }) {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
    const [error, setError] = useState("");

    const pin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        setStatus("sending");
        try {
            const response = await fetch("/api/guestbook", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            if (!response.ok) throw new Error((await response.json().catch(() => null))?.error);
            form.reset();
            setStatus("sent");
            stamp("note");
        } catch (failure) {
            setError((failure instanceof Error && failure.message) || "Your note did not stick. Try again later.");
            setStatus("failed");
        }
    };

    return (
        <section id="wall" className="bg-road py-24 text-cream">
            <div className="mx-auto grid max-w-[1228px] gap-x-16 gap-y-10 px-6 lg:grid-cols-[1fr_1.6fr]">
                <div>
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Leave a note on the wall</h2>
                    <p className="mt-5 max-w-[44ch]">
                        Say hi, tell me which shop you liked, or which dog you pet first. I read every note before it
                        goes up.
                    </p>
                    <form onSubmit={pin} className="mt-7 flex flex-col items-start gap-4">
                        <label className="flex w-full flex-col gap-1.5 font-medium">
                            Your name
                            <Input name="name" required maxLength={40} autoComplete="given-name" className={`h-12 ${fieldClass}`} />
                        </label>
                        <label className="flex w-full flex-col gap-1.5 font-medium">
                            Your note
                            <Textarea name="message" required maxLength={280} rows={3} className={`min-h-24 ${fieldClass}`} />
                        </label>
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="pixel-button cursor-pointer bg-marigold text-plum focus-visible:outline-cream disabled:cursor-wait"
                        >
                            {status === "sending" ? "Pinning" : "Pin my note"}
                        </button>
                        <p role="status" className="font-medium">
                            {status === "sent" && "Pinned! It goes up on the wall once I've read it."}
                            {status === "failed" && error}
                        </p>
                    </form>
                </div>

                <ul className="grid content-start gap-6 sm:grid-cols-2">
                    {notes.length === 0 && (
                        <li className="pixel-border -rotate-1 bg-cream p-5 text-plum">
                            No notes yet. Yours could be the first on the wall.
                        </li>
                    )}
                    {notes.map((note, i) => (
                        <li key={note.id} className={`pixel-border relative bg-cream p-5 pt-6 text-plum ${TILT[i % TILT.length]}`}>
                            <span aria-hidden="true" className="absolute top-2 left-1/2 size-3 -translate-x-1/2 bg-truck" />
                            <p className="break-words">{note.message}</p>
                            <p className="mt-3 font-pixel text-[26px] leading-none">– {note.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
