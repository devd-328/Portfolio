import type { Metadata } from "next";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type Blog = Database["public"]["Tables"]["blogs"]["Row"];

const description = "Notes by Dev Das on what gets built, what breaks, and what there is to learn from it.";

export const metadata: Metadata = {
    title: "Blog",
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/blog",
    },
    openGraph: {
        title: "Blog | Dev Das",
        description,
        url: "https://devdas-portfolio.vercel.app/blog",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
};

export default async function BlogPage() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching blogs:", error);
    }

    const blogs = (data as Blog[] | null) ?? [];

    return (
        <div className="min-h-screen bg-sand">
            <div className="mx-auto max-w-[1228px] px-6 pt-16 pb-24">
                <h1 className="text-[clamp(54px,7vw,96px)] leading-none">Blog</h1>
                <p className="mt-4 max-w-[56ch] text-xl">Notes on what I build, what broke, and what I learned.</p>

                {blogs.length > 0 ? (
                    <ul className="mt-11 border-b-4 border-plum">
                        {blogs.map((blog) => (
                            <li
                                key={blog.id}
                                className="grid gap-x-8 gap-y-2 border-t-4 border-plum py-7 md:grid-cols-[180px_1fr_280px]"
                            >
                                <time dateTime={blog.created_at}>{format(new Date(blog.created_at), "d MMMM yyyy")}</time>
                                <div>
                                    <h2 className="text-[40px] leading-[1.1]">
                                        <Link
                                            href={`/blog/${blog.slug}`}
                                            className="decoration-4 underline-offset-4 hover:underline"
                                        >
                                            {blog.title}
                                        </Link>
                                    </h2>
                                    <p className="mt-2 max-w-[68ch]">{blog.excerpt}</p>
                                </div>
                                {blog.cover_image && (
                                    // the title link already reaches the post, so the picture stays out of the tab order
                                    <Link href={`/blog/${blog.slug}`} tabIndex={-1} aria-hidden="true" className="max-md:order-first">
                                        <Image
                                            src={blog.cover_image}
                                            alt=""
                                            width={560}
                                            height={315}
                                            sizes="(min-width: 768px) 280px, 100vw"
                                            className="pixel-border aspect-video h-auto w-full object-cover transition-transform hover:-translate-y-1"
                                        />
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-11 text-xl">
                        {error ? "The posts could not be loaded. Please try again in a minute." : "The first post is on its way."}{" "}
                        Until then, have a look at{" "}
                        <Link href="/projects" className="font-medium underline">
                            my projects
                        </Link>
                        .
                    </p>
                )}
            </div>
        </div>
    );
}
