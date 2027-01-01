import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type SkillCategory = Database["public"]["Tables"]["skill_categories"]["Row"];
type Skill = Database["public"]["Tables"]["skills"]["Row"];

const description =
    "The tools Dev Das works with: React, Next.js, TypeScript, Node.js, Supabase, AI services and more. Full-stack developer in Karachi, Pakistan.";

export const metadata: Metadata = {
    title: "Skills",
    description,
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/skills",
    },
    openGraph: {
        title: "Skills | Dev Das",
        description,
        url: "https://devdas-portfolio.vercel.app/skills",
        images: [{ url: "/og-street.png", width: 1200, height: 630, alt: "Dev Das" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Skills | Dev Das",
        description,
        images: ["/og-street.png"],
    },
};

export const revalidate = 3600;

// shortcut: not editable in admin, move it to the skills tables if it starts changing often
const AI_SKILLS = { title: "AI", list: ["Claude API", "Gemini API", "Groq API", "LangGraph", "Ollama"] };

export default async function SkillsPage() {
    const supabase = await createClient();

    const [{ data: categories }, { data: skills }] = await Promise.all([
        supabase.from("skill_categories").select("*").order("display_order"),
        supabase.from("skills").select("*").order("display_order"),
    ]);

    const groups = ((categories as SkillCategory[] | null) ?? []).map((category) => ({
        title: category.title,
        list: ((skills as Skill[] | null) ?? [])
            .filter((skill) => skill.category_id === category.id)
            .map((skill) => skill.name),
    }));

    return (
        <div className="min-h-screen bg-marigold">
            <div className="mx-auto max-w-[1228px] px-6 pt-16 pb-24">
                <h1 className="text-[clamp(54px,7vw,96px)] leading-none">What I work with</h1>
                <p className="mt-4 max-w-[56ch] text-xl">
                    A list only says so much. To see these in use, look at{" "}
                    <Link href="/projects" className="font-medium underline">
                        my projects
                    </Link>
                    .
                </p>
                <dl className="mt-11 border-b-4 border-plum">
                    {[...groups, AI_SKILLS]
                        .filter((group) => group.list.length > 0)
                        .map((group) => (
                            <div
                                key={group.title}
                                className="grid gap-x-8 gap-y-1 border-t-4 border-plum py-5 md:grid-cols-[1fr_2fr]"
                            >
                                <dt className="font-pixel text-[34px] leading-[1.1]">{group.title}</dt>
                                <dd className="text-xl">{group.list.join(", ")}</dd>
                            </div>
                        ))}
                </dl>
            </div>
        </div>
    );
}
