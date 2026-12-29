import sanitizeHtml from "sanitize-html";

/** Makes text from the admin editor safe to show, and fits it to the site's own style. */
export function cleanRichText(html: string | null) {
    // Inline styles are dropped by default. Quill marks alignment with ql-align-* classes.
    const clean = sanitizeHtml(html ?? "", {
        allowedClasses: { "*": ["ql-align-*"] },
        transformTags: { h1: "h2" }, // The page title is the only h1
    });
    // The editor saves non-breaking spaces, which stop lines from wrapping
    return clean.replace(/&nbsp;| /g, " ");
}
