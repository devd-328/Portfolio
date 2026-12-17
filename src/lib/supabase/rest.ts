const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** A plain request as an anonymous visitor. Keeps the full Supabase client out of the public pages. */
export function supabaseRest(path: string, init?: RequestInit) {
    return fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, {
        ...init,
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    });
}
