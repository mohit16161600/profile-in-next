import type { Metadata } from "next";
import Link from "next/link";
import { SEO_LOCATIONS } from "@/data/locations";

export const metadata: Metadata = {
    title: "Web, App & Software Development Service Areas | Mohit Koli",
    description:
        "Cities and states across India where Mohit Koli takes on website, mobile app and software development work.",
    keywords: [
        "freelance web developer",
        "web development service areas",
        "React developer",
        "Next.js developer",
        "PHP Laravel developer",
        "local web developer",
        "service areas",
        "developer-in",
    ],
    // noindex since 14 Dec 2026: this hub only lists the /developer-in/* city pages, which
    // are now noindexed as a doorway set, so the hub has nothing of its own to rank for.
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "https://mohitkoli.in/locations",
    },
    openGraph: {
        title: "Web, App & Software Development Service Areas | Mohit Koli",
        description:
            "Cities and states across India where Mohit Koli takes on website, mobile app and software development work.",
        type: "website",
        url: "https://mohitkoli.in/locations",
        images: [{ url: "/assets/og-default.png", width: 1200, height: 630, alt: "Service areas covered by Mohit Koli across India" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Web, App & Software Development Service Areas | Mohit Koli",
        description:
            "Cities and states across India where Mohit Koli takes on website, mobile app and software development work.",
    },
};

export default function LocationsIndexPage() {
    return (
        <main className="pt-28 pb-20">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                    <p className="text-sm uppercase tracking-[0.3em] text-primary-400 mb-4">Service Areas</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        Web, app and software development across India
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        I work remotely from New Delhi with businesses across India. Pick your city or state to see the kind of work I do there.
                    </p>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {SEO_LOCATIONS.map((location) => (
                        <Link
                            key={location.slug}
                            href={`/developer-in/${location.slug}`}
                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary-500/40"
                        >
                            <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                                {location.type} • {location.region}
                            </p>
                            <h2 className="mt-2 text-xl font-semibold text-white">{location.name}</h2>
                            <p className="mt-3 text-sm leading-6 text-gray-400">
                                {location.serviceFocus}.
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
