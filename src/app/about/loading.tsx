import { AboutSkeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="min-h-screen pt-8 pb-16">
            <AboutSkeleton />
        </div>
    );
}
