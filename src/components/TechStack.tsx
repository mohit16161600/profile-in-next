"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Icons are vendored locally (devicon, MIT) under /public/assets/tech — plain <img> rather than
// next/image because these are already-tiny SVGs. `filter` rescues logos too dark for this background.
const technologies = [
    { name: "Next.js", src: "/assets/tech/nextjs.svg", color: "#ffffff", filter: "invert(1)" },
    { name: "React", src: "/assets/tech/react.svg", color: "#61dafb" },
    { name: "TypeScript", src: "/assets/tech/typescript.svg", color: "#3178c6" },
    { name: "Tailwind CSS", src: "/assets/tech/tailwindcss.svg", color: "#38bdf8" },
    { name: "Node.js", src: "/assets/tech/nodejs.svg", color: "#5fa04e" },
    { name: "MySQL", src: "/assets/tech/mysql.svg", color: "#00a3e0", filter: "brightness(1.9)" },
    { name: "React Native", src: "/assets/tech/react.svg", color: "#a78bfa", filter: "hue-rotate(65deg)" },
    { name: "Supabase", src: "/assets/tech/supabase.svg", color: "#3ecf8e" },
    { name: "Redis", src: "/assets/tech/redis.svg", color: "#ff4438" },
    { name: "PHP", src: "/assets/tech/php.svg", color: "#8892bf", filter: "brightness(1.25)" },
    { name: "Laravel", src: "/assets/tech/laravel.svg", color: "#ff2d20" },
    { name: "Framer Motion", src: "/assets/tech/framermotion.svg", color: "#f0abfc", filter: "brightness(0) invert(1)" },
];

// Every pairing was checked against the project's own code, live site or case study. Only list what a
// project really uses.
const projects: { name: string; uses: string[] }[] = [
    { name: "All", uses: technologies.map((tech) => tech.name) },
    { name: "Meenazo", uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"] },
    { name: "Mobile apps", uses: ["React Native", "React"] },
    { name: "InstaExchange", uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"] },
    { name: "PrimeCare", uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"] },
    { name: "Sheopals CRM", uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "Redis"] },
    { name: "Crypto Sim", uses: ["Next.js", "React", "Tailwind CSS"] },
    { name: "Client sites", uses: ["PHP", "Laravel"] },
    { name: "This site", uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Framer Motion"] },
];

const STEP_MS = 2600; // Keep in step with .animate-stack-step in globals.css.

export default function TechStack() {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);

    // The tour plays once, when the section is first seen, and any click ends it.
    useEffect(() => {
        if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            setPlaying(true);
        }, { threshold: 0.4 });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!playing) return;
        const timer = setTimeout(() => {
            const next = (active + 1) % projects.length;
            setActive(next);
            if (next === 0) setPlaying(false);
        }, STEP_MS);
        return () => clearTimeout(timer);
    }, [playing, active]);

    const project = projects[active];

    return (
        <section
            ref={sectionRef}
            className="py-20 bg-[#050505] relative overflow-hidden border-y border-white/5"
            aria-labelledby="tech-stack-heading"
        >
            <div className="absolute inset-0 bg-[url('/assets/grid.svg')] bg-center opacity-10 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="reveal text-center mb-10">
                    <h2 id="tech-stack-heading" className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                        What powers my projects
                    </h2>
                    <p className="text-gray-400">Pick a project and see its technologies light up.</p>
                </div>

                <div className="reveal reveal-d1 flex flex-wrap justify-center gap-2 md:gap-3 mb-10" role="group" aria-label="Choose a project">
                    {projects.map((item, index) => (
                        <button
                            key={item.name}
                            type="button"
                            aria-pressed={index === active}
                            onClick={() => {
                                setPlaying(false);
                                setActive(index);
                            }}
                            className={`relative overflow-hidden rounded-full border px-4 py-2 text-sm font-medium transition-colors hover-target ${index === active
                                ? "border-primary-500 bg-primary-600/20 text-white"
                                : "border-white/10 bg-white/5 text-gray-300 hover:border-white/30 hover:text-white"
                                }`}
                        >
                            {item.name}
                            {playing && index === active && (
                                <span className="animate-stack-step absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-500" aria-hidden="true"></span>
                            )}
                        </button>
                    ))}
                </div>

                <ul className="reveal reveal-d2 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                    {technologies.map((tech, index) => {
                        const lit = project.uses.includes(tech.name);
                        return (
                            <li
                                key={tech.name}
                                style={{ "--tech": tech.color, transitionDelay: lit ? `${index * 35}ms` : "0ms" } as React.CSSProperties}
                                className={`flex flex-col items-center gap-3 rounded-2xl border px-2 py-6 transition-all duration-500 motion-reduce:transition-none ${lit
                                    ? "border-[color-mix(in_srgb,var(--tech)_45%,transparent)] bg-[color-mix(in_srgb,var(--tech)_9%,transparent)] shadow-[0_0_36px_-10px_var(--tech)]"
                                    : "border-white/5 bg-transparent scale-95"
                                    }`}
                            >
                                {/* Only the logo dims. The label keeps full contrast so it stays readable. */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={tech.src}
                                    alt=""
                                    width={48}
                                    height={48}
                                    loading="lazy"
                                    decoding="async"
                                    fetchPriority="low"
                                    style={{ filter: `${tech.filter ?? ""} ${lit ? "" : "grayscale(1)"}`.trim() || undefined }}
                                    className={`h-10 w-10 md:h-12 md:w-12 object-contain transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-20"}`}
                                />
                                <span className={`text-center text-xs md:text-sm font-medium transition-colors duration-500 ${lit ? "text-white" : "text-gray-400"}`}>
                                    {tech.name}
                                </span>
                            </li>
                        );
                    })}
                </ul>

                {/* Silent during the tour, so screen readers are not interrupted every few seconds. */}
                <p className="mt-8 min-h-12 text-center text-sm text-gray-400" aria-live={playing ? "off" : "polite"}>
                    {active === 0 ? (
                        <>The full set I build with. <Link href="/#projects" className="text-primary-400 underline underline-offset-4 hover:text-primary-300">See the projects</Link></>
                    ) : (
                        <><strong className="text-white">{project.name}:</strong> {project.uses.join(", ")}</>
                    )}
                </p>
            </div>
        </section>
    );
}
