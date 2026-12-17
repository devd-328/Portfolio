"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    // The public site has one fixed look ("site" in globals.css). Light and dark are for admin.
    const isAdmin = usePathname()?.startsWith("/admin");

    return (
        <NextThemesProvider
            {...props}
            themes={["light", "dark", "site"]}
            forcedTheme={isAdmin ? undefined : "site"}
        >
            {children}
        </NextThemesProvider>
    );
}
