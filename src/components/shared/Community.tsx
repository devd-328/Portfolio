import Link from "next/link";
import { EVENTS, GROUPS } from "@/content/community";

export default function Community() {
    return (
        <section id="community" className="bg-sunset py-24">
            <div className="mx-auto grid max-w-[1228px] gap-x-16 gap-y-10 px-6 lg:grid-cols-[1fr_1.4fr]">
                <div>
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Showing up for the community</h2>
                    <p className="mt-5 max-w-[44ch]">
                        I help run student tech groups and volunteer at events in Karachi. Usually I&apos;m the one
                        sorting logistics and helping people find where to go.
                    </p>
                    <Link href="/community" className="pixel-button mt-7 bg-cream">
                        More about this
                    </Link>
                </div>
                <CommunityList items={[...GROUPS, ...EVENTS]} />
            </div>
        </section>
    );
}

export function CommunityList({ items }: { items: typeof EVENTS }) {
    return (
        <ul className="self-start border-b-4 border-plum">
            {items.map((item) => (
                <li key={item.name} className="border-t-4 border-plum py-4">
                    <p className="flex justify-between gap-x-6 text-xl font-medium">
                        {item.name}
                        {item.when && <span>{item.when}</span>}
                    </p>
                    <p>{item.role}</p>
                </li>
            ))}
        </ul>
    );
}
