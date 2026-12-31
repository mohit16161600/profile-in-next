import Hero from "@/components/Hero";
import About from "@/components/About";
import Qualification from "@/components/Qualification";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import InfiniteTechMarquee from "@/components/InfiniteTechMarquee";
import LatestBlogs from "@/components/LatestBlogs";
import HomeFaq from "@/components/HomeFaq";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelance Web, App & Software Developer India | Mohit Koli",
  description:
    "Mohit Koli is a software developer in New Delhi building websites, Android and iOS apps, and custom software for businesses across India.",
  keywords: [
    "freelance web developer in India",
    "software developer in India",
    "Android app developer India",
    "iOS app developer India",
    "full stack developer India",
    "Next.js developer India",
    "React developer India",
    "Laravel developer India",
    "website developer India",
    "custom web application developer",
    "SEO friendly website developer",
    "business website developer",
    "freelance web developer",
    "hire web developer in India",
    "PHP Laravel developer",
    "technical SEO developer",
  ],
  alternates: {
    canonical: "https://mohitkoli.in/",
  },
  openGraph: {
    title: "Freelance Web, App & Software Developer India | Mohit Koli",
    description:
      "Mohit Koli is a software developer in New Delhi building websites, Android and iOS apps, and custom software for businesses across India.",
    url: "https://mohitkoli.in/",
    type: "website",
    images: [{ url: "/assets/og-default.png", width: 1200, height: 630, alt: "Mohit Koli, web, app and software developer in India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web, App & Software Developer India | Mohit Koli",
    description:
      "Mohit Koli is a software developer in New Delhi building websites, Android and iOS apps, and custom software for businesses across India.",
  },
};

// Structured data: Person, ProfessionalService and WebSite live once in layout.tsx, and the
// FAQPage lives next to the visible questions in HomeFaq.tsx. Nothing is declared here, so
// Google sees one copy of each.
export default function Home() {
  return (
    <article>
      <Hero />
      <InfiniteTechMarquee />
      <section aria-label="About Mohit Koli" className="content-auto">
        <About />
      </section>
      <section aria-label="Qualifications" className="content-auto">
        <Qualification />
      </section>
      <section aria-label="Professional Experience" className="content-auto">
        <Experience />
      </section>
      <section aria-label="Technical Skills" className="content-auto">
        <Skills />
      </section>
      <section aria-label="Featured Projects" className="content-auto">
        <Projects />
      </section>
      <section aria-label="Latest Articles" className="content-auto-sm">
        <LatestBlogs />
      </section>
      <section aria-label="Frequently Asked Questions" className="content-auto">
        <HomeFaq />
      </section>
      <section aria-label="Contact Information" className="content-auto">
        <Contact />
      </section>
    </article>
  );
}
