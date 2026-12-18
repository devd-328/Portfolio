import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";
import {
    PlusCircle,
    Search,
    Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ProjectList } from "./ProjectList";

export default async function AdminProjectsPage() {
    const supabase = await createClient();
    type Project = Database['public']['Tables']['projects']['Row'];

    const { data } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

    const projects = data as Project[] | null;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-5xl leading-none">Projects</h1>
                    <p className="text-muted-foreground">Manage your portfolio showcase and case studies.</p>
                </div>
                <Link href="/admin/projects/new">
                    <Button className="">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Project
                    </Button>
                </Link>
            </div>

            <div className="flex items-center gap-4 bg-card/50 p-4 rounded-xl border border-border/50">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search projects..." className="pl-10 max-w-sm" />
                </div>
                <Button variant="outline" size="sm">Filter</Button>
            </div>

            <ProjectList initialProjects={projects || []} />
        </div>
    );
}
