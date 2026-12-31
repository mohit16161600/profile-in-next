import Link from "next/link";

// The skill list drawn as a keyboard. Plain CSS, no client JS: `.reveal` starts the colour wave
// (`.key-wave` in globals.css) and hover presses a key.
//
// `logo` is a full-colour file in /assets/tech, `icon` a one-colour symbol in /assets/tech/sprite.svg.
type Key = { name: string; logo?: string; filter?: string; icon?: string; color?: string };

const rows: { label: string; accent: string; keys: Key[] }[] = [
  {
    label: "Frontend",
    accent: "#ef4444",
    keys: [
      { name: "React.js", logo: "react" },
      { name: "Next.js", logo: "nextjs", filter: "invert(1)" },
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript (ES6+)", icon: "javascript", color: "#f7df1e" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "HTML5", icon: "html5", color: "#e34f26" },
      { name: "CSS3", icon: "css", color: "#a078d1" },
      { name: "Bootstrap", icon: "bootstrap", color: "#9b6fd6" },
      { name: "Framer Motion", logo: "framermotion", filter: "invert(1)" },
      { name: "Zustand" },
      { name: "jQuery" },
      { name: "Responsive Design" },
      { name: "Semantic HTML" },
      { name: "UI/UX Implementation" },
    ],
  },
  {
    label: "Mobile",
    accent: "#a855f7",
    keys: [
      { name: "React Native", logo: "react" },
      { name: "Android Apps", icon: "android", color: "#3ddc84" },
      { name: "iOS Apps", icon: "apple", color: "#ffffff" },
      { name: "Play Store Publishing", icon: "googleplay", color: "#34d399" },
      { name: "App Store Publishing", icon: "apple", color: "#38bdf8" },
    ],
  },
  {
    label: "Backend",
    accent: "#22c55e",
    keys: [
      { name: "Node.js", logo: "nodejs" },
      { name: "PHP 8+", logo: "php", filter: "brightness(1.25)" },
      { name: "Laravel", logo: "laravel" },
      { name: "REST APIs" },
      { name: "WebSocket" },
      { name: "Webhook Automation" },
      { name: "Authentication" },
      { name: "Role-Based Access" },
      { name: "CRUD Systems" },
    ],
  },
  {
    label: "Data & Cloud",
    accent: "#38bdf8",
    keys: [
      { name: "MySQL", logo: "mysql", filter: "brightness(1.9)" },
      { name: "PostgreSQL" },
      { name: "Supabase", logo: "supabase" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Redis", logo: "redis" },
      { name: "Docker", icon: "docker", color: "#2496ed" },
      { name: "Vercel", icon: "vercel", color: "#ffffff" },
      { name: "Cloudflare", icon: "cloudflare", color: "#f38020" },
      { name: "Deployment Workflows" },
    ],
  },
  {
    label: "APIs & AI",
    accent: "#f59e0b",
    keys: [
      { name: "Razorpay", icon: "razorpay", color: "#3395ff" },
      { name: "Cashfree Payments" },
      { name: "Meta Graph API", icon: "meta", color: "#0a84ff" },
      { name: "Gemini API", icon: "gemini", color: "#a78bfa" },
      { name: "OpenAI API" },
      { name: "API Integrations" },
    ],
  },
  {
    label: "Tools & SEO",
    accent: "#ec4899",
    keys: [
      { name: "Git", icon: "git", color: "#f05032" },
      { name: "GitHub", icon: "github", color: "#ffffff" },
      { name: "Figma", icon: "figma", color: "#f24e1e" },
      { name: "VS Code" },
      { name: "Technical SEO" },
      { name: "Performance Optimization" },
      { name: "Content Structuring" },
      { name: "Debugging" },
      { name: "Agile/Scrum" },
    ],
  },
];

const keycap =
  "rounded-lg border border-white/10 bg-gradient-to-b from-[#262626] to-[#171717] px-3 py-2.5 text-sm font-semibold " +
  "shadow-[0_4px_0_#000,0_5px_0_rgba(255,255,255,0.09),inset_0_1px_0_rgba(255,255,255,0.12)] transition duration-150 " +
  "hover:translate-y-[3px] hover:border-(--accent) hover:shadow-[0_1px_0_#000,0_2px_0_rgba(255,255,255,0.09),0_0_22px_-4px_var(--accent)]";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-transparent relative">
      <div className="absolute inset-0 bg-[url('/assets/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="reveal text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Technical Arsenal</h2>
          <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
          <p className="mt-6 max-w-2xl mx-auto text-gray-400 leading-relaxed">
            The keys I press to build, launch and run websites, Android and iOS apps, CRMs and custom web applications.
          </p>
        </div>

        <div className="reveal reveal-d1 relative">
          {/* Light under the keyboard */}
          <div className="absolute inset-x-8 -bottom-4 top-8 hidden rounded-[3rem] bg-gradient-to-r from-red-600 via-purple-600 to-sky-500 opacity-25 blur-3xl md:block" aria-hidden="true"></div>

          <div className="relative rounded-3xl border border-white/10 bg-[#0b0b0b] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_0_#050505,0_11px_0_rgba(255,255,255,0.08)] md:p-7">
            <div className="space-y-6 md:space-y-5">
              {rows.map((row, rowIndex) => (
                <div key={row.label} className="flex flex-col gap-3 md:flex-row" style={{ "--accent": row.accent } as React.CSSProperties}>
                  <h3 className="flex shrink-0 items-center gap-2.5 rounded-lg border border-[color-mix(in_srgb,var(--accent)_50%,transparent)] bg-[color-mix(in_srgb,var(--accent)_16%,#0b0b0b)] px-4 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_#000,0_5px_0_color-mix(in_srgb,var(--accent)_35%,transparent)] md:w-36">
                    <span className="h-2 w-2 rounded-full bg-(--accent) shadow-[0_0_10px_var(--accent)]" aria-hidden="true"></span>
                    {row.label}
                  </h3>
                  <ul className="flex flex-1 flex-wrap gap-x-2 gap-y-3">
                    {row.keys.map((item, index) => (
                      <li
                        key={item.name}
                        style={{ "--i": rowIndex * 3 + index } as React.CSSProperties}
                        className={`key-wave flex grow items-center justify-center gap-2 text-gray-200 hover:text-white ${keycap}`}
                      >
                        {item.logo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={`/assets/tech/${item.logo}.svg`} alt="" width={18} height={18} loading="lazy" decoding="async" className="h-[18px] w-[18px] object-contain" style={{ filter: item.filter }} />
                        )}
                        {item.icon && (
                          <svg className="h-[18px] w-[18px] fill-current" style={{ color: item.color }} aria-hidden="true">
                            <use href={`/assets/tech/sprite.svg#${item.icon}`} />
                          </svg>
                        )}
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Space bar and Enter */}
              <div className="flex flex-col gap-3 border-t border-white/5 pt-6 sm:flex-row" style={{ "--accent": "#ef4444" } as React.CSSProperties}>
                <p className={`flex-1 text-center text-gray-300 ${keycap}`}>Have an idea for a website or an app?</p>
                <Link href="/#contact" className="hover-target flex items-center justify-center gap-3 rounded-lg bg-primary-600 px-8 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_#7f1d1d] transition duration-150 hover:translate-y-[3px] hover:bg-primary-700 hover:shadow-[0_1px_0_#7f1d1d]">
                  Press Enter
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 5v7a3 3 0 0 1-3 3H5m5-5-5 5 5 5" /></svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
