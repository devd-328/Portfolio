import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

const description =
    "Dev Das is a full-stack developer and computer science student in Karachi, Pakistan. He builds web products with React, Next.js, TypeScript and Supabase.";

export const metadata: Metadata = {
    title: { absolute: "About Dev Das | Full Stack Developer in Karachi" },
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/about",
    },
    openGraph: {
        title: "About Dev Das | Full Stack Developer",
        description,
        url: "https://devdas-portfolio.vercel.app/about",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "About Dev Das | Full Stack Developer",
        description,
        images: ["/og-street.png"],
    },
};

export const revalidate = 60;

const experience = [
    { name: "ConnectSquare", role: "Founder. Events and volunteering for Pakistani students" },
    { name: "Google Developer Groups on Campus, SZABIST", role: "Core team member", when: "November 2026 to now" },
    {
        name: "AWS Student Builder Group, SZABIST",
        role: "Core team member, events and operations",
        when: "November 2026 to now",
    },
    { name: "TEDxSMIU", role: "Web developer", when: "May to November 2026" },
    { name: "HumanTek", role: "Trainee sales executive", when: "May to July 2025" },
];

const learning = [
    {
        name: "SZABIST University, Karachi",
        role: "Bachelor's degree in computer science",
        when: "2023 to 2027",
    },
    { name: "The Scholar Public Higher Secondary School, Umerkot", role: "Pre-engineering", when: "2021 to 2023" },
    { name: "GirlScript Summer of Code 2024 Extended", role: "Open source contributor" },
    { name: "Google Cybersecurity Professional Certificate", role: "Google" },
    {
        name: "Google AI Essentials",
        role: "Google, on Coursera",
        when: "September 2025",
        href: "https://www.coursera.org/account/accomplishments/specialization/9T4Q1DMTZXNQ",
    },
    {
        name: "Google Prompting Essentials",
        role: "Google, on Coursera",
        when: "October 2025",
        href: "https://www.coursera.org/account/accomplishments/specialization/ZEJ2IEOY93H7",
    },
    {
        name: "Use AI as a Creative or Expert Partner",
        role: "Google, on Coursera",
        when: "October 2025",
        href: "https://www.coursera.org/account/accomplishments/verify/7V92L1FES5O8",
    },
    {
        name: "Postman API Fundamentals Student Expert",
        role: "Postman",
        when: "October 2024",
        href: "https://api.badgr.io/public/assertions/PhWsTmEnSFOiPl2Llv1Ghg",
    },
];

export default async function AboutPage() {
    const supabase = await createClient();

    const { data } = await supabase.from("site_settings").select("*").single();
    const settings = data as SiteSettings | null;

    return (
        <div className="bg-marigold">
            <div className="mx-auto flex max-w-[1228px] flex-wrap items-start gap-x-16 gap-y-12 px-6 pt-16">
                <Image
                    src={settings?.about_image_url || "/dev-das.jpeg"}
                    alt="Dev Das"
                    width={300}
                    height={375}
                    priority
                    className="pixel-border aspect-4/5 w-[300px] max-w-full object-cover"
                />
                <div className="flex max-w-[62ch] flex-[1_1_480px] flex-col items-start gap-5 text-xl">
                    <h1 className="text-[clamp(54px,7vw,96px)] leading-none">About me</h1>
                    <p>
                        I&apos;m Dev Das, a computer science student in Karachi. I build full-stack web products, from the
                        screen people see to the backend that keeps it running.
                    </p>
                    <p>
                        I work mostly with React, Next.js, TypeScript, Node.js and Supabase, and I connect AI services
                        like Claude, Gemini and Groq to real products.
                    </p>
                    <p>
                        I also started ConnectSquare, which helps Pakistani students find events and opportunities.
                        Building it from scratch taught me how to get from a problem to a product.
                    </p>
                    <p>
                        I&apos;m looking for a full-stack role where I can solve real problems and keep getting better.
                        I take on freelance work too.
                    </p>
                    <div className="mt-2 flex flex-wrap gap-4 text-lg">
                        <a
                            href={settings?.resume_url || "/Dev_Das_Resume.pdf"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-button bg-truck text-white"
                        >
                            Download resume
                        </a>
                        <Link href="/contact" className="pixel-button bg-cream">
                            Contact me
                        </Link>
                    </div>
                </div>
            </div>

            <div
                role="img"
                aria-label="Pixel art of Dev and a street dog walking from Umerkot Fort, past a tea stall and a painted truck, to Karachi and the sea"
                className="h-[clamp(300px,30.4vw,680px)] bg-[url(/pixel/journey.png)] bg-cover bg-[54%_100%] [image-rendering:pixelated]"
            />
            <div className="bg-road text-cream">
                <div className="mx-auto flex max-w-[1228px] flex-wrap justify-between gap-x-8 px-6 pt-1 pb-7">
                    <p>Umerkot: school until 2023</p>
                    <p>Karachi: computer science at SZABIST since 2023</p>
                </div>
            </div>

            <div className="bg-sand py-24">
                <div className="mx-auto grid max-w-[1228px] gap-x-16 gap-y-16 px-6 lg:grid-cols-2">
                    <Timeline title="Experience" items={experience} />
                    <Timeline title="Learning" items={learning} />
                </div>
            </div>
        </div>
    );
}

function Timeline({ title, items }: { title: string; items: { name: string; role: string; when?: string; href?: string }[] }) {
    return (
        <section>
            <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">{title}</h2>
            <ul className="mt-7 border-b-4 border-plum">
                {items.map((item) => (
                    <li key={item.name} className="border-t-4 border-plum py-4">
                        <p className="text-xl font-medium">
                            {item.href ? (
                                <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline">
                                    {item.name}
                                </a>
                            ) : (
                                item.name
                            )}
                        </p>
                        <p>{item.role}</p>
                        {item.when && <p className="text-muted-foreground">{item.when}</p>}
                    </li>
                ))}
            </ul>
        </section>
    );
}
