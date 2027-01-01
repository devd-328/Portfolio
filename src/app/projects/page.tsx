import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ProjectListing from "@/components/shared/ProjectListing";
import { Database } from "@/types/supabase";

type Project = Database["public"]["Tables"]["projects"]["Row"];

const description =
    "Web apps, AI tools and data projects by Dev Das, from restaurant sites with live orders to a study of 283 university fees. With code and live sites.";

export const metadata: Metadata = {
    title: "Projects",
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/projects",
    },
    openGraph: {
        title: "Projects | Dev Das",
        description,
        url: "https://devdas-portfolio.vercel.app/projects",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Projects | Dev Das",
        description,
        images: ["/og-street.png"],
    },
};

export const revalidate = 3600; // Revalidate every hour

export default async function ProjectsPage() {
    const supabase = await createClient();

    const { data: projects, error } = await (supabase
        .from("projects") as any)
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching projects:", error);
    }

    const typedProjects = (projects || []) as Project[];

    return (
        <div className="min-h-screen bg-sand">
            <div className="mx-auto max-w-[1228px] px-6 pt-16 pb-24">
                <h1 className="text-[clamp(54px,7vw,96px)] leading-none">All my projects</h1>
                <p className="mt-4 max-w-[56ch] text-xl">
                    Newest first. Open one to read about it, or go straight to the live site.
                </p>
                <ProjectListing projects={typedProjects} />
            </div>
        </div>
    );
}
