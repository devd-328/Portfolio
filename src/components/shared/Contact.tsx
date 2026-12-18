"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CampfireScene } from "./Campfire";

const EMAIL = "devdas.tech10@gmail.com";

const links = [
    { label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
    { label: "Phone", text: "0332-8200416", href: "tel:+923328200416" },
    { label: "LinkedIn", text: "dev-das-webdev", href: "https://www.linkedin.com/in/dev-das-webdev/" },
    { label: "GitHub", text: "devd-328", href: "https://github.com/devd-328" },
];

const fieldClass = "h-12 rounded-none border-4 border-plum bg-white text-lg text-plum shadow-none focus-visible:ring-0 focus-visible:outline-4 focus-visible:outline-solid focus-visible:outline-scarf md:text-lg";

export default function Contact() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        setStatus("sending");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            if (!response.ok) {
                // The rate limiter answers in plain text, so the body may not be JSON
                const data = await response.json().catch(() => null);
                throw new Error(data?.error);
            }
            form.reset();
            setStatus("sent");
        } catch (error) {
            const reason = error instanceof Error ? error.message : "";
            setErrorMessage(reason || `Your message was not sent. Try again in a minute, or email me at ${EMAIL}.`);
            setStatus("failed");
        }
    };

    return (
        <div className="bg-night pt-16 text-cream">
            <div className="relative z-10 mx-auto grid max-w-[1228px] gap-x-16 gap-y-12 px-6 lg:grid-cols-[1fr_1.3fr]">
                <div>
                    <h1 className="text-[clamp(54px,7vw,96px)] leading-none">Come sit by the fire</h1>
                    <p className="mt-5 max-w-[44ch] text-xl">
                        Hiring, or have something you want built? Tell me about it. Saying hello is fine too.
                    </p>
                    <dl className="mt-9 flex flex-col gap-4">
                        {links.map((link) => (
                            <div key={link.label} className="flex flex-wrap items-center gap-x-4">
                                <dt className="w-24 font-pixel text-[28px] leading-none">{link.label}</dt>
                                <dd>
                                    <a
                                        href={link.href}
                                        target={link.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center underline focus-visible:outline-cream"
                                    >
                                        {link.text}
                                    </a>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="pixel-border flex flex-col items-start gap-5 bg-cream p-6 text-plum sm:p-8"
                >
                    <Field label="Your name" id="name">
                        <Input id="name" name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
                    </Field>
                    <Field label="Your email" id="email">
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={200}
                            className={fieldClass}
                        />
                    </Field>
                    <Field label="Subject" id="subject">
                        <Input id="subject" name="subject" required maxLength={150} className={fieldClass} />
                    </Field>
                    <Field label="Message" id="message">
                        <Textarea
                            id="message"
                            name="message"
                            required
                            minLength={10}
                            maxLength={5000}
                            rows={6}
                            className={`${fieldClass} h-auto min-h-40`}
                        />
                    </Field>
                    <div className="flex w-full items-end justify-between gap-4">
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="pixel-button cursor-pointer bg-truck text-white disabled:cursor-wait"
                        >
                            {status === "sending" ? "Sending your message" : "Send message"}
                        </button>
                        {/* A red post box. A letter flies into it once the message is sent. */}
                        <div aria-hidden="true" className="relative h-[66px] w-[48px] shrink-0">
                            <div className="post-box absolute inset-0" />
                            {status === "sent" && (
                                <div className="post-letter absolute top-[15px] left-[12px] h-[15px] w-[24px] opacity-0 motion-safe:animate-[letter-fly_1.2s_steps(12)]" />
                            )}
                        </div>
                    </div>
                    <div role="status" className="font-medium">
                        {status === "sent" && "Your message is on its way to my inbox. Thank you."}
                        {status === "failed" && <p className="text-[#8A2F22]">{errorMessage}</p>}
                    </div>
                </form>
            </div>
            <CampfireScene />
        </div>
    );
}

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
    return (
        <div className="w-full">
            <label htmlFor={id} className="mb-1.5 block font-medium">
                {label}
            </label>
            {children}
        </div>
    );
}
