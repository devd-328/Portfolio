"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { createClient } from "@/lib/supabase/client";
import type { GuestNote } from "@/lib/guestbook";

const supabase = createClient();

/** Asks Supabase as the signed-in admin, so the table's admin rules apply */
async function adminRest(path: string, init?: RequestInit) {
    const { data } = await supabase.auth.getSession();
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    return fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, {
        ...init,
        headers: { apikey: key, Authorization: `Bearer ${data.session?.access_token}`, "Content-Type": "application/json" },
    });
}

async function fetchNotes(): Promise<GuestNote[]> {
    const response = await adminRest("guestbook?select=*&order=approved.asc,created_at.desc");
    if (response.ok) return response.json();
    toast.error("Could not load the notes. Has the guestbook SQL been run in Supabase?");
    return [];
}

export default function GuestbookPage() {
    const [notes, setNotes] = useState<GuestNote[] | null>(null);

    const load = () => fetchNotes().then(setNotes);

    useEffect(() => {
        fetchNotes().then(setNotes);
    }, []);

    const change = async (note: GuestNote, init: RequestInit, done: string) => {
        const response = await adminRest(`guestbook?id=eq.${note.id}`, init);
        if (!response.ok) return toast.error("That did not work. Try again.");
        toast.success(done);
        load();
    };

    if (!notes) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    const waiting = notes.filter((note) => !note.approved).length;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-5xl leading-none">Guestbook</h1>
                <p className="text-muted-foreground">
                    {waiting === 1 ? "1 note is" : `${waiting} notes are`} waiting. Approved notes show on the home page
                    wall within a minute.
                </p>
            </div>

            {notes.length === 0 && <p>No notes yet.</p>}
            <div className="grid gap-4 md:grid-cols-2">
                {notes.map((note) => (
                    <Card key={note.id} className={note.approved ? "opacity-70" : undefined}>
                        <CardContent className="space-y-3 p-6">
                            <p className="break-words">{note.message}</p>
                            <p className="text-sm text-muted-foreground">
                                {note.name} · {new Date(note.created_at).toLocaleString()} ·{" "}
                                {note.approved ? "On the wall" : "Waiting"}
                            </p>
                            <div className="flex gap-2">
                                {!note.approved && (
                                    <Button
                                        size="sm"
                                        onClick={() =>
                                            change(note, { method: "PATCH", body: JSON.stringify({ approved: true }) }, "Pinned to the wall")
                                        }
                                    >
                                        <Check className="mr-2 h-4 w-4" />
                                        Approve
                                    </Button>
                                )}
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button size="sm" variant="outline">
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Delete this note?</AlertDialogTitle>
                                            <AlertDialogDescription>It will be gone for good.</AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Keep it</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => change(note, { method: "DELETE" }, "Deleted")}>
                                                Delete
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
