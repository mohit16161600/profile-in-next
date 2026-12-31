// Everything that moves here is CSS. The draw-in effects key off `.is-visible`, which ScrollReveal
// puts on the nearest `.reveal` parent, so this can stay a Server Component.

const years = [
  { year: 2019, label: "B.Tech", labelColor: "text-primary-400", dot: "bg-primary-500 ring-primary-500/25" },
  { year: 2020, dot: "bg-primary-600 ring-transparent" },
  { year: 2021, label: "DSA", labelColor: "text-purple-400", dot: "bg-purple-500 ring-purple-500/25" },
  { year: 2022, dot: "bg-primary-600 ring-transparent" },
  { year: 2023, dot: "bg-primary-500 ring-primary-500/25" },
  { year: 2024, label: "Web Dev", labelColor: "text-emerald-400", dot: "bg-emerald-500 ring-emerald-500/25" },
];

const growX = "origin-left scale-x-0 transition-transform ease-out [.is-visible_&]:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none";
const growY = "origin-bottom scale-y-0 transition-transform ease-out [.is-visible_&]:scale-y-100 motion-reduce:scale-y-100 motion-reduce:transition-none";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 mt-5">
      {items.map((item) => (
        <li key={item} className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-gray-300">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Qualification() {
  return (
    <section id="qualification" className="py-24 bg-transparent relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Education &amp; Certifications</h2>
          <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        {/* Year line. Decorative: every date on it is repeated as text in the cards below. */}
        <div className="reveal relative max-w-4xl mx-auto mb-12" aria-hidden="true">
          <div className="absolute top-[31px] left-[8.333%] right-[8.333%] h-0.5 bg-white/10"></div>
          <div className={`absolute top-[31px] left-[8.333%] w-2/3 h-0.5 bg-primary-600 duration-[1400ms] ${growX}`}></div>
          <div className="relative grid grid-cols-6">
            {years.map(({ year, label, labelColor, dot }) => (
              <div key={year} className="flex flex-col items-center">
                <span className={`h-6 text-xs font-bold ${labelColor ?? ""}`}>{label}</span>
                <span className={`h-4 w-4 rounded-full ring-4 ${dot}`}></span>
                <span className="mt-3 text-sm font-medium text-gray-400">{year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Degree */}
          <article className="reveal reveal-d1 relative overflow-hidden rounded-3xl border border-primary-500/30 bg-[#0d0d0d] p-8 md:p-12 lg:col-span-2">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_25%,rgba(220,38,38,0.25),transparent_55%)] pointer-events-none"></div>
            <div className="absolute inset-3 rounded-2xl border border-dashed border-primary-500/25 pointer-events-none"></div>

            <div className="relative">
              <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="inline-block rounded-full bg-primary-500/15 px-3 py-1 text-sm font-semibold text-primary-400">2019 - 2023</p>
                  <h3 className="mt-4 text-3xl md:text-4xl font-bold text-white tracking-tight">B.Tech in CSE</h3>
                  <p className="mt-3 text-lg font-medium text-gray-200">Bhagwan Parshuram Institute of Technology</p>
                  <p className="mt-1 text-sm text-gray-400">BPIT, affiliated with GGSIPU</p>
                  <p className="mt-6 max-w-2xl text-gray-300 leading-relaxed">
                    Built a strong foundation in software engineering, database systems, web technologies, object-oriented
                    programming and system design principles through formal computer science education.
                  </p>
                </div>

                {/* Seal */}
                <div className="relative h-28 w-28 md:h-44 md:w-44 shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin [animation-duration:28s] motion-reduce:animate-none">
                    <defs>
                      <path id="edu-seal-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
                    </defs>
                    <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" className="text-primary-500" />
                    <text className="fill-red-300 text-[10px] font-bold">
                      <textPath href="#edu-seal-ring" textLength="282">BACHELOR OF TECHNOLOGY • COMPUTER SCIENCE •</textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-[27%] flex items-center justify-center rounded-full bg-primary-600 text-white shadow-[0_0_32px_rgba(220,38,38,0.55)]">
                    <svg className="h-3/5 w-3/5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M12 4 2 9l10 5 10-5-10-5zM6 11.2V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.8M22 9v6" />
                    </svg>
                  </div>
                </div>
              </div>

              <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {["Computer Science", "Software Engineering", "Database Systems", "Web Technologies"].map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-gray-200">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-primary-500" aria-hidden="true"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Certification */}
          <article className="reveal reveal-d2 relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-[#0d0d0d] p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(16,185,129,0.18),transparent_55%)] pointer-events-none"></div>
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-emerald-400">2024</p>
                  <h3 className="mt-1 text-xl font-bold text-white">Web Development</h3>
                  <p className="mt-1 text-sm text-gray-400">Professional Certification, Full Stack Specialization</p>
                </div>
                {/* Code window whose lines type in */}
                <div className="w-24 shrink-0 rounded-lg border border-white/10 bg-black/50 p-2" aria-hidden="true">
                  <div className="mb-2 flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  </div>
                  <div className="space-y-1.5">
                    {["w-10 bg-emerald-400 delay-300", "ml-2 w-14 bg-white/30 delay-500", "ml-2 w-9 bg-sky-400/70 delay-700", "w-10 bg-emerald-400 delay-1000"].map((line) => (
                      <div key={line} className={`h-1 rounded-full duration-500 ${line} ${growX}`}></div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                Strengthened practical knowledge of frontend and backend development, responsive UI construction, API
                communication and modern deployment.
              </p>
              <Tags items={["Full Stack Development", "Frontend Architecture", "Backend Fundamentals", "Deployment Basics"]} />
            </div>
          </article>

          {/* DSA */}
          <article className="reveal reveal-d3 relative overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0d0d0d] p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(168,85,247,0.18),transparent_55%)] pointer-events-none"></div>
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-purple-400">2021</p>
                  <h3 className="mt-1 text-xl font-bold text-white">Data Structures</h3>
                  <p className="mt-1 text-sm text-gray-400">Algorithms and core CS fundamentals</p>
                </div>
                {/* A sorted array */}
                <div className="flex h-14 w-24 shrink-0 items-end gap-1.5" aria-hidden="true">
                  {["h-[20%] delay-200", "h-[36%] delay-300", "h-[52%] delay-500", "h-[68%] delay-700", "h-[84%] delay-1000", "h-full delay-[1200ms]"].map((bar) => (
                    <div key={bar} className={`flex-1 rounded-t bg-gradient-to-t from-purple-700 to-purple-400 duration-500 ${bar} ${growY}`}></div>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                Improved analytical thinking and coding efficiency by studying data structures, algorithmic patterns and
                time complexity.
              </p>
              <Tags items={["Algorithms", "Complexity Analysis", "Problem Solving", "Logic Building"]} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
