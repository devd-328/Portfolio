"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { DOG_PHOTOS } from "@/content/dogs";
import { FEATURED_PROJECTS } from "@/content/featured-projects";
import type { Repo } from "@/lib/github";
import { createWalk, type StreetView } from "@/lib/street-walk";
import { seasonOf, type Season, type Weather } from "@/lib/weather";
import { stamp } from "@/lib/passport";
import { cn } from "@/lib/utils";
import { AnimeCorner } from "./AnimeCorner";
import { NightCart } from "./NightCart";
import { Passport } from "./Passport";
import { Postcard } from "./Postcard";
import { RecruiterCard } from "./RecruiterCard";
import { ResumeScroll } from "./ResumeScroll";

interface StreetProps {
    photoUrl: string;
    resumeUrl: string;
    building: Repo | null;
}

interface Stop {
    x: number;
    name: string;
    text: string;
    image?: string;
    link?: { label: string; href: string };
    story?: string; // The project's own page on this site
}

const shop = (key: keyof typeof FEATURED_PROJECTS) => {
    const { name, image, url } = FEATURED_PROJECTS[key];
    // shortcut: no "How I built it" button until the build stories are on the project pages
    // (drafts in brain/drafts/build-stories.md). To bring it back, add story: `/projects/${slug}`.
    return { name, image, link: { label: "Visit the site", href: url } };
};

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
        link: { label: "More about me", href: "#about" },
    },
    {
        x: 345,
        ...shop("shinwari"),
        text: "A restaurant website you can order from. Orders arrive on WhatsApp, and customers follow them from cooking to delivery.",
    },
    {
        x: 465,
        ...shop("mamasako"),
        text: "A Karachi coffee shop. Customers order on WhatsApp and staff follow orders on a live dashboard.",
    },
    {
        x: 590,
        ...shop("couchsync"),
        text: "A cinema for friends who live far apart. Watch films in sync, with video calls and live chat.",
    },
    {
        x: 725,
        ...shop("connectsquare"),
        text: "Where Pakistani students find campus events and volunteering. My final year project.",
    },
    {
        x: 855,
        ...shop("strydex"),
        text: "Website for a Pakistani robotics startup that builds walking-assist devices for rehabilitation.",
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
        text: "I help run Google and AWS student groups at SZABIST, and volunteer at tech events like +92 Disrupt and Slush'D Karachi.",
        link: { label: "See my community work", href: "#community" },
    },
    {
        x: 1200,
        name: "Anime corner",
        text: "I watch a lot of anime. Here are my top eight. Fans might spot a few more things on the street.",
        link: { label: "See my top eight", href: "#anime-kiosk" },
    },
    {
        x: 1246,
        name: "The park",
        text: "I don't have a dog of my own, so I say hello to every one I meet. Did you pet all five?",
        link: DOG_PHOTOS.length > 0 ? { label: "See the dogs I've met", href: "#dogs" } : undefined,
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

// Petting one shows a real dog Dev has met, in a similar colour
const DOGS = [
    { x: 204, coat: "brown", photo: "/dogs/brown-collar.jpg", job: "Head of Security" },
    { x: 528, coat: "black", photo: "/dogs/night-walk.jpg", job: "Night Shift Lead" },
    { x: 905, coat: "cream", photo: "/dogs/roadside.jpg", job: "Chief Nap Officer" },
    { x: 1205, coat: "white", photo: "/dogs/white-brown.jpg", job: "Belly Rub Tester" },
    { x: 1290, coat: "ginger", photo: "/dogs/golden.jpg", job: "Head of Vibes" },
];

const pixelArt = (file: string) => ({ backgroundImage: `url(/pixel/${file}.png)`, imageRendering: "pixelated" as const });

const fireClass =
    "absolute top-[372px] left-[4182px] size-[96px] motion-safe:animate-[flame_0.6s_step-end_infinite]";

const WEATHER_WORDS: Record<Weather["kind"], string> = {
    clear: "clear sky",
    cloudy: "cloudy",
    fog: "foggy",
    rain: "rain",
    snow: "snow",
    storm: "storm",
};

const GLOOM: Partial<Record<Weather["kind"], string>> = {
    cloudy: "bg-plum opacity-20",
    rain: "bg-plum opacity-30",
    storm: "bg-plum opacity-40",
    fog: "bg-cream opacity-45",
};

// Things drifting across the sky. Winter has lights strung along the street instead.
const SEASON_SKY: Partial<Record<Season, string>> = {
    spring: "season-petals motion-safe:animate-[petals_9s_steps(90)_infinite]",
    summer: "season-butterflies motion-safe:animate-[butterflies_16s_steps(160)_infinite]",
    autumn: "season-leaves motion-safe:animate-[leaves_8s_steps(80)_infinite]",
};

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

const buttonClass =
    "pixel-border inline-flex min-h-12 cursor-pointer touch-none items-center px-4 font-medium text-plum select-none focus-visible:outline-cream";

export default function Street({ photoUrl, resumeUrl, building }: StreetProps) {
    const sceneRef = useRef<HTMLElement>(null);
    const rightRef = useRef<HTMLButtonElement>(null);
    const walkRef = useRef<ReturnType<typeof createWalk>>(null);
    const [view, setView] = useState<StreetView>({ stop: 0, dark: false, intro: true, walking: false });
    const [petted, setPetted] = useState<number[]>([]); // Dog indexes
    const [shownDog, setShownDog] = useState<number | null>(null);
    const [weather, setWeather] = useState<Weather | null>(null);
    const [today, setToday] = useState<Date | null>(null);
    const [cat, setCat] = useState(false); // Secret: the Konami code sends a cat across
    const [devSays, setDevSays] = useState<number | null>(null); // Secret: poke Dev five times. Where he stood.
    const pokes = useRef(0);

    useEffect(() => {
        const walk = createWalk(sceneRef.current!, STOPS.map((stop) => stop.x), (next) => {
            setView(next);
            if (next.stop === STOPS.length - 1) stamp("walk");
        });
        walkRef.current = walk;
        const hour = new Date().getHours(); // The visitor's own clock, the same rule as the script in layout.tsx
        if (hour >= 19 || hour < 6) walk.toggleNight();
        document.documentElement.removeAttribute("data-start-night"); // The walk paints the night from here on
        return walk.destroy;
    }, []);

    useEffect(() => {
        let typed: string[] = [];
        const listen = (event: globalThis.KeyboardEvent) => {
            typed = [...typed, event.key.length === 1 ? event.key.toLowerCase() : event.key].slice(-KONAMI.length);
            if (typed.join() !== KONAMI.join()) return;
            typed = [];
            setCat(true);
            stamp("cat");
            setTimeout(() => setCat(false), 4000);
        };
        window.addEventListener("keydown", listen);
        return () => window.removeEventListener("keydown", listen);
    }, []);

    // Set after loading, so the date is the visitor's own and not the server's
    useEffect(() => {
        const day = new Date();
        fetch("/api/weather")
            .then((response) => response.json())
            .then(setWeather)
            .catch(() => {}) // No weather, a clear street
            .finally(() => setToday(day));
    }, []);

    const season = today && seasonOf(today.getMonth(), weather?.south);
    const stop = STOPS[view.stop];
    const image = stop.name === "Tea stall" ? photoUrl : stop.image;
    const isLastStop = view.stop === STOPS.length - 1;
    const bubbleDog = shownDog === null ? undefined : DOGS[shownDog];
    const bubblePhoto = DOG_PHOTOS.find((photo) => photo.src === bubbleDog?.photo);

    const pet = (dog: number) => {
        if (!petted.includes(dog) && petted.length === DOGS.length - 1) stamp("dogs");
        setPetted((dogs) => (dogs.includes(dog) ? dogs : [...dogs, dog]));
        setShownDog((shown) => (shown === dog ? null : dog));
    };

    const walkToClick = (event: MouseEvent<HTMLElement>) => {
        if ((event.target as Element).closest("a, button")) return;
        const dev = (event.target as Element).closest<HTMLElement>('[data-part="dev"]');
        if (dev && ++pokes.current === 5) {
            pokes.current = 0;
            setDevSays(new DOMMatrix(getComputedStyle(dev).transform).m41 + 36);
            stamp("poke");
            setTimeout(() => setDevSays(null), 3500);
            return;
        }
        walkRef.current?.goToScreen(event.clientX - event.currentTarget.getBoundingClientRect().left);
        rightRef.current?.focus({ preventScroll: true }); // So the arrow keys work next
    };

    const arrowWay = (event: KeyboardEvent) => (event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : null);

    // The way each arrow button walks is in its data-way attribute
    const wayOf = (event: { currentTarget: HTMLElement }) => (event.currentTarget.dataset.way === "-1" ? -1 : 1);
    const halt = () => walkRef.current?.halt();
    const holdToWalk = {
        onPointerDown: (event: PointerEvent<HTMLButtonElement>) => walkRef.current?.walk(wayOf(event)),
        onPointerUp: halt,
        onPointerLeave: halt,
        onPointerCancel: halt,
        // detail is 0 when the click comes from Enter, Space or a screen reader
        onClick: (event: MouseEvent<HTMLButtonElement>) => event.detail === 0 && walkRef.current?.step(wayOf(event)),
    };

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
            {/* The largest picture on the page, so it loads first */}
            <link rel="preload" as="image" href="/pixel/sky-day.png" fetchPriority="high" />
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

                {/* First in the page, so keyboard and screen reader visitors reach the 30-second version before the street */}
                <div
                    data-part="intro"
                    className={cn(
                        "pointer-events-none relative z-10 mx-auto max-w-[1228px] px-6 pt-24 transition-opacity duration-400 md:pt-20",
                        view.dark ? "text-cream" : "text-plum",
                        !view.intro && "opacity-0"
                    )}
                >
                    <h1 className="text-[clamp(42px,6vw,84px)] leading-[0.95]">I&apos;m Dev Das. Walk my street.</h1>
                    <p className="mt-2 text-xl">
                        Full-stack developer in Karachi, open to a job or freelance work. Every shop here is something I
                        built.
                    </p>
                    <RecruiterCard photoUrl={photoUrl} resumeUrl={resumeUrl}>
                        <button
                            type="button"
                            tabIndex={view.intro ? undefined : -1}
                            className={cn(
                                "pixel-button mt-4 cursor-pointer bg-cream text-plum focus-visible:outline-cream",
                                view.intro && "pointer-events-auto"
                            )}
                        >
                            <span className="max-md:hidden">In a hurry?&nbsp;</span>The 30-second version
                        </button>
                    </RecruiterCard>
                </div>

                {/* The starting transforms match createWalk, so nothing jumps when it loads */}
                <div
                    data-part="world"
                    className="absolute -bottom-px left-0 h-[510px] w-[4500px] will-change-transform"
                    style={{ transform: "translateX(min(0px, calc(50vw - 510px)))" }}
                >
                    <div className="absolute inset-0" style={pixelArt("street-day")}>
                        <div className={fireClass} style={pixelArt("fire-day")} />
                    </div>
                    <div data-part="night" className="absolute inset-0 opacity-0" style={pixelArt("street-night")}>
                        <div className={fireClass} style={pixelArt("fire-night")} />
                    </div>
                    <div
                        className="absolute top-[303px] left-[678px] h-[66px] w-[36px] motion-safe:animate-[steam_0.9s_step-end_infinite]"
                        style={pixelArt("steam")}
                    />
                    {season === "winter" && (
                        <div aria-hidden="true" className="absolute inset-x-0 top-[206px] h-[30px] md:top-[140px]">
                            <div className={cn("absolute inset-0", view.dark ? "season-lights-night" : "season-lights")} />
                            <div className="season-lights-blink absolute inset-0 opacity-0 motion-safe:animate-[blink_1.6s_step-end_infinite]" />
                        </div>
                    )}
                    <ResumeScroll resumeUrl={resumeUrl}>
                        <button
                            type="button"
                            className="pixel-border absolute top-[200px] left-[723px] -translate-x-1/2 cursor-pointer bg-cream px-3 py-1.5 font-pixel text-[26px] leading-[28px] text-plum focus-visible:outline-cream"
                            onFocus={() => walkRef.current?.reveal(241)}
                        >
                            My resume
                        </button>
                    </ResumeScroll>
                    {building && (
                        <a
                            href={building.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-border absolute top-[230px] left-[2955px] -translate-x-1/2 bg-plum px-3 py-1.5 text-center font-pixel text-[24px] leading-[26px] text-cream focus-visible:outline-cream"
                            onFocus={() => walkRef.current?.reveal(985)}
                        >
                            <span className="block text-marigold">Now building</span>
                            {building.name}
                        </a>
                    )}
                    <NightCart dark={view.dark} goTo={(place) => walkRef.current?.goTo(place)} />
                    <AnimeCorner
                        reveal={(place) => walkRef.current?.reveal(place)}
                        goTo={(place) => walkRef.current?.goTo(place)}
                        dark={view.dark}
                    />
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
                            className={cn(
                                "absolute top-[390px] h-[72px] w-[78px] cursor-pointer focus-visible:outline-cream",
                                petted.includes(i) && "motion-safe:animate-[wag-stray_0.4s_step-end_12]"
                            )}
                            style={{
                                ...pixelArt("strays"),
                                left: dog.x * 3 - 39,
                                backgroundPosition: `${-i * 78}px ${petted.includes(i) ? -72 : 0}px`,
                            }}
                            onClick={() => pet(i)}
                            onFocus={() => walkRef.current?.reveal(dog.x - 30)}
                        />
                    ))}
                    {bubbleDog && (
                        <div
                            className="pixel-border absolute bottom-[134px] z-10 w-[152px] -translate-x-1/2 bg-cream p-2 text-center font-pixel text-[28px] leading-[30px] text-plum"
                            style={{ left: bubbleDog.x * 3 }}
                        >
                            {bubblePhoto && (
                                <Image
                                    src={bubblePhoto.src}
                                    alt={bubblePhoto.alt}
                                    width={136}
                                    height={150}
                                    className="mb-1 h-[118px] w-[136px] object-cover object-[50%_25%] md:h-[150px] [image-rendering:auto]"
                                />
                            )}
                            {petted.length === DOGS.length ? "You met everyone!" : bubbleDog.job}
                        </div>
                    )}
                    {petted.length === DOGS.length &&
                        DOGS.map((dog, i) => (
                            <div
                                key={dog.coat}
                                aria-hidden="true"
                                className="party-hat absolute top-[372px] h-[30px] w-[24px]"
                                style={{ left: dog.x * 3 + 3, filter: `hue-rotate(${i * 70}deg)` }}
                            />
                        ))}
                    {devSays !== null && (
                        <div
                            role="status"
                            className="pixel-border absolute bottom-[150px] z-10 w-[200px] -translate-x-1/2 bg-cream p-2 text-center font-pixel text-[26px] leading-[28px] text-plum"
                            style={{ left: devSays }}
                        >
                            Ouch! Hire me instead of poking me.
                        </div>
                    )}
                    <div
                        data-part="dog"
                        data-idle=""
                        className="absolute top-[408px] left-0 h-[78px] w-[102px] motion-safe:data-idle:animate-[wag_0.4s_step-end_8]"
                        style={{ ...pixelArt("dog-sheet"), transform: "translateX(363px)" }}
                    />
                    <div
                        data-part="dev"
                        className="absolute top-[372px] left-0 h-[114px] w-[72px]"
                        style={{ ...pixelArt("dev-sheet"), transform: "translateX(474px)" }}
                    />
                </div>

                {/* The stop's card hangs in the sky above the shop, where the walker is already looking */}
                <div
                    aria-live="polite"
                    className={cn(
                        "pixel-border absolute inset-x-4 bottom-[270px] z-10 bg-cream p-3 text-plum transition-opacity duration-300 md:inset-x-auto md:bottom-[320px] md:left-1/2 md:flex md:w-[640px] md:-translate-x-1/2 md:items-center md:gap-4",
                        (view.intro || view.walking) && "pointer-events-none opacity-0"
                    )}
                    onClick={(event) => event.stopPropagation()} // Reading the card should not walk Dev under it
                >
                    {stop.image && (
                        <Image
                            src={stop.image}
                            alt=""
                            width={160}
                            height={100}
                            className="pixel-border hidden h-[100px] w-[160px] shrink-0 object-cover object-top md:block"
                        />
                    )}
                    <div className="min-w-0">
                        <h2 className="font-pixel text-[30px] leading-[30px]">{stop.name}</h2>
                        <p className="mt-1 text-base leading-snug">{stop.text}</p>
                        {(stop.link || stop.story) && (
                            <div className="mt-3 flex flex-wrap gap-3">
                                {stop.link && (
                                    <Link
                                        href={stop.link.href}
                                        target={stop.link.href.startsWith("http") ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        tabIndex={view.intro || view.walking ? -1 : undefined}
                                        onClick={(event) => {
                                            // A link to a button on the street, like the anime kiosk, presses that button
                                            const button = stop.link?.href.startsWith("#") && document.querySelector(stop.link.href);
                                            if (!(button instanceof HTMLButtonElement)) return;
                                            event.preventDefault();
                                            button.click();
                                        }}
                                        className="pixel-border inline-flex min-h-11 items-center bg-truck px-3 text-base font-medium text-white"
                                    >
                                        {stop.link.label}
                                    </Link>
                                )}
                                {stop.story && (
                                    <Link
                                        href={stop.story}
                                        tabIndex={view.intro || view.walking ? -1 : undefined}
                                        className="pixel-border inline-flex min-h-11 items-center bg-cream px-3 text-base font-medium text-plum"
                                    >
                                        How I built it
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {season && SEASON_SKY[season] && (
                    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", SEASON_SKY[season])} />
                )}

                {weather && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [image-rendering:pixelated]">
                        {GLOOM[weather.kind] && <div className={cn("absolute inset-0", GLOOM[weather.kind])} />}
                        {(weather.kind === "rain" || weather.kind === "storm") && (
                            <div className="weather-rain absolute inset-0 motion-safe:animate-[rain_0.4s_steps(8)_infinite]" />
                        )}
                        {weather.kind === "snow" && (
                            <div className="weather-snow absolute inset-0 motion-safe:animate-[snow_6s_steps(60)_infinite]" />
                        )}
                        {/* Stays dark with reduced motion, so nothing flashes */}
                        {weather.kind === "storm" && (
                            <div className="absolute inset-0 bg-cream opacity-0 motion-safe:animate-[lightning_9s_step-end_infinite]" />
                        )}
                    </div>
                )}

                {cat && (
                    <div
                        role="img"
                        aria-label="A black cat runs across the street"
                        className="street-cat pointer-events-none absolute bottom-[30px] left-1/2 h-[33px] w-[48px] motion-safe:left-0 motion-safe:animate-[cat-run_3s_steps(45)_forwards]"
                    />
                )}

            </section>

            <section
                aria-label="Where you are"
                className="mx-auto flex max-w-[1228px] flex-col gap-6 px-6 pt-6 pb-11 text-cream"
            >
                <div className="flex flex-wrap items-center gap-4">
                    <button type="button" aria-label="Walk left" data-way="-1" className={cn(buttonClass, "bg-cream")} {...holdToWalk}>
                        <Arrow className="-scale-x-100" />
                    </button>
                    <button
                        ref={rightRef}
                        type="button"
                        aria-label="Walk right"
                        data-way="1"
                        className={cn(buttonClass, "bg-cream")}
                        {...holdToWalk}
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
                    <Passport className={cn(buttonClass, "bg-cream")} />
                    <Postcard
                        scene={sceneRef}
                        className={cn(buttonClass, "bg-cream disabled:cursor-wait")}
                        info={{
                            date: (today ?? new Date()).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }),
                            weather: weather
                                ? `${weather.temp}°C, ${WEATHER_WORDS[weather.kind]}${weather.city ? ` in ${weather.city}` : ""}`
                                : "",
                        }}
                    />
                    <p role="status">
                        Dogs petted: {petted.length} of {DOGS.length}
                    </p>
                    {today && (
                        <p className="pixel-border bg-cream px-3 py-1.5 text-plum md:ml-auto">
                            {today.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}
                            {weather &&
                                ` · ${weather.temp}°C, ${WEATHER_WORDS[weather.kind]}${weather.city ? ` in ${weather.city}` : ""}`}
                        </p>
                    )}
                </div>

                {/* The sky card above takes over once the intro has gone */}
                <div
                    aria-live="polite"
                    className={cn(
                        "pixel-border flex min-h-[190px] flex-wrap items-center gap-x-7 gap-y-5 bg-cream p-5 text-plum",
                        !view.intro && "hidden"
                    )}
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
                            target={stop.link.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="pixel-button bg-truck text-white"
                        >
                            {stop.link.label}
                        </Link>
                    )}
                    {stop.story && (
                        <Link href={stop.story} className="pixel-button bg-cream text-plum">
                            How I built it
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
