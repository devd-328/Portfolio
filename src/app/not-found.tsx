import Link from "next/link";

export default function NotFound() {
    return (
        <div className="mx-auto flex max-w-[1228px] flex-col items-start px-6 pt-16 pb-24">
            <h1 className="text-[clamp(54px,7vw,96px)] leading-none">This street doesn&apos;t exist</h1>
            <p className="mt-5 max-w-[56ch] text-xl">
                The page was moved or the address has a typo. You can walk back to the start, or go straight to the
                projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/" className="pixel-button bg-truck text-white">
                    Go to the home page
                </Link>
                <Link href="/projects" className="pixel-button bg-cream">
                    See all my projects
                </Link>
            </div>
        </div>
    );
}
