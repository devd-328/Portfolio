import DOMPurify from "isomorphic-dompurify";

/** Makes text from the admin editor safe to show, and fits it to the site's own style. */
export function cleanRichText(html: string | null) {
    // The editor saves inline colours, and non-breaking spaces that stop lines from wrapping
    return DOMPurify.sanitize(html ?? "", { FORBID_ATTR: ["style"] }).replace(/&nbsp;| /g, " ");
}
