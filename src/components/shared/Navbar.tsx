"use client";

import { useEffect, useRef, useState } from "react";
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

// Bars snap between frames like a sprite instead of tweening smoothly
const bar = "absolute left-0 h-[4px] w-full bg-current transition-[transform,opacity] duration-200 ease-[steps(3)]";

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!open) return;
        menuRef.current?.querySelector("a")?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    // Don't show public navbar on admin routes
    if (pathname?.startsWith("/admin")) {
        return null;
    }

    return (
        <header
            className={cn(
                // z-40: the open menu must sit above page sections that are themselves z-10
                "z-40 text-plum",
                // On the home page the header sits on the street's sky, which turns dark at night
                pathname === "/"
                    ? "absolute inset-x-0 top-0 transition-colors duration-700 [body:has([data-night])_&]:text-cream [html[data-start-night]_&]:text-cream"
                    : "relative bg-marigold"
            )}
        >
            <div className="relative mx-auto flex max-w-[1228px] items-center justify-between gap-x-8 px-6 py-4">
                <Link href="/" className="inline-flex min-h-11 items-center font-pixel text-[38px] leading-none">
                    Dev Das
                </Link>

                <nav aria-label="Main" className="hidden gap-x-6 md:flex">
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

                <button
                    ref={buttonRef}
                    type="button"
                    aria-expanded={open}
                    aria-controls="signpost"
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen(!open)}
                    className="relative z-30 flex size-11 items-center justify-center md:hidden"
                >
                    <span className="relative block h-[20px] w-[28px]">
                        <span className={cn(bar, "top-0", open && "translate-y-[8px] rotate-45")} />
                        <span className={cn(bar, "top-[8px]", open && "opacity-0")} />
                        <span className={cn(bar, "top-[16px]", open && "-translate-y-[8px] -rotate-45")} />
                    </span>
                </button>

                {open && (
                    <>
                        {/* Tap anywhere else to close */}
                        <div aria-hidden className="fixed inset-0 z-20 md:hidden" onClick={() => setOpen(false)} />
                        <nav
                            id="signpost"
                            ref={menuRef}
                            aria-label="Main"
                            className="absolute top-full right-6 z-30 flex flex-col items-end gap-3 pt-2 pr-[14px] md:hidden"
                        >
                            {/* The post the planks hang from */}
                            <span
                                aria-hidden
                                className="absolute top-0 right-0 bottom-[-24px] w-[14px] border-x-4 border-plum bg-road [body:has([data-night])_&]:bg-road-night"
                            />
                            {navLinks.map((link, i) => {
                                const isActive = pathname?.startsWith(link.href);
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        aria-current={isActive ? "page" : undefined}
                                        onClick={() => setOpen(false)}
                                        style={{ animationDelay: `${i * 70}ms` }}
                                        className="group relative origin-right [filter:drop-shadow(2px_0_0_var(--color-plum))_drop-shadow(-2px_0_0_var(--color-plum))_drop-shadow(0_2px_0_var(--color-plum))_drop-shadow(0_-2px_0_var(--color-plum))_drop-shadow(3px_3px_0_var(--color-plum))] motion-safe:animate-[plank-swing_0.55s_steps(2)_both]"
                                    >
                                        <span className="flex min-h-11 min-w-[168px] items-center gap-3 bg-cream py-2 pr-4 pl-9 font-pixel text-[24px] leading-none text-plum transition-transform duration-150 ease-[steps(2)] [clip-path:polygon(20px_0,100%_0,100%_100%,20px_100%,0_50%)] group-hover:-translate-x-1 group-focus-visible:-translate-x-1">
                                            {/* Lantern marks the page you're on */}
                                            <span
                                                aria-hidden
                                                className={cn("size-3 border-2 border-plum", isActive ? "bg-lamp" : "bg-transparent")}
                                            />
                                            {link.name}
                                        </span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </>
                )}
            </div>
        </header>
    );
}
