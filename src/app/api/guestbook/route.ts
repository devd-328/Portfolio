import { NextResponse, type NextRequest } from "next/server";
import { validateCors } from "@/lib/security/cors";
import { getRateLimit } from "@/lib/security/rate-limit";
import { supabaseRest } from "@/lib/supabase/rest";

/** A visitor pins a note to the guestbook wall. It shows once approved in admin. */
export async function POST(request: NextRequest) {
    if (!validateCors(request)) return new NextResponse("Forbidden", { status: 403 });

    const ip = request.headers.get("x-forwarded-for") || "anonymous";
    if (getRateLimit(`guestbook:${ip}`, 3).isLimited) {
        return NextResponse.json({ error: "That's a lot of notes. Try again in a minute." }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    // The same limits as the table's checks, so a bad note gets a clear answer
    if (!name || name.length > 40 || !message || message.length > 280) {
        return NextResponse.json({ error: "Add a name up to 40 letters and a note up to 280." }, { status: 400 });
    }

    const response = await supabaseRest("guestbook", { method: "POST", body: JSON.stringify({ name, message }) });
    if (!response.ok) {
        console.error("Guestbook insert failed:", response.status, await response.text());
        return NextResponse.json({ error: "Your note did not stick. Try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
}
