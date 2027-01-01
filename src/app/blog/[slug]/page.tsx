import { notFound } from "next/navigation";
import { format } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";
import { cleanRichText } from "@/lib/rich-text";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

interface PageProps {
    params: Promise<{ slug: string }>;
}

type Blog = Database['public']['Tables']['blogs']['Row'];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const supabase = await createClient();
    const { data: blog } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .single();

    const typedBlog = blog as Blog | null;

    if (!typedBlog) {
        return { title: 'Blog Post Not Found' };
    }

    return {
        title: typedBlog.title,
        description: typedBlog.excerpt,
        alternates: {
            canonical: `https://devdas-portfolio.vercel.app/blog/${slug}`,
        },
        openGraph: {
            title: typedBlog.title,
            description: typedBlog.excerpt ?? "",
            type: "article",
            url: `https://devdas-portfolio.vercel.app/blog/${slug}`,
            publishedTime: typedBlog.created_at,
            authors: ["Dev Das"],
            images: typedBlog.cover_image
                ? [{ url: typedBlog.cover_image, width: 1200, height: 630, alt: typedBlog.title }]
                : [{ url: "/og-street.png", width: 1200, height: 630, alt: typedBlog.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: typedBlog.title,
            description: typedBlog.excerpt ?? "",
            images: typedBlog.cover_image ? [typedBlog.cover_image] : ["/og-street.png"],
        },
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const supabase = await createClient();

    const { data: blog, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .single();

    const typedBlog = blog as Blog | null;

    if (error || !typedBlog) {
        console.error("Error fetching blog post:", error);
        notFound();
    }

    // Estimate read time: ~200 words per minute
    const wordCount = (typedBlog.content ?? "").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    const readTime = Math.max(1, Math.ceil(wordCount / 200));

    return (
        <article className="min-h-screen bg-sand">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        headline: typedBlog.title,
                        description: typedBlog.excerpt,
                        image: typedBlog.cover_image || "https://devdas-portfolio.vercel.app/og-street.png",
                        datePublished: typedBlog.created_at,
                        url: `https://devdas-portfolio.vercel.app/blog/${slug}`,
                        author: { "@type": "Person", "@id": "https://devdas-portfolio.vercel.app/#person", name: "Dev Das", url: "https://devdas-portfolio.vercel.app" },
                    }).replace(/</g, "\\u003c"),
                }}
            />
            <div className="mx-auto max-w-[calc(68ch+48px)] px-6 pt-8 pb-24">
                <header>
                    <Link href="/blog" className="inline-flex min-h-11 items-center font-medium underline">
                        All posts
                    </Link>
                    <h1 className="mt-4 text-[clamp(48px,6vw,76px)] leading-none break-words">{typedBlog.title}</h1>
                    <p className="mt-5 text-muted-foreground">
                        <time dateTime={typedBlog.created_at}>{format(new Date(typedBlog.created_at), "d MMMM yyyy")}</time>
                        , {readTime} minute read
                    </p>
                    {typedBlog.excerpt && <p className="mt-5 text-xl font-medium">{typedBlog.excerpt}</p>}
                </header>

                {typedBlog.cover_image && (
                    <Image
                        src={typedBlog.cover_image}
                        alt=""
                        width={1280}
                        height={720}
                        sizes="(min-width: 800px) 720px, 100vw"
                        priority
                        className="pixel-border mt-10 h-auto w-full"
                    />
                )}

                <div
                    className="rich-text-content mt-10"
                    dangerouslySetInnerHTML={{ __html: cleanRichText(typedBlog.content) }}
                />

                <footer className="mt-14 border-t-4 border-plum pt-7">
                    <p>
                        Written by Dev Das. Found a mistake, or want to talk about it?{" "}
                        <Link href="/contact" className="font-medium underline">
                            Write to me
                        </Link>
                        .
                    </p>
                </footer>
            </div>
        </article>
    );
}
