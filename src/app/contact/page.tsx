import type { Metadata } from "next";
import { Contact } from "@/components/shared";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Dev Das — Full Stack Developer based in Karachi, Pakistan. Available for freelance projects, full-time roles, and collaborations.",
    alternates: {
        canonical: "https://devdas-portfolio.vercel.app/contact",
    },
    openGraph: {
        title: "Contact Dev Das | Full Stack Developer",
        description:
            "Have a project in mind? Let's work together. Reach out to Dev Das — Full Stack Developer available for freelance and full-time opportunities.",
        url: "https://devdas-portfolio.vercel.app/contact",
        images: [
            {
                url: "/og-street.png",
                width: 1200,
                height: 630,
                alt: "Contact Dev Das",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact Dev Das | Full Stack Developer",
        description:
            "Available for projects and collaborations.",
        images: ["/og-street.png"],
    },
};

export default function ContactPage() {
    return <Contact />;
}
