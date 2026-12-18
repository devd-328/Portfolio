const SKIP = ["Portfolio", "devd-328"]; // This site and the profile readme. Add a repo name here to hide it.

export type Repo = { name: string; url: string };

/** The public repo Dev pushed to most recently, for the "Now building" sign. Null if GitHub does not answer. */
export async function latestRepo(): Promise<Repo | null> {
    try {
        const response = await fetch("https://api.github.com/users/devd-328/repos?sort=pushed&per_page=10", {
            headers: { Accept: "application/vnd.github+json" },
            next: { revalidate: 3600 }, // GitHub allows 60 calls an hour without a key
        });
        if (!response.ok) return null;
        const repos: { name: string; html_url: string; fork: boolean }[] = await response.json();
        const repo = repos.find((r) => !r.fork && !SKIP.includes(r.name));
        return repo ? { name: repo.name, url: repo.html_url } : null;
    } catch {
        return null;
    }
}
