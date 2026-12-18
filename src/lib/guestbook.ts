import { supabaseRest } from "@/lib/supabase/rest";

export type GuestNote = { id: string; name: string; message: string; created_at: string; approved?: boolean };

/** The approved notes on the wall, newest first. Empty if the table is not there yet. */
export async function approvedNotes(): Promise<GuestNote[]> {
    try {
        const response = await supabaseRest(
            "guestbook?select=id,name,message,created_at&approved=eq.true&order=created_at.desc&limit=24",
            { next: { revalidate: 60 } }
        );
        return response.ok ? await response.json() : [];
    } catch {
        return [];
    }
}
