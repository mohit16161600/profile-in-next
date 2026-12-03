import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

// ponytail: plain next/script instead of @next/third-parties — one less dependency
// for two tags. Enhanced Measurement in GA4 handles outbound affiliate clicks, so
// there is nothing to wire up per link.
const GA_ID = "G-XSGF2K6ZG7";

export const metadata: Metadata = {
  title: "Mohit Koli | Freelance Web Developer, Programmer & Coder",
  description: "Mohit Koli is a top Web Developer, Programmer, and Software Coder specializing in React, Next.js, PHP, and Laravel. Contract Mohit Koli for expert web services.",
  keywords: ["Mohit Koli", "mohit koli", "mohitkoli.in", "Web Developer", "Programmer", "Coder", "Software Coder", "Full Stack Developer", "React Developer", "PHP Developer", "Laravel Developer", "JavaScript Programmer", "Node.js Developer", "Frontend Developer", "Backend Developer", "Portfolio", "Software Engineer", "Freelance Developer"],
  authors: [{ name: "Mohit Koli", url: "https://mohitkoli.in" }],
  publisher: "Mohit Koli",
  metadataBase: new URL("https://mohitkoli.in"),
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Mohit Koli — Tech Blog RSS" }],
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Mohit Koli - Professional Web Developer, Programmer & Coder",
    description: "Professional Web Developer, Coder, and Full Stack Programmer with 3+ years of experience. Specializing in React, PHP, Laravel, Node.js, and modern web technologies.",
    type: "website",
    url: "https://mohitkoli.in/",
    siteName: "Mohit Koli Portfolio",
    locale: "en_US",
    images: [
      {
        // Purpose-built 1.91:1 card (scripts/gen-og-default.mjs). The old default was
        // the 1333x1373 portrait declared as 1200x630 — scrapers trusted the declared
        // box and cropped the face out of every share.
        url: "/assets/og-default.png",
        width: 1200,
        height: 630,
        alt: "Mohit Koli - Freelance Full Stack Developer, React, Next.js, PHP and Laravel",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Koli - Professional Web Developer | Coder | Programmer",
    description: "Expert Web Developer and Full Stack Programmer with 3+ years of experience. High-end React and scalable PHP/Laravel engineering.",
    images: ["/assets/og-default.png"],
    creator: "@mohitko86979490",
    site: "@mohitko86979490",
  },
  // No `icons` block on purpose. src/app/{favicon.ico,icon.png,apple-icon.png}
  // are picked up by Next's file convention, which serves them on hashed URLs —
  // so a changed icon actually reaches browsers instead of sitting in cache.
  category: "technology",
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
  },
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ScrollReveal from "@/components/ScrollReveal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/*
          Impact site verification. Written as raw JSX rather than through the Metadata
          API because Impact checks for `value="..."` — Next's `other` metadata field
          always emits `content="..."`, which fails their verification.

          Both tokens are kept deliberately: one per Impact account/property being verified.
          A stale token costs nothing (it simply matches nothing), whereas removing one that
          is still in use breaks that verification — so entries are only deleted on request.
        */}
        {[
          "68d8ceb6-d062-4858-a19b-a815d5fea349",
          "bcbb42d6-fad9-4ac6-a6cb-92176aab6661",
        ].map((token) => (
          <meta
            key={token}
            {...({
              name: "impact-site-verification",
              value: token,
            } as React.MetaHTMLAttributes<HTMLMetaElement>)}
          />
        ))}
        {/*
          AdSense ownership verification. Written as a raw <script> in <head> on purpose:
          next/script with afterInteractive only emits a <link rel="preload"> server-side
          and injects the real tag from JavaScript, which the AdSense crawler never sees —
          that is exactly why the first verification attempt failed. `async` keeps it off
          the critical path. Ad units are placed per page, not here.
        */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8995489593934219"
          crossOrigin="anonymous"
        />
        {/* Scroll-reveal is progressive enhancement: without JS the content is shown as-is. */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body
        className="antialiased font-sans"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ClientEffects />
        <ScrollReveal />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                // Single canonical identity for the whole site. Anything that needs to point
                // at Mohit references this @id instead of declaring another Person.
                "@id": "https://mohitkoli.in/#person",
                "name": "Mohit Koli",
                "url": "https://mohitkoli.in",
                "image": "https://mohitkoli.in/assets/mohit-koli-profile-photo.jpg",
                "jobTitle": "Senior Full Stack Developer",
                "worksFor": {
                    "@type": "Organization",
                    "name": "Sheopals Pvt Ltd"
                },
                "alumniOf": {
                    "@type": "CollegeOrUniversity",
                    "name": "Bhagwan Parshuram Institute of Technology"
                },
                "sameAs": [
                    "https://github.com/mohit16161600",
                    "https://www.linkedin.com/in/mohit-koli-b47260213",
                    "https://x.com/mohitko86979490",
                    "https://www.instagram.com/mohit12162/"
                ],
                "description": "Senior Full Stack Developer and Freelance Web Specialist expert in React, Next.js, and PHP Laravel Development.",
                "knowsAbout": ["Web Development", "React", "Next.js", "PHP", "Laravel", "Node.js", "SEO", "UI/UX Design"]
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "Mohit Koli - Web Development Services",
                "image": "https://mohitkoli.in/assets/mohit-koli-profile-photo.jpg",
                "areaServed": [
                  { "@type": "City", "name": "Delhi" },
                  { "@type": "City", "name": "Mumbai" },
                  { "@type": "City", "name": "Gurugram" },
                  { "@type": "City", "name": "Noida" },
                  { "@type": "City", "name": "Bangalore" },
                  { "@type": "City", "name": "Hyderabad" },
                  { "@type": "City", "name": "Chennai" },
                  { "@type": "City", "name": "Pune" },
                  { "@type": "City", "name": "Kolkata" },
                  { "@type": "City", "name": "Ahmedabad" },
                  { "@type": "State", "name": "Maharashtra" },
                  { "@type": "State", "name": "Karnataka" },
                  { "@type": "State", "name": "Gujarat" },
                  { "@type": "Country", "name": "India" }
                ],
                "description": "Top-rated freelance Web Developer providing high-performance React, Next.js, and PHP Laravel solutions.",
                "url": "https://mohitkoli.in",
                "priceRange": "$$",
                "telephone": "+91 8383868837",
                "provider": { "@id": "https://mohitkoli.in/#person" },
                "address": {
                  "@type": "PostalAddress",
                  "addressCountry": "IN"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "Mohit Koli | Senior Full Stack Developer",
                "url": "https://mohitkoli.in",
                // Ties the site itself back to the one Person entity, so a brand query has
                // a single unambiguous owner instead of a site and a person that never meet.
                "author": { "@id": "https://mohitkoli.in/#person" },
                "publisher": { "@id": "https://mohitkoli.in/#person" },
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://mohitkoli.in/blog?q={search_term_string}",
                    "query-input": "required name=search_term_string"
                }
              }
            ]),
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
