import type { Metadata } from "next";
import { Geist, Geist_Mono, Jersey_15, Rubik } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/shared";
import { PageViewTracker } from "@/components/shared/PageViewTracker";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next"

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const jersey = Jersey_15({
  variable: "--font-jersey",
  subsets: ["latin"],
  weight: "400",
});

// Admin only, so not preloaded on the public site
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devdas-portfolio.vercel.app"),
  title: {
    default: "Dev Das | Full Stack Developer in Karachi, Pakistan",
    template: "%s | Dev Das",
  },
  description:
    "Full-stack developer in Karachi, open to a job or freelance work. Walk a pixel-art street where every shop is a project I built.",
  keywords: [
    "Dev Das",
    "portfolio",
    "developer",
    "full stack",
    "web development",
    "react",
    "next.js",
    "typescript",
    "supabase",
  ],
  authors: [{ name: "Dev Das" }],
  creator: "Dev Das",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devdas-portfolio.vercel.app",
    title: "Dev Das | Full Stack Developer",
    description:
      "Full-stack developer in Karachi, open to a job or freelance work. Walk a pixel-art street where every shop is a project I built.",
    siteName: "Dev Das Portfolio",
    images: [
      {
        url: "/og-street.png",
        width: 1200,
        height: 630,
        alt: "Dev Das, full-stack developer. Pixel art of Dev and a dog walking down a street of shops",
      },
    ],
  },
  twitter: {
    // Title, text and image come from each page's openGraph
    card: "summary_large_image",
    creator: "@devdas_tech",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://devdas-portfolio.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${rubik.variable} ${jersey.variable} motion-safe:scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Night on the visitor's clock, decided before the street paints. Street.tsx uses the same rule. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var h=new Date().getHours();if(location.pathname!=="/"||(h<19&&h>=6))return;document.documentElement.setAttribute("data-start-night","");["sky-night","street-night"].forEach(function(n){var l=document.createElement("link");l.rel="preload";l.as="image";l.href="/pixel/"+n+".png";l.fetchPriority="high";document.head.appendChild(l)})})()`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://devdas-portfolio.vercel.app/#person",
                  name: "Dev Das",
                  url: "https://devdas-portfolio.vercel.app",
                  image: "https://devdas-portfolio.vercel.app/dev-das.jpeg",
                  jobTitle: "Full Stack Developer",
                  description:
                    "Full-stack developer and computer science student in Karachi, working with React, Next.js, TypeScript and Supabase.",
                  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
                  affiliation: { "@type": "CollegeOrUniversity", name: "SZABIST University, Karachi" },
                  knowsAbout: ["Full-stack web development", "React", "Next.js", "TypeScript", "Node.js", "Supabase", "AI integration"],
                  sameAs: [
                    "https://github.com/devd-328",
                    "https://www.linkedin.com/in/dev-das-webdev/",
                    "https://x.com/devdas_tech",
                    "https://www.instagram.com/devdas.tech",
                  ],
                },
                {
                  "@type": "WebSite",
                  name: "Dev Das",
                  alternateName: "Dev Das Portfolio",
                  url: "https://devdas-portfolio.vercel.app",
                  publisher: { "@id": "https://devdas-portfolio.vercel.app/#person" },
                },
              ],
            }),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PageViewTracker />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <SpeedInsights />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
