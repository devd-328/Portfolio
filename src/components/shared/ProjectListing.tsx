"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Database } from "@/types/supabase";

type Project = Database["public"]["Tables"]["projects"]["Row"];

export default function ProjectListing({ projects }: { projects: Project[] }) {
    const [selected, setSelected] = useState("All");
    const categories = ["All", ...new Set(projects.map((project) => project.category))];
    const visible = projects.filter((project) => selected === "All" || project.category === selected);

    return (
        <>
            <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-4">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        aria-pressed={category === selected}
                        onClick={() => setSelected(category)}
                        className={cn(
                            "pixel-button cursor-pointer",
                            category === selected ? "bg-plum text-cream" : "bg-cream text-plum"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <ul className="mt-11 border-b-4 border-plum">
                {visible.map((project) => {
                    const url = project.live_url || project.github_url;
                    return (
                        <li
                            key={project.id}
                            className="grid items-center gap-x-8 gap-y-1 border-t-4 border-plum py-4 md:grid-cols-[1fr_1.6fr_130px]"
                        >
                            <h2 className="text-[34px] leading-[1.1]">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="decoration-4 underline-offset-4 hover:underline"
                                >
                                    {project.title}
                                </Link>
                            </h2>
                            <p>{project.short_description}</p>
                            {url && (
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.live_url ? "Open live site" : "View code"}: ${project.title}`}
                                    className="inline-flex min-h-11 items-center font-medium underline"
                                >
                                    {project.live_url ? "Open live site" : "View code"}
                                </a>
                            )}
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
