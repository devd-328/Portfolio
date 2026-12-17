import Image from "next/image";
import Link from "next/link";

const skills = [
    { title: "Frontend", list: "React, Next.js, TypeScript, Tailwind CSS" },
    { title: "Backend", list: "Node.js, Express, Supabase, MySQL, Laravel" },
    { title: "AI", list: "Claude, Gemini and Groq APIs, Python, LangGraph" },
    { title: "Courses", list: "Google Cybersecurity, Google AI Essentials, GirlScript Summer of Code 2024" },
];

export default function About({ photoUrl }: { photoUrl?: string }) {
    return (
        <section id="about" className="bg-marigold py-24">
            <div className="mx-auto flex max-w-[1228px] flex-wrap items-start gap-x-16 gap-y-12 px-6">
                <Image
                    src={photoUrl || "/My-Professional-Pic.jpeg"}
                    alt="Dev Das"
                    width={300}
                    height={375}
                    className="pixel-border aspect-4/5 w-[300px] max-w-full object-cover"
                />
                <div className="flex flex-[1_1_480px] flex-col gap-6">
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">About me</h2>
                    <p className="max-w-[62ch] text-xl">
                        I like taking a product from an empty repo to something people can use: the data model, sign-in,
                        the API, the interface and the deploy. I finish my degree in 2027.
                    </p>
                    <dl className="mt-2 grid gap-x-9 gap-y-6 sm:grid-cols-2">
                        {skills.map((skill) => (
                            <div key={skill.title}>
                                <dt className="font-pixel text-3xl leading-tight">{skill.title}</dt>
                                <dd className="mt-1">{skill.list}</dd>
                            </div>
                        ))}
                    </dl>
                    <Link href="/about" className="pixel-button mt-2 self-start bg-cream">
                        Read my story
                    </Link>
                </div>
            </div>
        </section>
    );
}
