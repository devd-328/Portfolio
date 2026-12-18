"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FEATURED_PROJECTS } from "@/content/featured-projects";

const BEST = [
    { ...FEATURED_PROJECTS.shinwari, what: "Restaurant site with WhatsApp ordering and live order tracking" },
    { ...FEATURED_PROJECTS.connectsquare, what: "Campus events platform for Pakistani students, which I founded" },
    { ...FEATURED_PROJECTS.couchsync, what: "Watch films in sync with friends, with video calls and chat" },
];

/** The whole street in 30 seconds, for anyone who has no time to walk it */
export function RecruiterCard({ photoUrl, resumeUrl, children }: { photoUrl: string; resumeUrl: string; children: ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="pixel-border max-h-[88vh] max-w-xl gap-0 overflow-y-auto rounded-none border-0 bg-cream p-7 text-plum shadow-none sm:rounded-none [&>button]:text-plum [&>button]:opacity-100">
                <div className="flex items-center gap-5">
                    <Image
                        src={photoUrl}
                        alt=""
                        width={96}
                        height={120}
                        className="pixel-border h-[120px] w-[96px] shrink-0 object-cover object-[50%_15%]"
                    />
                    <div>
                        <DialogTitle className="font-pixel text-[44px] leading-none font-normal">Dev Das</DialogTitle>
                        <DialogDescription className="mt-1 text-base text-plum">
                            Full-stack developer in Karachi, open to a job or freelance work. React, Next.js, Node.js and
                            Supabase.
                        </DialogDescription>
                    </div>
                </div>

                <h3 className="mt-6 font-pixel text-[30px] leading-none text-truck">Three things I built</h3>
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

                <div className="mt-7 flex flex-wrap gap-4">
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="pixel-button bg-truck text-white">
                        Download resume
                    </a>
                    <Link href="/contact" className="pixel-button bg-marigold text-plum">
                        Contact me
                    </Link>
                </div>
            </DialogContent>
        </Dialog>
    );
}
