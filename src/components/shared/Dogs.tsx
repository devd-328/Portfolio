import Image from "next/image";
import { DOG_PHOTOS } from "@/content/dogs";

export default function Dogs() {
    if (DOG_PHOTOS.length === 0) return null;

    return (
        <section id="dogs" className="bg-meadow py-24 text-cream">
            <div className="mx-auto flex max-w-[1228px] flex-col gap-10 px-6">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Dogs I&apos;ve met</h2>
                    <p className="max-w-[46ch]">
                        I don&apos;t have a dog of my own, so I say hello to the ones on the street. This is the
                        collection so far.
                    </p>
                </div>
                <ul className="grid grid-cols-2 gap-6 lg:grid-cols-3">
                    {DOG_PHOTOS.map((photo) => (
                        <li key={photo.src} className="pixel-border relative aspect-square">
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes="(min-width: 1024px) 380px, 50vw"
                                className="object-cover"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
