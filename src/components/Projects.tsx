"use client";

import Image from "next/image";
import Link from "next/link";

const GITHUB_URL = "https://github.com/mohit16161600";

// Tailwind only ships classes it can see as whole strings, so each accent is spelled out.
const accents = {
  emerald: { title: "group-hover:text-emerald-500", chip: "group-hover:border-emerald-500/30", link: "text-emerald-500 hover:text-emerald-400" },
  purple: { title: "group-hover:text-purple-400", chip: "group-hover:border-purple-500/30", link: "text-purple-400 hover:text-purple-300" },
  red: { title: "group-hover:text-red-500", chip: "group-hover:border-red-500/30", link: "text-red-500 hover:text-red-400" },
  sky: { title: "group-hover:text-sky-400", chip: "group-hover:border-sky-400/30", link: "text-sky-400 hover:text-sky-300" },
  amber: { title: "group-hover:text-amber-400", chip: "group-hover:border-amber-400/30", link: "text-amber-400 hover:text-amber-300" },
} as const;

type Project = {
  title: string;
  href: string;
  cta: string;
  description: string;
  tags: string[];
  accent: keyof typeof accents;
  image: { src: string; alt: string };
};

const projects: Project[] = [
  {
    title: "InstaExchange",
    href: "https://insta.mohitkoli.in/",
    cta: "Visit Website",
    description:
      "My own web app where creators earn points by completing like and follow tasks, then spend them on tasks of their own. Has email-code login, a points system and task checks through Meta's API.",
    tags: ["Next.js", "Supabase", "Meta API"],
    accent: "purple",
    image: { src: "/assets/projects/instaexchange.webp", alt: "InstaExchange homepage with a phone illustration and sign-up button" },
  },
  {
    title: "Crypto Sim",
    href: "https://crypto.mohitkoli.in/",
    cta: "Visit Website",
    description:
      "My own live price tracker for 24 major cryptocurrencies. Prices stream in over WebSocket from Binance public market data, and every coin has its own candlestick chart from 15 minutes to 1 week.",
    tags: ["Next.js", "WebSocket", "Live Charts"],
    accent: "amber",
    image: { src: "/assets/projects/crypto-sim.webp", alt: "Crypto Sim live price table with 24 hour change and volume for major coins" },
  },
  {
    title: "Meenazo Online Store",
    href: "https://meenazo.com/",
    cta: "Visit Website",
    description:
      "Online store for an Ayurvedic wellness brand that I built and manage myself: product catalogue, cart, online payment and cash on delivery checkout, customer accounts, and an admin panel for orders, coupons and content.",
    tags: ["Next.js", "MySQL", "E-commerce"],
    accent: "emerald",
    image: { src: "/assets/projects/meenazo.webp", alt: "Meenazo Ayurvedic store homepage with product search, cart and shop menu" },
  },
  {
    title: "Meenazo Role-Based Dashboard",
    href: "https://meenazo.com/panel/login",
    cta: "Open Login Page",
    description:
      "The panel that runs the Meenazo store, with separate access for admin, store manager, SEO, accounts, MIS, content and CRM teams. Covers orders, shipments, MIS reports with Excel export, payment and COD accounts, and SEO settings.",
    tags: ["Role-Based Access", "MIS & Accounts", "SEO Tools"],
    accent: "emerald",
    // Same rule as the CRM card: real orders and customers stay private, so this is a labelled drawing.
    image: { src: "/assets/projects/meenazo-panel.webp", alt: "Illustration of the Meenazo admin panel MIS report with role views, using sample data" },
  },
  {
    title: "PrimeCare Healthcare Website",
    href: "https://primecares.co.in/",
    cta: "Visit Website",
    description:
      "Patient-facing layer of a healthcare platform: doctor discovery by specialty, clinic and video appointment entry points, health packages and patient app onboarding. Delivered with a three-person product team.",
    tags: ["Next.js", "TypeScript", "SEO & Structured Data"],
    accent: "emerald",
    image: { src: "/assets/projects/primecare-website.webp", alt: "PrimeCare healthcare website homepage with appointment booking" },
  },
  {
    title: "PrimeCare Doctor Dashboard",
    href: "https://doctor.primecares.co.in/register",
    cta: "Visit Website",
    description:
      "Doctor-side workspace for the same platform: staged registration with email OTP, KYC and medical credential submission, application review tracking, and consultation operations. Delivered with a three-person product team.",
    tags: ["Next.js", "Node.js", "Auth & KYC"],
    accent: "purple",
    image: { src: "/assets/projects/primecare-doctor-dashboard.webp", alt: "PrimeCare doctor registration screen with verification steps" },
  },
  {
    title: "Prime Care Patient App",
    href: "https://play.google.com/store/apps/details?id=in.co.primecares.app",
    cta: "View on Google Play",
    description:
      "Patient app for the same healthcare platform: doctor search, clinic and video appointments, health records, vitals, medicines, lab tests and reminders. Built in React Native and published on Google Play.",
    tags: ["React Native", "Mobile App", "Healthcare"],
    accent: "emerald",
    image: { src: "/assets/projects/prime-care-app.webp", alt: "Prime Care patient app screens: doctor search, home and appointments" },
  },
  {
    title: "DriftLoad Truck Booking App",
    href: "https://play.google.com/store/apps/details?id=in.driftload.app",
    cta: "View on Google Play",
    description:
      "Customer app for a logistics company: book a truck, follow the trip on live GPS, handle payments and get help, in Hindi or English. Built in React Native and published on Google Play.",
    tags: ["React Native", "Live GPS", "Hindi & English"],
    accent: "sky",
    image: { src: "/assets/projects/driftload-app.webp", alt: "DriftLoad app screens: truck booking in Hindi and English, and active trips" },
  },
  {
    title: "Driftload Driver App",
    href: "https://play.google.com/store/apps/details?id=in.driftload.driver",
    cta: "View on Google Play",
    description:
      "The driver and fleet side of the same service: find loads, send a fare, upload vehicle documents, share live location and track earnings. Built in React Native and published on Google Play.",
    tags: ["React Native", "Trip Management", "KYC Upload"],
    accent: "red",
    image: { src: "/assets/projects/driftload-driver-app.webp", alt: "Driftload Driver app screens: vehicle documents, available loads and fare quote" },
  },
  {
    title: "Hosting Cost Calculator",
    href: "/tools/hosting-cost-calculator",
    cta: "Try the Tool",
    description:
      "Free tool I designed and built for this site. It works out what web hosting really costs in India over 1 to 10 years, with renewal rates and 18% GST included. No signup needed.",
    tags: ["Next.js", "TypeScript", "Interactive Tool"],
    accent: "red",
    image: { src: "/assets/projects/hosting-cost-calculator.webp", alt: "Hosting Cost Calculator with plan and duration controls" },
  },
  {
    title: "Sheopals Internal CRM",
    href: "/projects/sheopals-crm",
    cta: "View Case Study",
    description:
      "Internal CRM with separate views and permissions for agents, team leads, managers and admins. Handles leads, orders and daily task distribution, and syncs with outside services through webhooks and APIs.",
    tags: ["Next.js", "Automation", "API/Webhooks"],
    accent: "red",
    // The real system holds customer data, so this is a drawing with sample data, labelled in the image.
    image: { src: "/assets/projects/sheopals-crm.webp", alt: "Illustration of the CRM lead board with role views, using sample data" },
  },
  {
    title: "Driftload Logistics",
    href: "https://driftload.in/",
    cta: "Visit Website",
    description:
      "Business website for a logistics company, presenting its transport services and giving customers a clear way to get in touch.",
    tags: ["Business Website", "Branding", "Responsive UI"],
    accent: "sky",
    image: { src: "/assets/projects/driftload-website.webp", alt: "Driftload Logistics website homepage with truck booking quote button" },
  },
  {
    title: "Software Crafting",
    href: "https://www.softwarecrafting.in/",
    cta: "Visit Website",
    description:
      "Service website for a software company, laying out its development expertise and service offerings for prospective clients.",
    tags: ["Service Website", "SEO", "Frontend"],
    accent: "amber",
    image: { src: "/assets/projects/software-crafting.webp", alt: "Software Crafting website homepage with service menu and proposal form" },
  },
];

function ProjectLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600 rounded-full blur-3xl opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2 hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="reveal flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Featured Projects</h2>
            <div className="w-24 h-1.5 bg-primary-600 rounded-full"></div>
            <p className="mt-6 max-w-2xl text-gray-400 leading-relaxed">
              Live websites and apps you can open and check for yourself, plus an internal CRM explained in a case study.
              Planning an app? See my{" "}
              <Link href="/services/app-development" className="text-primary-400 underline underline-offset-4 hover:text-primary-300">Android and iOS app development</Link>{" "}
              page.
            </p>
          </div>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary-500 hover:text-primary-400 font-semibold transition-colors mt-6 md:mt-0 group hover-target">
            GitHub Profile
            <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const accent = accents[project.accent];
            return (
              <article
                key={project.title}
                className={`reveal reveal-d${Math.min(index + 1, 5)} glass border border-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col`}
              >
                <div className="relative h-56 bg-[#0a0a0a] overflow-hidden">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className={`text-xl font-bold text-white mb-3 ${accent.title} transition-colors`}>
                    <ProjectLink href={project.href} className="hover-target">{project.title}</ProjectLink>
                  </h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`px-3 py-1 bg-white/5 text-gray-300 text-xs font-semibold rounded-full border border-white/10 ${accent.chip} transition-colors`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ProjectLink href={project.href} className={`mt-auto inline-flex items-center ${accent.link} font-semibold text-sm group-hover:underline decoration-2 underline-offset-4 hover-target`}>
                    {project.cta}
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </ProjectLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
