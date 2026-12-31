import Image from "next/image";
import Link from "next/link";

// Career told as a release log, newest first. All motion is CSS: `.reveal` for the cards and
// `.journey-line` (globals.css) for the line that follows the scroll.

type Change = { type: "Added" | "Improved"; text: string };

type Role = {
  version: string;
  period: string;
  title: string;
  company: string;
  current?: boolean;
  changes: Change[];
  tags: string[];
  link?: { href: string; label: string };
};

const roles: Role[] = [
  {
    version: "v3.0",
    period: "Present",
    title: "Web Developer",
    company: "Sheopals Pvt Ltd",
    current: true,
    changes: [
      { type: "Added", text: "A complex CRM system with role-based access for agents, team leads and admins" },
      { type: "Added", text: "Automation workflows and third-party integrations through cURL and webhooks" },
      { type: "Added", text: "Responsive websites in HTML, CSS, JavaScript, PHP and Laravel" },
    ],
    tags: ["CRM", "PHP", "Laravel", "Webhooks"],
    link: { href: "/projects/sheopals-crm", label: "Read the CRM case study" },
  },
  {
    version: "v2.0",
    period: "2024 - 2025",
    title: "Web Developer",
    company: "GPDM Agency LLP",
    changes: [
      { type: "Added", text: "Custom e-commerce themes and third-party app integrations" },
      { type: "Improved", text: "Storefront user experience and performance" },
      { type: "Improved", text: "Online stores, optimised for better conversion rates" },
    ],
    tags: ["E-commerce", "Custom Themes", "App Integrations"],
  },
  {
    version: "v1.0",
    period: "2023 - 2024",
    title: "Web Developer",
    company: "Danstring Technology",
    changes: [
      { type: "Added", text: "Website themes, plugins and custom functionality" },
      { type: "Improved", text: "Website speed and user experience" },
      { type: "Improved", text: "Responsive, SEO-friendly designs" },
    ],
    tags: ["Themes", "Plugins", "Site Speed"],
  },
];

const changeStyles = {
  Added: "bg-emerald-500/15 text-emerald-300",
  Improved: "bg-amber-500/15 text-amber-300",
} as const;

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Professional Journey</h2>
          <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm text-gray-300" aria-hidden="true">
            <span className="text-emerald-400">$</span> git log career
            <span className="typewriter-caret inline-block h-4 w-2 bg-gray-300"></span>
          </p>
        </div>

        <div className="relative">
          {/* Track, and the part of it that fills as you scroll */}
          <div className="absolute top-6 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-white/10 md:left-52" aria-hidden="true">
            <div className="journey-line h-full w-full bg-gradient-to-b from-primary-500 via-primary-600 to-primary-600/20"></div>
          </div>

          <ol className="space-y-12">
            {roles.map((role) => (
              <li key={role.version} className="relative pl-16 md:grid md:grid-cols-[9rem_1fr] md:gap-x-32 md:pl-0">
                {/* Node on the line */}
                <div className="absolute left-6 top-0 -translate-x-1/2 md:left-52" aria-hidden="true">
                  {role.current ? (
                    <div className="relative h-12 w-12">
                      <span className="absolute inset-0 rounded-full bg-primary-500/50 animate-ping [animation-duration:2.4s]"></span>
                      <Image src="/assets/mohit-koli-profile-photo.jpg" alt="" width={48} height={48} className="relative h-12 w-12 rounded-full border-2 border-primary-500 object-cover" />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/15 bg-[#0f0f0f]">
                      <span className="h-3 w-3 rounded-full bg-primary-500"></span>
                    </div>
                  )}
                </div>

                <div className="reveal mb-4 flex items-baseline gap-3 md:mb-0 md:block md:text-right">
                  <p className={`font-mono text-3xl font-bold md:text-5xl ${role.current ? "text-primary-500" : "text-gray-400"}`}>{role.version}</p>
                  <p className="text-sm font-semibold text-gray-300 md:mt-2">{role.period}</p>
                </div>

                <article className={`reveal reveal-d1 relative overflow-hidden rounded-3xl border p-6 md:p-8 ${role.current ? "border-primary-500/40 bg-[#0f0f0f] shadow-[0_0_60px_-20px_rgba(220,38,38,0.6)]" : "border-white/10 bg-[#0d0d0d]"}`}>
                  {role.current && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(220,38,38,0.22),transparent_55%)] pointer-events-none"></div>
                  )}
                  <div className="relative">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">{role.company}</h3>
                        <p className="mt-1 font-semibold text-primary-400">{role.title}</p>
                      </div>
                      {role.current && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
                          Current role
                        </span>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {role.changes.map((change) => (
                        <li key={change.text} className="flex flex-col items-start gap-1.5 sm:flex-row sm:gap-3">
                          <span className={`w-20 shrink-0 rounded-md px-2 py-0.5 text-center font-mono text-xs font-semibold leading-5 ${changeStyles[change.type]}`}>{change.type}</span>
                          <span className="text-sm leading-6 text-gray-300">{change.text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                      {role.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-gray-300">{tag}</span>
                      ))}
                      {role.link && (
                        <Link href={role.link.href} className="hover-target text-sm font-semibold text-primary-400 underline-offset-4 hover:underline sm:ml-auto">
                          {role.link.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
