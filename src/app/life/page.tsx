import type { Metadata } from "next";
import Image from "next/image";
import { StreetScene } from "@/components/shared/StreetScene";
import { DOG_PHOTOS } from "@/content/dogs";
import { ANIMAL_PHOTOS, ANIME, HOBBIES, KFC_PHOTOS } from "@/content/life";

const description =
    "Life outside code for Dev Das: the dogs and other animals met along the way, a deep love of KFC, a lot of anime, photography, cooking and music.";

export const metadata: Metadata = {
    title: "Life",
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/life",
    },
    openGraph: {
        title: "Life | Dev Das",
        description,
        url: "https://devdas-portfolio.vercel.app/life",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Life | Dev Das",
        description,
        images: ["/og-street.png"],
    },
};

export default function LifePage() {
    return (
        <div className="bg-marigold">
            <div className="mx-auto max-w-[1228px] px-6 pt-16">
                <h1 className="text-[clamp(54px,7vw,96px)] leading-none">Life outside code</h1>
                <p className="mt-5 max-w-[56ch] text-xl">
                    I don&apos;t have a dog of my own, so I say hello to every one I meet. These are some of them.
                </p>
            </div>
            <StreetScene x={1246} label="Pixel art of five dogs sitting in a park by the sea">
                <div className="absolute bottom-12 left-[3543px] h-[72px] w-[390px] bg-[url(/pixel/strays.png)]" />
            </StreetScene>

            <section className="bg-meadow py-24 text-cream">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Dogs I&apos;ve met</h2>
                    <Gallery photos={DOG_PHOTOS} />
                </div>
            </section>

            <section className="bg-sand py-24">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">And everyone else</h2>
                    <p className="mt-5 max-w-[56ch] text-xl">
                        Cats, goats, calves, lambs. If it lets me get close, I want a photo with it.
                    </p>
                    <Gallery photos={ANIMAL_PHOTOS} />
                </div>
            </section>

            <section className="bg-truck py-24 text-white">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">KFC is not food, it&apos;s an emotion</h2>
                    <p className="mt-5 max-w-[56ch] text-xl">
                        Good day, bad day, deadline day: it ends at KFC. Same order, same happiness, every time.
                    </p>
                    <Gallery photos={KFC_PHOTOS} />
                </div>
            </section>

            <section id="anime" className="bg-night py-24 text-cream">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Anime, a lot of it</h2>
                    <p className="mt-5 max-w-[56ch] text-xl">
                        I watch a lot of anime. These are my top eight.
                    </p>
                    <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {ANIME.map((title, i) => (
                            <li key={title} className="pixel-border flex min-h-32 flex-col justify-between bg-cream p-4 text-plum">
                                <span className="font-pixel text-[40px] leading-none text-truck">#{i + 1}</span>
                                <span className="mt-3 text-xl leading-snug font-medium">{title}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="py-24">
                <div className="mx-auto max-w-[1228px] px-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">What else I do</h2>
                    <ul className="mt-7 grid gap-8 md:grid-cols-3">
                        {HOBBIES.map((hobby) => (
                            <li key={hobby.name} className="border-t-4 border-plum pt-4">
                                <h3 className="text-2xl font-medium">{hobby.name}</h3>
                                <p className="mt-2 text-xl">{hobby.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}

function Gallery({ photos }: { photos: typeof DOG_PHOTOS }) {
    return (
        <ul className="mt-10 gap-8 sm:columns-2 lg:columns-3">
            {photos.map((photo) => (
                <li key={photo.src} className="break-inside-avoid px-1 pt-1 pb-8">
                    <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                        className="pixel-border h-auto w-full"
                    />
                </li>
            ))}
        </ul>
    );
}
