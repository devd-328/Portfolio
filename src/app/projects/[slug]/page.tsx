import DOMPurify from "isomorphic-dompurify";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProjectGallery } from "@/components/shared/ProjectGallery";
import { PROJECT_IMAGES } from "@/content/project-images";
import { Database } from "@/types/supabase";

type Project = Database["public"]["Tables"]["projects"]["Row"];

export const dynamic = "force-dynamic";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    const supabase = await createClient();
    const { data: projects } = await (supabase
        .from("projects") as any)
        .select("slug");

    return (projects || []).map((project: { slug: string }) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const supabase = await createClient();
    const { data: project } = await (supabase
        .from("projects") as any)
        .select("*")
        .eq("slug", params.slug)
        .single();

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Portfolio`,
        description: project.short_description,
        alternates: {
            canonical: `https://devdas.tech/projects/${params.slug}`,
        },
        openGraph: {
            title: project.title,
            description: project.short_description,
            type: "article",
        },
    };
}

export default async function ProjectPage(props: Props) {
    const params = await props.params;
    const supabase = await createClient();
    const { data } = await (supabase
        .from("projects") as any)
        .select("*")
        .eq("slug", params.slug)
        .single();

    if (!data) {
        notFound();
    }

    const project = data as Project;
    const image = project.image_url || PROJECT_IMAGES[params.slug];
    // The admin editor saves non-breaking spaces, which stop lines from wrapping, and inline colours
    const description = DOMPurify.sanitize(project.full_description ?? "", { FORBID_ATTR: ["style"] }).replace(
        /&nbsp;|\u00a0/g,
        " "
    );
    const story = [
        { title: "The problem", text: project.challenge },
        { title: "What I built", text: project.solution },
        { title: "The result", text: project.result },
    ].filter((part) => part.text?.trim());

    return (
        <article className="min-h-screen bg-sand">
            <div className="mx-auto flex max-w-[1228px] flex-col gap-14 px-6 pt-8 pb-24">
                <header>
                    <Link href="/projects" className="inline-flex min-h-11 items-center font-medium underline">
                        All my projects
                    </Link>
                    <h1 className="mt-4 text-[clamp(54px,7vw,96px)] leading-none break-words">{project.title}</h1>
                    <p className="mt-5 max-w-[60ch] text-xl">{project.short_description}</p>
                    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                        {project.live_url && (
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pixel-button bg-truck text-white"
                            >
                                Open live site
                            </a>
                        )}
                        {project.github_url && (
                            <a
                                href={project.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pixel-button bg-cream"
                            >
                                View code
                            </a>
                        )}
                    </div>
                </header>

                {image && (
                    <Image
                        src={image}
                        alt={`${project.title} screenshot`}
                        width={1280}
                        height={800}
                        sizes="(min-width: 1228px) 1180px, 100vw"
                        priority
                        className="pixel-border h-auto w-full"
                    />
                )}

                <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.8fr_1fr]">
                    <div className="max-w-[68ch]">
                        <div className="rich-text-content" dangerouslySetInnerHTML={{ __html: description }} />
                    </div>
                    <dl className="flex flex-col gap-6">
                        <div>
                            <dt className="font-pixel text-3xl leading-tight">Year</dt>
                            <dd>{project.year}</dd>
                        </div>
                        <div>
                            <dt className="font-pixel text-3xl leading-tight">Made with</dt>
                            <dd>{project.technologies.join(", ")}</dd>
                        </div>
                    </dl>
                </div>

                {story.map((part) => (
                    <section key={part.title} className="max-w-[68ch]">
                        <h2 className="text-5xl leading-[1.1]">{part.title}</h2>
                        <p className="mt-3 whitespace-pre-line">{part.text}</p>
                    </section>
                ))}

                {project.gallery_urls && project.gallery_urls.length > 0 && (
                    <section>
                        <h2 className="mb-7 text-5xl leading-[1.1]">Screenshots</h2>
                        <ProjectGallery images={project.gallery_urls} projectTitle={project.title} />
                    </section>
                )}

                <Link href="/contact" className="pixel-button self-start bg-plum text-cream">
                    Contact me
                </Link>
            </div>
        </article>
    );
}
