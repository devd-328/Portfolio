"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/plugins/counter.css";

interface ProjectGalleryProps {
    images: string[];
    projectTitle: string;
}

export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
    const [index, setIndex] = useState(-1);

    return (
        <>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((image, i) => (
                    <li key={image}>
                        <button
                            type="button"
                            aria-label={`Open screenshot ${i + 1} of ${projectTitle}`}
                            onClick={() => setIndex(i)}
                            className="pixel-border relative block aspect-video w-full cursor-pointer"
                        >
                            <Image
                                src={image}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </button>
                    </li>
                ))}
            </ul>
            <Lightbox
                index={index}
                slides={images.map((src, i) => ({ src, alt: `${projectTitle} screenshot ${i + 1}` }))}
                open={index >= 0}
                close={() => setIndex(-1)}
                plugins={[Zoom, Counter]}
            />
        </>
    );
}
