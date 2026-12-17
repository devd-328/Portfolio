"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { supabaseRest } from "@/lib/supabase/rest";

export function PageViewTracker() {
    const pathname = usePathname();

    useEffect(() => {
        // Ignore admin routes, so editing the site does not count as visits
        if (pathname.startsWith("/admin")) return;

        supabaseRest("page_views", { method: "POST", body: JSON.stringify({ page_path: pathname }) }).catch((error) =>
            console.error("Failed to track page view:", error)
        );
    }, [pathname]);

    return null; // This component doesn't render anything
}
