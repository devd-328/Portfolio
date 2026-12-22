import { Loader2 } from "lucide-react";

export default function AdminLoading() {
    return (
        <div role="status" aria-label="Loading" className="flex min-h-[400px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
    );
}
