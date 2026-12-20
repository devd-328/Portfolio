"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { EVENTS } from "@/content/community";
import { FEATURED_PROJECTS } from "@/content/featured-projects";

// Only facts already confirmed in brain/05-CONTENT.md and shown elsewhere on the site
const PROOF = [
    { big: "5", small: "live products on this street" },
    { big: "2", small: "student tech groups I help run" },
    { big: "Founder", small: "of ConnectSquare" },
    { big: String(EVENTS.length), small: "tech events I've worked at" },
];

const BEST = [
    { ...FEATURED_PROJECTS.shinwari, what: "Customers order on WhatsApp and follow their food from kitchen to door." },
    { ...FEATURED_PROJECTS.connectsquare, what: "I founded it so Pakistani students can find campus events and volunteer." },
    { ...FEATURED_PROJECTS.couchsync, what: "Friends far apart watch films in sync, with video calls and live chat." },
];

const WHY = [
    "I finish what I start. Every shop on this street is a real, running product, not a mockup.",
    "I moved from Umerkot to Karachi for computer science, and I've been building ever since.",
    "I take on more, not less: founding ConnectSquare, running two student tech groups and working tech events, all while studying.",
];

/** The whole street in 30 seconds, for anyone who has no time to walk it */
export function RecruiterCard({ photoUrl, resumeUrl, children }: { photoUrl: string; resumeUrl: string; children: ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="pixel-border max-h-[90dvh] max-w-2xl gap-0 overflow-y-auto rounded-none border-0 bg-cream p-0 text-plum shadow-none sm:rounded-none [&>button]:text-cream [&>button]:opacity-100">
                <div className="flex items-center gap-5 bg-plum p-6 text-cream sm:p-7">
                    <Image
                        src={photoUrl}
                        alt=""
                        width={104}
                        height={130}
                        className="h-[130px] w-[104px] shrink-0 border-4 border-cream object-cover object-[50%_15%]"
                    />
                    <div>
                        <DialogTitle className="font-pixel text-[48px] leading-none font-normal">Dev Das</DialogTitle>
                        <p className="mt-2 text-xl leading-snug font-medium">
                            I turn ideas into products people use, and I don&apos;t stop at a demo.
                        </p>
                    </div>
                </div>

                <div className="p-6 sm:p-7">
                    <DialogDescription className="text-base text-plum">
                        Full-stack developer in Karachi, working in React, Next.js, Node.js and Supabase. Ready for a
                        developer role or freelance work.
                    </DialogDescription>

                    <ul className="mt-5 grid grid-cols-2 gap-3">
                        {PROOF.map((item) => (
                            <li key={item.small} className="border-4 border-plum bg-white px-3 py-2.5">
                                <span className="block font-pixel text-[30px] leading-none text-truck">{item.big}</span>
                                <span className="text-sm">{item.small}</span>
                            </li>
                        ))}
                    </ul>

                    <h3 className="mt-7 font-pixel text-[30px] leading-none text-truck">Why bet on me</h3>
                    <ul className="mt-2 flex list-['▸_'] flex-col gap-2 pl-5">
                        {WHY.map((line) => (
                            <li key={line}>{line}</li>
                        ))}
                    </ul>

                    <h3 className="mt-7 font-pixel text-[30px] leading-none text-truck">What I&apos;ve shipped</h3>
                    <ul className="mt-2 flex flex-col gap-3">
                        {BEST.map((project) => (
                            <li key={project.slug}>
                                <Link href={`/projects/${project.slug}`} className="font-medium underline">
                                    {project.name}
                                </Link>
                                <p>{project.what}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link href="/contact" className="pixel-button bg-truck text-white">
                            Let&apos;s talk
                        </Link>
                        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="pixel-button bg-marigold text-plum">
                            Download resume
                        </a>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
