"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { Database } from "@/types/supabase";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

const footerLinks = [
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Community", href: "/community" },
    { name: "Life", href: "/life" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

const linkClass = "inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-cream";

export default function Footer() {
    const pathname = usePathname();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data, error } = await (supabase
                    .from("site_settings") as any)
                    .select("*")
                    .single();
                if (!error) setSettings(data);
            } catch (err) {
                console.error("Footer: Error fetching settings:", err);
            }
        };
        fetchSettings();
    }, []);

    const socialLinks = [
        { name: "GitHub", href: (settings?.github_url?.trim() || "") || "https://github.com/devd-328" },
        { name: "LinkedIn", href: (settings?.linkedin_url?.trim() || "") || "https://www.linkedin.com/in/dev-das-webdev/" },
        { name: "Twitter", href: (settings?.twitter_url?.trim() || "") || "https://x.com/devdas_tech" },
        { name: "Instagram", href: (settings?.instagram_url?.trim() || "") || "https://www.instagram.com/devdas.tech" },
        { name: "Email", href: `mailto:${(settings?.email?.trim() || "") || "devdas.tech10@gmail.com"}` },
    ];

    // Don't show public footer on admin routes
    if (pathname?.startsWith("/admin")) {
        return null;
    }

    return (
        <footer className="bg-road-night text-cream">
            <div className="mx-auto flex max-w-[1228px] flex-wrap justify-between gap-x-16 gap-y-8 px-6 pt-12 pb-8">
                <div className="max-w-sm">
                    <p className="font-pixel text-[38px] leading-none">Dev Das</p>
                    <p className="mt-3">Full-stack developer in Karachi, open to a job or freelance work.</p>
                </div>
                <nav aria-label="Footer" className="flex flex-col">
                    {footerLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={linkClass}>
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <ul className="flex flex-col">
                    {socialLinks.map((social) => (
                        <li key={social.name}>
                            <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                {social.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="flex w-full flex-wrap items-center justify-between gap-x-8">
                    <p>© {new Date().getFullYear()} Dev Das</p>
                    <a href="#" className={linkClass}>Back to top</a>
                </div>
            </div>
        </footer>
    );
}
