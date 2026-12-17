"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { createWalk, type StreetView } from "@/lib/street-walk";
import { cn } from "@/lib/utils";

interface StreetProps {
    photoUrl: string;
    resumeUrl: string;
}

interface Stop {
    x: number;
    name: string;
    text: string;
    image?: string;
    link?: { label: string; href: string };
}

// Each place is drawn into street-day.png, so x must match brain/design/art/street.py
const STOPS: Stop[] = [
    {
        x: 110,
        name: "Umerkot",
        text: "The road starts here. I went to school in Umerkot, then moved to Karachi to study computer science.",
    },
    {
        x: 241,
        name: "Tea stall",
        text: "Sit down for a minute. I build web apps with React, Next.js, Node.js and Supabase, and I like seeing them go live.",
        link: { label: "More about me", href: "/about" },
    },
    {
        x: 345,
        name: "Al Lateef Shinwari",
        text: "A restaurant website you can order from. Orders arrive on WhatsApp, and customers follow them from cooking to delivery.",
        image: "/projects/al-lateef-shinwari.jpg",
        link: { label: "Visit the site", href: "https://allateefshinwari.vercel.app" },
    },
    {
        x: 465,
        name: "Mamasako",
        text: "A Karachi coffee shop. Customers order on WhatsApp and staff follow orders on a live dashboard.",
        image: "/projects/mamasako.jpg",
        link: { label: "Visit the site", href: "https://mamasakocafe.vercel.app" },
    },
    {
        x: 590,
        name: "CouchSync",
        text: "A cinema for friends who live far apart. Watch films in sync, with video calls and live chat.",
        image: "/projects/couchsync.jpg",
        link: { label: "Visit the site", href: "https://couchsync.vercel.app" },
    },
    {
        x: 725,
        name: "ConnectSquare",
        text: "Where Pakistani students find campus events and volunteering. My final year project.",
        image: "/projects/connectsquare.jpg",
        link: { label: "Visit the site", href: "https://connect-square-fyp-project.vercel.app" },
    },
    {
        x: 855,
        name: "Strydex Robotics",
        text: "Website for a Pakistani robotics startup that builds walking-assist devices for rehabilitation.",
        image: "/projects/strydex.jpg",
        link: { label: "Visit the site", href: "https://strydex-rose.vercel.app" },
    },
    {
        x: 985,
        name: "The truck",
        text: "Everything else I have built is loaded in here.",
        link: { label: "See all my projects", href: "/projects" },
    },
    {
        x: 1111,
        name: "The stage",
        text: "I volunteer at tech events in Karachi: +92 Disrupt, Slush'D Karachi and CONNEX'25.",
    },
    {
        x: 1246,
        name: "The park",
        text: "I don't have a dog of my own, so I say hello to the ones on the street. Did you pet all five?",
    },
    {
        x: 1392,
        name: "The campfire",
        text: "You walked the whole street. Hiring, or have something you want built? Tell me about it.",
        link: { label: "Contact me", href: "/contact" },
    },
];

const SIGNS = [
    { name: "Al Lateef Shinwari", left: 1035, top: 267 },
    { name: "Mamasako", left: 1395, top: 285 },
    { name: "CouchSync", left: 1770, top: 243 },
    { name: "ConnectSquare", left: 2175, top: 291 },
    { name: "Strydex Robotics", left: 2565, top: 273 },
];

const DOGS = [
    { x: 204, coat: "brown" },
    { x: 528, coat: "black" },
    { x: 905, coat: "cream" },
    { x: 1205, coat: "white" },
    { x: 1290, coat: "ginger" },
];

const pixelArt = (file: string) => ({ backgroundImage: `url(/pixel/${file}.png)`, imageRendering: "pixelated" as const });

const buttonClass =
    "pixel-border inline-flex min-h-12 cursor-pointer touch-none items-center px-4 font-medium text-plum select-none focus-visible:outline-cream";

export default function Street({ photoUrl, resumeUrl }: StreetProps) {
    const sceneRef = useRef<HTMLElement>(null);
    const rightRef = useRef<HTMLButtonElement>(null);
    const walkRef = useRef<ReturnType<typeof createWalk>>(null);
    const [view, setView] = useState<StreetView>({ stop: 0, dark: false, intro: true });
    const [petted, setPetted] = useState<number[]>([]); // Dog indexes, the latest one last

    useEffect(() => {
        const walk = createWalk(sceneRef.current!, STOPS.map((stop) => stop.x), setView);
        walkRef.current = walk;
        return walk.destroy;
    }, []);

    const stop = STOPS[view.stop];
    const image = stop.name === "Tea stall" ? photoUrl : stop.image;
    const isLastStop = view.stop === STOPS.length - 1;
    const latestDog = DOGS[petted[petted.length - 1]];

    const walkToClick = (event: MouseEvent<HTMLElement>) => {
        if ((event.target as Element).closest("a, button")) return;
        walkRef.current?.goToScreen(event.clientX - event.currentTarget.getBoundingClientRect().left);
        rightRef.current?.focus({ preventScroll: true }); // So the arrow keys work next
    };

    const arrowWay = (event: KeyboardEvent) => (event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : null);

    const holdToWalk = (way: 1 | -1) => ({
        onPointerDown: () => walkRef.current?.walk(way),
        onPointerUp: () => walkRef.current?.halt(),
        onPointerLeave: () => walkRef.current?.halt(),
        onPointerCancel: () => walkRef.current?.halt(),
        // detail is 0 when the click comes from Enter, Space or a screen reader
        onClick: (event: MouseEvent) => event.detail === 0 && walkRef.current?.step(way),
    });

    return (
        <div
            data-night={view.dark || undefined}
            className={cn("transition-colors duration-700", view.dark ? "bg-road-night" : "bg-road")}
            onKeyDown={(event) => {
                const way = arrowWay(event);
                if (!way) return;
                event.preventDefault();
                walkRef.current?.walk(way);
            }}
            onKeyUp={(event) => arrowWay(event) && walkRef.current?.halt()}
        >
            <section
                ref={sceneRef}
                aria-label="The street"
                className="relative h-[670px] cursor-pointer md:h-[580px] overflow-clip bg-marigold"
                onClick={walkToClick}
            >
                <div className="absolute inset-0 bg-bottom-left bg-repeat-x" style={pixelArt("sky-day")} />
                <div
                    data-part="dusk"
                    className="absolute inset-0 bg-[#EF8F62] bg-bottom-left bg-repeat-x opacity-0"
                    style={pixelArt("sky-dusk")}
                />
                <div
                    data-part="night-sky"
                    className="absolute inset-0 bg-night bg-bottom-left bg-repeat-x opacity-0"
                    style={pixelArt("sky-night")}
                />

                {/* The starting transforms match createWalk, so nothing jumps when it loads */}
                <div
                    data-part="world"
                    className="absolute -bottom-px left-0 h-[510px] w-[4500px] will-change-transform"
                    style={{ transform: "translateX(min(0px, calc(50vw - 510px)))" }}
                >
                    <div className="absolute inset-0" style={pixelArt("street-day")} />
                    <div data-part="night" className="absolute inset-0 opacity-0" style={pixelArt("street-night")} />
                    {SIGNS.map((sign) => (
                        <span
                            key={sign.name}
                            aria-hidden="true"
                            className="absolute -translate-x-1/2 font-pixel text-[33px] leading-[42px] whitespace-nowrap text-cream"
                            style={{ left: sign.left, top: sign.top }}
                        >
                            {sign.name}
                        </span>
                    ))}
                    {DOGS.map((dog, i) => (
                        <button
                            key={dog.coat}
                            type="button"
                            aria-label={`Pet the ${dog.coat} dog`}
                            className="absolute top-[390px] h-[72px] w-[78px] cursor-pointer focus-visible:outline-cream"
                            style={{
                                ...pixelArt("strays"),
                                left: dog.x * 3 - 39,
                                backgroundPosition: `${-i * 78}px ${petted.includes(i) ? -72 : 0}px`,
                            }}
                            onClick={() => setPetted((dogs) => [...dogs.filter((d) => d !== i), i])}
                            onFocus={() => walkRef.current?.reveal(dog.x - 30)}
                        />
                    ))}
                    {latestDog && (
                        <span
                            className="pixel-border absolute top-[338px] -translate-x-[30%] bg-cream px-3 py-0.5 font-pixel text-[28px] leading-[34px] whitespace-nowrap text-plum"
                            style={{ left: latestDog.x * 3 }}
                        >
                            {petted.length === DOGS.length ? "You met everyone!" : "Woof!"}
                        </span>
                    )}
                    <div
                        data-part="dog"
                        className="absolute top-[408px] left-0 h-[78px] w-[102px]"
                        style={{ ...pixelArt("dog-sheet"), transform: "translateX(363px)" }}
                    />
                    <div
                        data-part="dev"
                        className="absolute top-[372px] left-0 h-[114px] w-[72px]"
                        style={{ ...pixelArt("dev-sheet"), transform: "translateX(474px)" }}
                    />
                </div>

                <div
                    className={cn(
                        "pointer-events-none relative mx-auto max-w-[1228px] px-6 pt-32 transition-opacity duration-400 md:pt-20",
                        view.dark ? "text-cream" : "text-plum",
                        !view.intro && "opacity-0"
                    )}
                >
                    <h1 className="text-[clamp(42px,6vw,84px)] leading-[0.95]">I&apos;m Dev. Walk my street.</h1>
                    <p className="mt-2 text-xl">
                        Full-stack developer in Karachi, open to a job or freelance work. Every shop here is something I
                        built.
                    </p>
                </div>
            </section>

            <section
                aria-label="Where you are"
                className="mx-auto flex max-w-[1228px] flex-col gap-6 px-6 pt-6 pb-11 text-cream"
            >
                <div className="flex flex-wrap items-center gap-4">
                    <button type="button" aria-label="Walk left" className={cn(buttonClass, "bg-cream")} {...holdToWalk(-1)}>
                        <Arrow className="-scale-x-100" />
                    </button>
                    <button
                        ref={rightRef}
                        type="button"
                        aria-label="Walk right"
                        className={cn(buttonClass, "bg-cream")}
                        {...holdToWalk(1)}
                    >
                        <Arrow />
                    </button>
                    <button
                        type="button"
                        className={cn(buttonClass, "bg-lamp")}
                        onClick={() =>
                            isLastStop ? walkRef.current?.goToStart() : walkRef.current?.goTo(STOPS[view.stop + 1].x)
                        }
                    >
                        {isLastStop ? "Walk back to the start" : "Walk to the next stop"}
                    </button>
                    <button
                        type="button"
                        className={cn(buttonClass, "bg-cream")}
                        onClick={() => walkRef.current?.toggleNight()}
                    >
                        {view.dark ? "Make it day" : "Make it night"}
                    </button>
                    <p role="status">
                        Dogs petted: {petted.length} of {DOGS.length}
                    </p>
                </div>

                <div
                    aria-live="polite"
                    className="pixel-border flex min-h-[190px] flex-wrap items-center gap-x-7 gap-y-5 bg-cream p-5 text-plum"
                >
                    {image && (
                        <Image
                            src={image}
                            alt=""
                            width={240}
                            height={150}
                            className={cn(
                                "pixel-border h-[150px] w-[240px] object-cover",
                                stop.name === "Tea stall" ? "object-[50%_15%]" : "object-top"
                            )}
                        />
                    )}
                    <div className="min-w-0 flex-[1_1_260px]">
                        <h2 className="text-[40px] leading-none">{stop.name}</h2>
                        <p className="mt-2.5 max-w-[62ch]">{stop.text}</p>
                    </div>
                    {stop.link && (
                        <Link
                            href={stop.link.href}
                            target={stop.link.href.startsWith("/") ? undefined : "_blank"}
                            rel="noopener noreferrer"
                            className="pixel-border inline-flex min-h-12 items-center bg-truck px-5 font-medium text-white"
                        >
                            {stop.link.label}
                        </Link>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                    <p>Tap or click the street to walk there, or use the arrow keys.</p>
                    <div className="flex flex-wrap gap-x-7">
                        <a
                            href="#projects"
                            className="inline-flex min-h-11 items-center font-medium underline focus-visible:outline-cream"
                        >
                            Skip to my projects
                        </a>
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center font-medium underline focus-visible:outline-cream"
                        >
                            Download resume
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

function Arrow({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 10 10"
            shapeRendering="crispEdges"
            fill="currentColor"
            className={className}
        >
            <path d="M4 1H2v8h2V8h1V7h1V6h1V4H6V3H5V2H4z" />
        </svg>
    );
}
