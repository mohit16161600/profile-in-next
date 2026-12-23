import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/chatgpt-advanced-voice-band-gpt-live-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/chatgpt-advanced-voice-band-gpt-live-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
// Separate from PUBLISHED on purpose: 23 December par page ko "band ho raha" se
// "band ho gaya" me badla gaya. Keep these two apart so a later edit never rewrites
// the publish date.
const MODIFIED = "2026-12-23T00:00:00.000Z";
const VERIFIED = "23 December 2026";

const TITLE = "ChatGPT Advanced Voice Band Ho Gaya — Ab GPT-Live Default, Kya Badla";
const DESCRIPTION =
    "11 December 2026 ko ChatGPT ki Advanced aur Standard Voice band ho gayi. Ab GPT-Live default hai. Kya badla, kya bacha aur voice na chale to kya karein.";

export const metadata: Metadata = {
    title: "ChatGPT Advanced Voice Band Ho Gaya: Ab GPT-Live, Kya Badla",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "chatgpt advanced voice band",

        // SECONDARY — H2 aur body
        "chatgpt advanced voice band ho gaya", "chatgpt advanced voice retired", "chatgpt standard voice gone",
        "gpt live kya hai", "chatgpt voice not working", "chatgpt voice 11 december",

        // LONG-TAIL — FAQ aur specific sections
        "chatgpt voice band ho gaya kya kare", "gpt live vs advanced voice", "gpt live limit",
        "chatgpt screen sharing voice", "custom gpt voice band",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: MODIFIED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "ChatGPT Advanced Voice 11 December 2026 ko band, ab GPT-Live" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "ChatGPT Advanced Voice Band Ho Gaya",
        description: "Advanced aur Standard Voice 11 December ko chali gayi. Ab GPT-Live default hai — par camera aur screen share abhi bhi purane mode par.",
        images: [IMAGE],
    },
};

/**
 * Sources: OpenAI ne ye 10 November 2026 ko announce kiya aur 11 December 2026 ko lagu
 * kiya. Ye uske release notes, Help Center article aur news coverage se liya gaya hai
 * (23 December 2026 ko check). Limits wali line secondary reporting hai — isliye
 * "reports ke mutabik" likha hai. Jaan-boojh kar nahi likha: GPT-Live me camera/screen
 * share kab aayega (OpenAI ne date nahi di), aur koi feature claim jo confirm na ho.
 */
const CHANGES = [
    {
        thing: "Advanced Voice",
        status: "Band",
        detail: "11 December 2026 ko model picker se hata di gayi. Jinhone ise select kiya tha, wo apne aap GPT-Live par shift ho gaye.",
        tone: "red" as const,
    },
    {
        thing: "Standard Voice",
        status: "Band",
        detail: "Ye bhi usi din gayi. 2025 me logon ne isko bachaya tha — is baar OpenAI ne faisla nahi palta.",
        tone: "red" as const,
    },
    {
        thing: "Camera aur screen sharing",
        status: "Abhi chalu",
        detail: "GPT-Live inko abhi support nahi karta. Isliye iOS/Android app me eligible subscribers ke liye ye Advanced Voice par chal rahe hain — jab tak GPT-Live me ye nahi aa jaate.",
        tone: "green" as const,
    },
    {
        thing: "Custom GPTs ki voice",
        status: "Band",
        detail: "11 December ko custom GPTs khud retire ho gaye, aur unke saath unki voice bhi chali gayi. Ye GPT-Live par shift nahi hui.",
        tone: "red" as const,
    },
    {
        thing: "Purani voice chats",
        status: "Safe",
        detail: "History me hain. Unko text likh kar ya GPT-Live me aage badha sakte hain — delete nahi hui.",
        tone: "green" as const,
    },
    {
        thing: "GPT-Live",
        status: "Ab default",
        detail: "July 2026 me aaya full-duplex model. Ab ChatGPT ki saari voice baat isi par hoti hai.",
        tone: "green" as const,
    },
];

const TONE = {
    red: "border-red-400/30 bg-red-400/5 text-red-300",
    green: "border-green-400/30 bg-green-400/5 text-green-300",
    amber: "border-amber-400/30 bg-amber-400/5 text-amber-300",
};

const TODO = [
    {
        n: 1,
        title: "Voice kholiye — ab seedha GPT-Live milega",
        body: "Kuch setting badalne ki zaroorat nahi. Voice button dabaiye, GPT-Live hi khulega. Full-duplex ka matlab hai aap beech me tok sakte hain — pehle jaise baari ka intezaar nahi karna padta. Shuru me thoda alag lagega, isliye do-teen chhoti baatein karke aadat daal lijiye.",
    },
    {
        n: 2,
        title: "Purani voice chat aage badhani hai? History se kholiye",
        body: "Purani voice chats history me hi hain. Kholiye aur ya to type karke aage badhaiye, ya GPT-Live me bol kar. Sirf wo purana voice model nahi milega jisme chat shuru hui thi.",
    },
    {
        n: 3,
        title: "Camera ya screen share chahiye to mobile app use kijiye",
        body: "GPT-Live abhi camera aur screen sharing nahi karta. iOS/Android app me eligible subscribers ke liye ye dono Advanced Voice par chal rahe hain. Matlab aapka voice kaam filhal do raaston par bata hai — ye jaan lena confusion bachaata hai.",
    },
    {
        n: 4,
        title: "Custom GPT se voice baat karte the to naya tareeka chuniye",
        body: "Custom GPTs 11 December ko retire ho gaye, unki voice bhi unke saath gayi. Agar aapke custom GPT ki instructions kahin likhi hain, to unhe normal chat ke shuru me de kar GPT-Live me baat kar sakte hain.",
    },
];

const FAQ = [
    {
        q: "ChatGPT ki Advanced Voice kab band hui?",
        a: "11 December 2026 ko. OpenAI ne 10 November 2026 ko announce kiya tha, aur usi date par Advanced Voice aur Standard Voice dono model picker se hata di gayi. Ab GPT-Live default voice hai.",
    },
    {
        q: "Matlab ChatGPT me voice feature hi khatam ho gaya?",
        a: "Nahi. Voice hai, bas model badal gaya. Saari voice baat ab GPT-Live par hoti hai — wo July 2026 me aaya model hai. Jinhone purana mode select kiya tha, unhe apne aap Live par shift kar diya gaya.",
    },
    {
        q: "GPT-Live aur Advanced Voice me fark kya hai?",
        a: "GPT-Live full-duplex hai, matlab aap bol rahe hon aur wo bhi bol raha ho — dono ek saath. Advanced Voice me baari-baari baat hoti thi. Practical farak ye hai ki GPT-Live ko beech me tok sakte hain, jaise asli baat me hota hai.",
    },
    {
        q: "Meri purani voice chats delete ho gayi?",
        a: "Nahi. Wo ChatGPT ki history me hain. Unko aap text likh kar ya GPT-Live me aage badha sakte hain. Sirf wo purana voice model nahi milta jisme wo shuru hui thi.",
    },
    {
        q: "Screen sharing aur camera ka kya hua?",
        a: "GPT-Live abhi inko support nahi karta. Isliye iOS/Android app me eligible subscribers ke liye camera aur screen sharing Advanced Voice par chal rahe hain, jab tak GPT-Live me ye nahi aa jaate. OpenAI ne iski koi date nahi di.",
    },
    {
        q: "Custom GPTs ki voice ka kya hua?",
        a: "Wo band ho gayi. 11 December ko custom GPTs khud retire ho gaye, aur unke saath unki voice bhi gayi — ye GPT-Live par shift nahi hui. Is page ke pehle version me likha tha ki ye GPT-Live par shift hogi; wo baat sahi nahi nikli.",
    },
    {
        q: "GPT-Live ki limit kitni hai?",
        a: "Reports ke mutabik: Free users ko chhote 'Quip' model ka limited access milta hai, Go par 3 ghante Quip, aur Plus par 3 ghante poora GPT-Live-1.1. Apne account me jo dikhe, wahi final maaniye.",
    },
    {
        q: "Logon ne shikayat ki to kya OpenAI ne faisla palta?",
        a: "Nahi. 9 September 2025 ko ChatGPT ke head Nick Turley ne logon ke virodh ke baad Standard Voice rakhne ki baat kahi thi. Is baar bhi kuch users ne shikayat ki — Neowin ne interruptions aur chhote jawaabon par naraazgi report ki — par OpenAI ne 11 December ka faisla reverse nahi kiya.",
    },
    {
        q: "OpenAI ne ye kyun kiya?",
        a: "OpenAI ke mutabik July me GPT-Live launch hone ke baad voice conversations lagbhag double ho gayi, aur ChatGPT se bolne wale lagbhag sabhi log pehle se naya model use kar rahe the. Isliye saari voice ek model par laa di gayi.",
    },
];

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: TITLE,
        description: DESCRIPTION,
        image: IMAGE,
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        author: { "@id": "https://mohitkoli.in/#person" },
        publisher: { "@id": "https://mohitkoli.in/#person" },
        mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
        articleSection: "AI Tools",
        inLanguage: "hi-Latn",
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://mohitkoli.in/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://mohitkoli.in/blog" },
            { "@type": "ListItem", position: 3, name: "ChatGPT Advanced Voice Band", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function ChatGPTVoiceRetiring() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">ChatGPT Advanced Voice Band</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko updated
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ChatGPT Ki Advanced Voice Band Ho Gayi — Ab GPT-Live Default Hai
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            OpenAI ne 10 November 2026 ko jo announce kiya tha, wo <strong className="text-white">11
                            December 2026</strong> ko ho gaya: ChatGPT se Advanced Voice aur Standard Voice dono hat
                            gayi. Saari voice baat ab GPT-Live par hoti hai, aur jinhone purana mode chuna tha unhe apne
                            aap Live par shift kar diya gaya. Agar aapko lag raha hai ki &ldquo;voice kaam nahi kar
                            rahi&rdquo; — wo kaam kar rahi hai, bas doosre model par. Neeche saaf hai ki kya gaya, kya
                            bacha, aur ab kya karein.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-primary-500/30 bg-primary-500/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Aapki purani voice dikh nahi rahi?
                        </h2>
                        <p className="text-gray-300 leading-8 mb-4">
                            Advanced Voice aur Standard Voice ab ChatGPT me hain hi nahi. Ye kharabi nahi hai, na aapka
                            account block hua hai. Model 11 December 2026 ko hata diya gaya — voice ab GPT-Live par hai.
                        </p>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>Aapki purani voice chats history me hi hain. Unhe text likh kar ya GPT-Live me aage badha sakte hain.</li>
                            <li>Jo nahi milega: wo purana voice model jisme chat shuru hui thi.</li>
                            <li>Camera aur screen share ka raasta alag hai — neeche wale section me likha hai.</li>
                        </ul>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">11 December 2026</strong> — Advanced aur Standard Voice dono band ho gayi.</li>
                            <li><strong className="text-white">GPT-Live</strong> ab default hai. Voice khatam nahi hui, model badla hai.</li>
                            <li><strong className="text-white">Camera aur screen share</strong> iOS/Android app me abhi bhi Advanced Voice par chal rahe hain — GPT-Live inko support nahi karta.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Kya gaya, kya bacha</h2>
                        <div className="space-y-4">
                            {CHANGES.map((c) => (
                                <div key={c.thing} className={`rounded-2xl border p-5 ${TONE[c.tone]}`}>
                                    <div className="flex flex-wrap items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-white">{c.thing}</h3>
                                        <span className="text-xs font-bold uppercase tracking-wide">{c.status}</span>
                                    </div>
                                    <p className="text-gray-300 leading-7 text-sm">{c.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">GPT-Live ki limit kitni hai</h2>
                        <p className="text-gray-300 leading-8 mb-4">
                            Ye OpenAI ki apni table nahi, reports ke mutabik hai — apne account me jo dikhe, wahi final
                            maaniye:
                        </p>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">Free</strong> — chhote &ldquo;Quip&rdquo; model ka limited access.</li>
                            <li><strong className="text-white">Go</strong> — 3 ghante Quip.</li>
                            <li><strong className="text-white">Plus</strong> — 3 ghante poora GPT-Live-1.1.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Voice band hone ke baad ab kya karein</h2>
                        <div className="space-y-5">
                            {TODO.map((t) => (
                                <div key={t.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">
                                        <span className="text-primary-400 mr-2">{t.n}.</span>{t.title}
                                    </h3>
                                    <p className="text-gray-300 leading-8">{t.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Pichhli baar U-turn hua tha, is baar nahi</h2>
                        <p className="text-gray-300 leading-8">
                            9 September 2025 ko ChatGPT ke head Nick Turley ne X par kaha tha ki logon ke virodh ke
                            baad Standard Voice nahi hatayi jaayegi. Is baar bhi kuch users ne shikayat ki — Neowin ne
                            interruptions aur chhote jawaabon ko lekar naraazgi report ki. Par OpenAI ne faisla nahi
                            palta, aur 11 December ko dono purane mode hat gaye. OpenAI ka kehna hai ki GPT-Live ke
                            July launch ke baad voice conversations lagbhag double ho gayi, aur ChatGPT se bolne wale
                            lagbhag sabhi log pehle se naya model use kar rahe the.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            OpenAI ne ye badlaav 10 November 2026 ko apne release notes aur Help Center article me
                            announce kiya tha, aur 11 December 2026 ko lagu kiya. Yahan jo details hain, wo us
                            announcement aur uske baad ki news coverage se 23 December 2026 ko check ki gayi hain.
                            Limits wali jaankari secondary reporting hai, isliye usko waise hi likha gaya hai. Jo cheez
                            OpenAI ne khud confirm nahi ki — jaise GPT-Live me camera aur screen share kab aayega — wo
                            is page par nahi likhi gayi.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/chatgpt-hidden-features-hacks" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT ke chhupe features</Link>
                                {" "}— voice ke alawa jo cheezein 90% log kholte hi nahi.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-vs-gemini-vs-claude-best-ai-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT vs Gemini vs Claude</Link>
                                {" "}— agar voice hi aapki main wajah thi, to compare kar lijiye.
                            </li>
                            <li>
                                <Link href="/blog/gemini-3-1-chhupe-features-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Gemini 3.1 ke 7 chhupe feature</Link>
                                {" "}— doosri taraf kya chal raha hai.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — ChatGPT voice band hone ke baad</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="chatgpt-advanced-voice-band-gpt-live-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
