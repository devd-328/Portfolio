import type { Metadata } from "next";
import { CommunityList } from "@/components/shared/Community";
import { StreetScene } from "@/components/shared/StreetScene";
import { EVENTS, GROUPS } from "@/content/community";
import { FEATURED_PROJECTS } from "@/content/featured-projects";

const description =
    "The student tech groups Dev Das helps run and the events he volunteers at in Karachi, including Google Developer Groups, AWS Student Builder Group and TEDxSMIU.";

export const metadata: Metadata = {
    title: "Community",
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/community",
    },
    openGraph: {
        title: "Community | Dev Das",
        description,
        url: "https://devdas-portfolio.vercel.app/community",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Community | Dev Das",
        description,
        images: ["/og-street.png"],
    },
};

export default function CommunityPage() {
    return (
        <div className="bg-sunset">
            <div className="mx-auto max-w-[1228px] px-6 pt-16">
                <h1 className="max-w-[16ch] text-[clamp(54px,7vw,96px)] leading-none">Showing up for the community</h1>
                <p className="mt-5 max-w-[56ch] text-xl">
                    I help run student tech groups and volunteer at events in Karachi. Usually I&apos;m the one sorting
                    logistics and helping people find where to go.
                </p>
            </div>
            <StreetScene x={1111} label="Pixel art of a stage with bunting, next to a painted truck and a clock tower" />

            <div className="bg-sand py-24">
                <div className="mx-auto grid max-w-[1228px] gap-16 px-6 lg:grid-cols-2">
                    <section>
                        <h2 className="mb-7 text-[clamp(48px,5vw,68px)] leading-[1.1]">Groups I&apos;m part of</h2>
                        <CommunityList items={GROUPS} />
                    </section>
                    <section>
                        <h2 className="mb-7 text-[clamp(48px,5vw,68px)] leading-[1.1]">Events I&apos;ve helped at</h2>
                        <CommunityList items={EVENTS} />
                    </section>
                </div>
            </div>

            <section className="bg-marigold py-24">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">What I built for it</h2>
                    <p className="mt-5 max-w-[60ch] text-xl">
                        Events at Pakistani universities are spread over WhatsApp groups, Instagram pages and Facebook
                        posts. I started ConnectSquare to put them in one place that students can trust.
                    </p>
                    <a
                        href={FEATURED_PROJECTS.connectsquare.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pixel-button mt-7 bg-truck text-white"
                    >
                        Visit ConnectSquare
                    </a>
                </div>
            </section>
        </div>
    );
}
