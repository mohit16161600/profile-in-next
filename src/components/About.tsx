"use client";

import Link from "next/link";

const focusAreas = [
  {
    title: "Business Websites",
    description: "SEO-friendly company websites built for credibility, faster loading, and stronger lead generation.",
    tags: ["Next.js", "SEO", "Responsive"],
  },
  {
    title: "Android & iOS Apps",
    description: "Mobile apps built from idea to store listing: screens, backend, testing, and Play Store and App Store publishing.",
    tags: ["React Native", "Android", "iOS"],
  },
  {
    title: "Custom Software & Dashboards",
    description: "CRM panels, admin systems, and internal tools designed around real team workflows and clean data flow.",
    tags: ["React", "Laravel", "APIs"],
  },
  {
    title: "Performance Upgrades",
    description: "Technical improvements that strengthen Core Web Vitals, user experience, and conversion-focused structure.",
    tags: ["Performance", "Technical SEO", "UX"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-600 rounded-full blur-3xl opacity-20 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary-600 rounded-full blur-3xl opacity-20 pointer-events-none hidden md:block"></div>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="reveal">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full glass border border-primary-500/30 text-primary-400 text-sm font-medium mb-8">
              <span className="mr-2">About The Developer</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              Software, Web and App Development That Balances <span className="text-primary-500">Design</span>, <span className="text-secondary-500">Performance</span>, and SEO.
            </h2>

            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I&apos;m <strong className="text-white">Mohit Koli</strong>, a <strong>software developer</strong> and <strong>full stack engineer</strong>. I build websites, dashboards and custom software with <strong>Next.js</strong>, <strong>React</strong>, <strong>PHP</strong> and <strong>Laravel</strong>. I also <strong>build Android and iOS apps</strong> and publish them on the Play Store and App Store. App publishing is one of my specialities: I handle everything from the developer account to the live listing, including apps built by someone else.
              </p>
              <p>
                My work sits at the intersection of frontend quality, backend logic, and technical SEO. That means I focus on websites and web apps that are not only visually polished, but also fast, scalable, mobile-friendly, and structured to support search visibility and better conversions.
              </p>
              <p>
                As <strong>Senior Web Developer</strong> at <span className="font-semibold text-white">Sheopals Pvt Ltd</span>, I build responsive dashboards and workflow-driven systems. Through <strong className="text-white">mohitkoli.in</strong>, I also help clients with website redesigns, SEO-aware development, performance improvements, and production-ready business websites.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="px-7 py-3.5 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">Hire Me</a>
              <a href="#experience" className="px-7 py-3.5 glass text-white border border-white/20 rounded-xl font-semibold hover:bg-white/10 hover:border-white/30 transition-all shadow-sm hover:shadow-md">View Journey</a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="reveal reveal-d1 glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300 border border-primary-500/20">
                <div className="text-4xl font-bold text-primary-500 mb-2">3.5+</div>
                <div className="text-sm font-medium text-gray-400">Years of Experience</div>
              </div>
              <div className="reveal reveal-d2 glass p-6 rounded-2xl shadow-sm hover:scale-105 transition-transform duration-300 border border-secondary-500/20">
                <div className="text-4xl font-bold text-secondary-500 mb-2">20+</div>
                <div className="text-sm font-medium text-gray-400">Projects Delivered</div>
              </div>
              <div className="reveal reveal-d3 glass p-6 rounded-2xl shadow-sm hover:scale-105 transition-transform duration-300 border border-emerald-500/20">
                <div className="text-4xl font-bold text-emerald-500 mb-2">B.Tech</div>
                <div className="text-sm font-medium text-gray-400">Computer Science, BPIT Delhi</div>
              </div>
              <div className="reveal reveal-d4 glass p-6 rounded-2xl hover:scale-105 transition-transform duration-300 border border-orange-500/20">
                <div className="text-4xl font-bold text-orange-500 mb-2">Full stack</div>
                <div className="text-sm font-medium text-gray-400">Frontend, backend and deployment</div>
              </div>
            </div>

            <div className="reveal reveal-d5 glass rounded-3xl border border-white/10 p-8 lg:p-10">
              <h3 className="text-2xl font-bold text-white mb-4">What I help clients with</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                These are the main kinds of work I take on. The{" "}
                <Link href="/services" className="text-primary-400 underline underline-offset-4 hover:text-primary-300">services page</Link>{" "}
                lists what each one includes.
              </p>

              <div className="space-y-4">
                {focusAreas.map((area) => (
                  <div key={area.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h4 className="text-lg font-semibold text-white">{area.title}</h4>
                      <div className="flex flex-wrap gap-2">
                        {area.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 text-xs font-semibold rounded-full border border-white/10 bg-black/20 text-gray-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-400">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
