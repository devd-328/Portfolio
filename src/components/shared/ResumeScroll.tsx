"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// From brain/05-CONTENT.md, the facts confirmed from the resume and LinkedIn
const SECTIONS = [
    {
        heading: "Study",
        lines: ["Computer science, SZABIST University, Karachi, 2023 to 2027", "School in Umerkot until 2023"],
    },
    {
        heading: "Work",
        lines: [
            "Founder, ConnectSquare",
            "Web developer, TEDxSMIU, May to November 2026",
            "Trainee sales executive, HumanTek, May to July 2025",
        ],
    },
    {
        heading: "Community",
        lines: [
            "Core team, Google Developer Groups on Campus and AWS Student Builder Group, SZABIST",
            "Volunteer at +92 Disrupt, Slush'D Karachi, CONNEX'25 and KhiNext'26",
        ],
    },
    {
        heading: "Certificates",
        lines: [
            "Google Cybersecurity Professional Certificate",
            "Google AI Essentials and Google Prompting Essentials",
            "Postman API Fundamentals Student Expert",
        ],
    },
];

/** The resume as a scroll that unrolls from a sign on the street */
export function ResumeScroll({ resumeUrl, children }: { resumeUrl: string; children: ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-h-[88vh] max-w-xl gap-0 overflow-y-auto rounded-none border-0 bg-transparent p-0 text-plum shadow-none sm:rounded-none [&>button]:text-plum [&>button]:opacity-100">
                <div className="h-4 bg-plum" />
                <div className="origin-top bg-cream px-7 py-6 motion-safe:animate-[unroll_0.5s_steps(10)]">
                    <DialogTitle className="font-pixel text-[44px] leading-none font-normal">Dev Das</DialogTitle>
                    <DialogDescription className="mt-1 text-base text-plum">
                        Full-stack developer in Karachi. React, Next.js, Node.js and Supabase.
                    </DialogDescription>
                    {SECTIONS.map((section) => (
                        <section key={section.heading} className="mt-5">
                            <h3 className="font-pixel text-[30px] leading-none text-truck">{section.heading}</h3>
                            <ul className="mt-1.5 flex list-['–_'] flex-col gap-1 pl-4">
                                {section.lines.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </section>
                    ))}
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pixel-button mt-7 bg-truck text-white"
                    >
                        Download the full resume
                    </a>
                </div>
                <div className="h-4 bg-plum" />
            </DialogContent>
        </Dialog>
    );
}
