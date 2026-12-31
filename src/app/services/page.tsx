import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://mohitkoli.in/services";
const TITLE = "Web, App & Software Development Services | Mohit Koli";
const DESCRIPTION =
  "Websites, Android and iOS apps, custom software, CRMs, online stores and app publishing by Mohit Koli, a software developer in New Delhi, India.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "website",
    images: [{ url: "/assets/og-default.png", width: 1200, height: 630, alt: "Web, app and software development services by Mohit Koli" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/assets/og-default.png"] },
};

type Service = {
  id: string;
  title: string;
  body: string;
  includes: string[];
  proof?: { href: string; label: string };
};

const SERVICES: Service[] = [
  {
    id: "business-websites",
    title: "Business and corporate websites",
    body: "A company website that explains what you do, loads quickly on a phone and gives visitors an easy way to contact you. Built with Next.js and React.",
    includes: [
      "Home, about, services, projects and contact pages",
      "Layouts that work on phones, tablets and desktops",
      "Contact form that sends enquiries to your email",
      "Page titles, descriptions, sitemap and structured data",
    ],
    proof: { href: "https://primecares.co.in/", label: "See the PrimeCare website" },
  },
  {
    id: "custom-software",
    title: "Custom software development",
    body: "Software shaped around how your business already works, for when a ready-made tool does not fit or costs too much per user.",
    includes: [
      "Backend systems and REST APIs in Node.js, PHP or Laravel",
      "Automation of tasks your team repeats every day",
      "Tools connected to each other through APIs and webhooks",
      "Login, roles and permissions",
    ],
    proof: { href: "/projects/sheopals-crm", label: "See a system I built" },
  },
  {
    id: "app-development",
    title: "Android and iOS app development",
    body: "Mobile apps built in React Native and taken from an idea to a live store listing. The app, its backend and the admin panel can all be handled in one project.",
    includes: [
      "Android and iOS apps for customers, staff or partners",
      "Screens and user flow agreed before coding starts",
      "Backend, APIs and admin panel for the app",
      "Publishing on the Play Store and App Store",
    ],
    proof: { href: "/services/app-development", label: "See apps I have built" },
  },
  {
    id: "app-deployment",
    title: "Android and iOS app publishing",
    body: "Already have an app built? I handle developer accounts, signed builds, the store listing, privacy forms and rejection fixes on both stores, whoever wrote the app.",
    includes: [
      "Google Play Console and Apple Developer setup",
      "Signed Android App Bundle and iOS archive",
      "Store listing, screenshots and data safety forms",
      "Rejections read, fixed and resubmitted",
    ],
    proof: { href: "/services/app-deployment", label: "How app deployment works" },
  },
  {
    id: "crm-dashboards",
    title: "Custom CRMs, dashboards and admin panels",
    body: "Internal software for teams that have outgrown spreadsheets. Each role sees only the data and actions it needs, and repeated work is automated.",
    includes: [
      "Role-based access for agents, team leads, managers and admins",
      "Lead, order and task workflows",
      "Webhook and API integrations with the tools you already use",
      "MySQL-backed systems in Next.js, Node.js or Laravel",
    ],
    proof: { href: "/projects/sheopals-crm", label: "Read the CRM case study" },
  },
  {
    id: "ecommerce",
    title: "E-commerce stores",
    body: "Store themes, app integrations and speed work. This is what I did full time at an agency before moving to custom software.",
    includes: [
      "Custom and customised store themes",
      "Third-party app integrations",
      "Faster product and collection pages",
      "Cleaner path from product page to checkout",
    ],
  },
  {
    id: "redesign",
    title: "Website redesign and speed improvement",
    body: "For sites that look dated or load slowly. I start by finding out what is actually wrong, then fix that instead of rebuilding everything by default.",
    includes: [
      "Core Web Vitals and mobile speed fixes",
      "New layout and clearer page structure",
      "Redirects, so old links keep working after the change",
      "Existing content kept wherever it still does its job",
    ],
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    body: "The part of SEO a developer controls: making sure Google can crawl, understand and correctly display every page.",
    includes: [
      "Indexing, canonical and sitemap checks",
      "Structured data for the business, services and articles",
      "Headings, internal links and page titles",
      "Audit report with fixes listed in priority order",
    ],
    proof: { href: "/blog", label: "Read the guides I publish" },
  },
];

const FAQS = [
  {
    q: "Do you use templates or build custom designs?",
    a: "Business websites, dashboards and CRMs are written in code with Next.js, React or Laravel, so the design is made for your content. For online stores, customising a good existing theme is often the better use of the budget, and I will say so when that is the case.",
  },
  {
    q: "Can you build my app and publish it too?",
    a: "Yes. I build Android and iOS apps in React Native and publish them on the Play Store and App Store. You can also hire me for only one part: building an app, or publishing one that is already finished.",
  },
  {
    q: "Can you guarantee a first-page ranking on Google?",
    a: "No, and nobody honestly can. Rankings depend on competition, content and links as well as code. What I can do is build the site so that nothing technical holds it back: it can be crawled, it loads fast, and each page has a clear subject.",
  },
  {
    q: "Do you work alone or with a team?",
    a: "You deal with me directly, and I write the code. For larger products I have worked as part of a team: the PrimeCare website and doctor dashboard were delivered with a three-person product team.",
  },
  {
    q: "Can I see work that is live right now?",
    a: "Yes. The projects section on the homepage links to live websites and to three apps on Google Play, and the CRM case study covers an internal system that cannot be opened publicly.",
  },
  {
    q: "What do you need from me to give a quote?",
    a: "What the business does, which pages or features you need, two or three websites you like, whether you already have a domain, hosting and content, and the date you want to go live.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    ...SERVICES.map((service) => ({
      "@type": "Service",
      "@id": `${CANONICAL}#${service.id}`,
      name: service.title,
      serviceType: service.title,
      description: service.body,
      areaServed: { "@type": "Country", name: "India" },
      provider: { "@id": "https://mohitkoli.in/#person" },
      url: `${CANONICAL}#${service.id}`,
    })),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://mohitkoli.in/" },
        { "@type": "ListItem", position: 2, name: "Services", item: CANONICAL },
      ],
    },
  ],
};

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8";
const link = "font-semibold text-primary-400 underline underline-offset-4 hover:text-primary-300";

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white">Web, App and Software Development Services in India</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
          I&apos;m Mohit Koli, a software developer in New Delhi. I build websites, Android and iOS apps, and custom
          software, and I publish apps to the Play Store and App Store. Below is what each service covers, with
          work linked where it can be shown.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/#contact" className="rounded-xl bg-primary-600 px-6 py-3 text-center font-semibold text-white hover:bg-primary-500">
            Get a Quote
          </Link>
          <Link href="/#projects" className="rounded-xl border border-white/10 px-6 py-3 text-center font-semibold text-white hover:border-white/30">
            See Live Projects
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article key={service.id} id={service.id} className={`${card} scroll-mt-28 flex flex-col`}>
              <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-300">{service.body}</p>
              <ul className="mt-5 mb-6 list-disc space-y-2 pl-5 text-gray-400 marker:text-primary-500">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {service.proof && (
                <p className="mt-auto">
                  {service.proof.href.startsWith("/") ? (
                    <Link href={service.proof.href} className={link}>{service.proof.label}</Link>
                  ) : (
                    <a href={service.proof.href} target="_blank" rel="noopener noreferrer" className={link}>{service.proof.label}</a>
                  )}
                </p>
              )}
            </article>
          ))}
        </div>

        <section className="mt-16" aria-labelledby="services-faq">
          <h2 id="services-faq" className="text-3xl font-bold text-white">Questions to ask before you hire</h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className={card}>
                <h3 className="text-xl font-semibold text-white">{faq.q}</h3>
                <p className="mt-3 leading-relaxed text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-12 text-lg text-gray-300">
          Have something in mind? <Link href="/#contact" className={link}>Send the details</Link> or read{" "}
          <Link href="/profile" className={link}>more about my background</Link>.
        </p>
      </section>
    </div>
  );
}
