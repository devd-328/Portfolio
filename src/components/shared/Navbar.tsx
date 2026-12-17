"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Community", href: "/community" },
    { name: "Life", href: "/life" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    // Don't show public navbar on admin routes
    if (pathname?.startsWith("/admin")) {
        return null;
    }

    return (
        <header
            className={cn(
                "text-plum",
                // On the home page the header sits on the street's sky, which turns dark at night
                pathname === "/"
                    ? "absolute inset-x-0 top-0 z-10 transition-colors duration-700 [body:has([data-night])_&]:text-cream"
                    : "bg-marigold"
            )}
        >
            <div className="mx-auto flex max-w-[1228px] flex-wrap items-center justify-between gap-x-8 px-6 py-4">
                <Link href="/" className="inline-flex min-h-11 items-center font-pixel text-[38px] leading-none">
                    Dev Das
                </Link>
                <nav aria-label="Main" className="flex flex-wrap gap-x-6">
                    {navLinks.map((link) => {
                        const isActive = pathname?.startsWith(link.href);
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={cn(
                                    "inline-flex min-h-11 items-center font-medium decoration-4 underline-offset-8 hover:underline",
                                    isActive && "underline"
                                )}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
