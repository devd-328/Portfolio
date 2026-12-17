import Image from "next/image";
import Link from "next/link";
import { FEATURED_PROJECTS } from "@/content/featured-projects";

const { shinwari, connectsquare, couchsync, mamasako, strydex } = FEATURED_PROJECTS;

const others = [
    {
        ...connectsquare,
        text: "One place for Pakistani students to find campus events and volunteering. My final year project.",
    },
    {
        ...couchsync,
        text: "Watch films in sync with friends who live far away, with video calls and live chat.",
    },
    {
        ...mamasako,
        text: "A Karachi coffee shop site. Customers order on WhatsApp and staff follow orders on a live dashboard.",
    },
    {
        ...strydex,
        text: "Website for a Pakistani robotics startup that builds walking-assist devices for rehabilitation.",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="bg-sand py-24">
            <div className="mx-auto flex max-w-[1228px] flex-col gap-14 px-6">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Things I&apos;ve built</h2>
                    <p className="max-w-[44ch]">
                        Five to start with. Each one is running, so you can open it and click around.
                    </p>
                </div>

                <article className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1.7fr_1fr]">
                    <Screenshot project={shinwari} sizes="(min-width: 1024px) 720px, 100vw" />
                    <div className="flex flex-col items-start gap-4">
                        <h3 className="text-5xl leading-[1.1]">{shinwari.name}</h3>
                        <p>
                            A restaurant website you can order from. The order reaches the restaurant on WhatsApp, and
                            the customer follows it from cooking to delivery.
                        </p>
                        <p>TypeScript, with an admin panel for the restaurant.</p>
                        <a
                            href={shinwari.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-button mt-1 bg-lamp"
                        >
                            Visit the site
                        </a>
                    </div>
                </article>

                <div className="grid gap-x-9 gap-y-12 md:grid-cols-2">
                    {others.map((project) => (
                        <article key={project.name} className="flex flex-col items-start gap-4">
                            <Screenshot project={project} sizes="(min-width: 768px) 572px, 100vw" />
                            <h3 className="mt-1 text-4xl leading-[1.1]">{project.name}</h3>
                            <p>{project.text}</p>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center font-medium underline"
                            >
                                Visit {project.name}
                            </a>
                        </article>
                    ))}
                </div>

                <Link href="/projects" className="pixel-button self-start bg-plum text-cream">
                    See all my projects
                </Link>
            </div>
        </section>
    );
}

function Screenshot({ project, sizes }: { project: { name: string; image: string }; sizes: string }) {
    return (
        <Image
            src={project.image}
            alt={`${project.name} home page`}
            width={1120}
            height={700}
            sizes={sizes}
            className="pixel-border w-full"
        />
    );
}
