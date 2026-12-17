import Link from "next/link";

interface CampfireProps {
    email?: string | null;
    linkedinUrl?: string | null;
    githubUrl?: string | null;
}

export default function Campfire({ email, linkedinUrl, githubUrl }: CampfireProps) {
    const links = [
        { name: "Email", href: `mailto:${email || "devdas.tech10@gmail.com"}` },
        { name: "LinkedIn", href: linkedinUrl || "https://www.linkedin.com/in/dev-das-webdev/" },
        { name: "GitHub", href: githubUrl || "https://github.com/devd-328" },
    ];

    return (
        <section id="contact" className="bg-night pt-24 text-cream">
            <div className="relative z-10 mx-auto flex max-w-[1228px] flex-col items-center gap-5 px-6 text-center">
                <h2 className="text-[clamp(52px,6.4vw,88px)] leading-[1.1]">Come sit by the fire</h2>
                <p className="max-w-[50ch] text-xl">Hiring, or have something you want built? Tell me about it.</p>
                <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                    <Link href="/contact" className="pixel-button bg-marigold text-plum focus-visible:outline-cream">
                        Contact me
                    </Link>
                    <div className="flex gap-x-7">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center underline focus-visible:outline-cream"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <CampfireScene />
        </section>
    );
}

export function CampfireScene() {
    return (
        <div
            role="img"
            aria-label="Pixel art of Dev drinking tea by a campfire at night while the dog sleeps"
            className="relative -mt-5 h-[clamp(280px,26.8vw,600px)] bg-[url(/pixel/campfire.png)] bg-cover bg-bottom [image-rendering:pixelated]"
        >
            <div className="absolute inset-0 bg-[url(/pixel/campfire-2.png)] bg-cover bg-bottom opacity-0 motion-safe:animate-[campfire-2_0.6s_step-end_infinite]" />
            <div className="absolute inset-0 bg-[url(/pixel/campfire-3.png)] bg-cover bg-bottom opacity-0 motion-safe:animate-[campfire-3_0.6s_step-end_infinite]" />
        </div>
    );
}
