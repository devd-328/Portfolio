"use client";

import { useEffect, useState } from "react";
import { Briefcase, FileText, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

interface DashboardStatsProps {
    initialProjectsCount: number;
    initialBlogsCount: number;
    initialViewsCount: number;
    engagement: string;
}

export default function DashboardStats({
    initialProjectsCount,
    initialBlogsCount,
    initialViewsCount,
    engagement
}: DashboardStatsProps) {
    const [stats, setStats] = useState({
        projects: initialProjectsCount,
        blogs: initialBlogsCount,
        views: initialViewsCount,
        engagement: engagement
    });

    const supabase = createClient();

    useEffect(() => {
        // Real-time subscription for page views
        const channel = supabase
            .channel('realtime-page-views')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'page_views'
                },
                () => {
                    setStats(prev => ({ ...prev, views: prev.views + 1 }));
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [supabase]);

    const isPositive = stats.engagement.includes('+') && stats.engagement !== '+0%';
    const isNegative = stats.engagement.includes('-');
    const engagementColor = isPositive ? "text-meadow" : isNegative ? "text-truck" : "text-plum";

    const statCards = [
        { label: "Total Projects", value: stats.projects, icon: Briefcase, color: "text-plum" },
        { label: "Total Blogs", value: stats.blogs, icon: FileText, color: "text-plum" },
        { label: "Page Views", value: stats.views.toLocaleString(), icon: Eye, color: "text-plum" },
        { label: "Engagement", value: stats.engagement, icon: TrendingUp, color: engagementColor },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((stat) => (
                <Card key={stat.label} className="py-0">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                                <p className="font-pixel text-[40px] leading-none mt-2">{stat.value}</p>
                            </div>
                            <div className={"bg-marigold p-3 " + stat.color}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
