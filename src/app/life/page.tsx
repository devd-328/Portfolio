import type { Metadata } from "next";
import Image from "next/image";
import { StreetScene } from "@/components/shared/StreetScene";
import { DOG_PHOTOS } from "@/content/dogs";

const description = "Life outside code for Dev Das: mostly the dogs met along the way.";

export const metadata: Metadata = {
    title: "Life",
    description,
    alternates: {
        canonical: "https://devdas.tech/life",
    },
    openGraph: {
        title: "Life | Dev Das",
        description,
        url: "https://devdas.tech/life",
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Life | Dev Das",
        description,
        images: ["/og-image.png"],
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
                    <ul className="mt-10 gap-8 sm:columns-2 lg:columns-3">
                        {DOG_PHOTOS.map((photo) => (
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
                </div>
            </section>
        </div>
    );
}
