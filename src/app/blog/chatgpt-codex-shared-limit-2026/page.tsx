import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/chatgpt-codex-shared-limit-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/chatgpt-codex-shared-limit-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";

const TITLE = "ChatGPT Aur Codex Ka Limit Ek Ho Raha — December Se, Plus Pro Business";
const DESCRIPTION =
    "December se Plus, Pro aur Business ka usage ChatGPT aur Codex me ek hi allowance se katega. Tokens me ginti hogi, message me nahi. Kya count hoga, kya nahi, aur usage kahan check karein.";

export const metadata: Metadata = {
    title: "ChatGPT Aur Codex Ka Limit Ek Ho Raha: December Se",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "chatgpt codex shared limit",

        // SECONDARY — H2 aur body
        "chatgpt usage limit 2026", "chatgpt limit reached", "codex usage limit",
        "chatgpt plus limit kitni hai", "chatgpt token limit", "chatgpt usage settings",

        // LONG-TAIL — FAQ aur specific sections
        "chatgpt limit khatam ho gayi kya kare", "instant chat limit count hota hai kya",
        "chatgpt per card device limit", "chatgpt pro five hour window",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "ChatGPT aur Codex ka shared usage limit December 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "ChatGPT Aur Codex Ka Limit Ek Ho Raha",
        description: "December se ek hi allowance dono me. Tokens me ginti, message me nahi.",
        images: [IMAGE],
    },
};

/**
 * Sources: OpenAI ka help article (public coverage ke mutabik 31 October 2026 ko update
 * hua) aur uski December 2026 coverage, 4 December 2026 ko check ki gayi.
 * Jaan-boojh kar nahi likha: exact start date (OpenAI ne di hi nahi), aur Pro ka
 * five-hour window — uspar reporting aapas me match nahi karti.
 */
const FACTS = [
    {
        q: "Badal kya raha hai",
        a: "Plus, Pro aur Business subscribers ka usage ab ek hi allowance se katega — ChatGPT ho ya Codex. Pehle dono ka hisaab alag tha.",
        tone: "amber" as const,
    },
    {
        q: "Ginti kis cheez ki hogi",
        a: "Tokens ki, message count ki nahi. Matlab chhote sawaal se kam katega, lambe code aur bade context se zyada. Message gin kar andaza lagana ab kaam nahi karega.",
        tone: "amber" as const,
    },
    {
        q: "Kya count nahi hoga",
        a: "Instant chats shared limit me nahi gine jaayenge. Chhote, jaldi wale kaam ke liye ye raasta khula rahega.",
        tone: "green" as const,
    },
    {
        q: "Usage kahan dikhega",
        a: "Settings me Usage section me. Wahan dono ka milaa hua bacha hua usage aur reset ka time dikhega.",
        tone: "green" as const,
    },
    {
        q: "Ek alag badlaav bhi aaya hai",
        a: "Ek card aur ek device par kitne paid accounts chal sakte hain, uspar cap lag gaya hai. Ye Go, Plus, Pro 100, Pro 200 aur Pro 500 — sab par lagta hai.",
        tone: "red" as const,
    },
    {
        q: "Five-hour window ka kya",
        a: "Yahan reporting saaf nahi hai. Ek source kehta hai ye Plus aur Business par lagta hai aur Pro par nahi. Doosra kehta hai Pro par Work aur Codex me abhi five-hour limit nahi hai, par included allowance hai. Jab tak OpenAI khud saaf na kare, is page par iska ek jawab nahi diya jaayega.",
        tone: "red" as const,
    },
];

const TONE = {
    red: "border-red-400/30 bg-red-400/5",
    green: "border-green-400/30 bg-green-400/5",
    amber: "border-amber-400/30 bg-amber-400/5",
};

const TODO = [
    {
        n: 1,
        title: "Settings me Usage ek baar khol kar dekh lijiye",
        body: "Yahi ek jagah hai jahan aapka asli number dikhta hai — baaki sab andaza hai. Dono ka milaa hua bacha hua usage aur reset time wahan milega. Mahine me ek baar dekh lena kaafi hai.",
    },
    {
        n: 2,
        title: "Chhote kaam Instant chat par daal dijiye",
        body: "Instant chats shared limit me count nahi hote. To 'ye line theek karo' jaisa chhota kaam wahan kijiye, aur bhaari kaam ke liye apna allowance bachaiye. Ye sabse aasan bachat hai.",
    },
    {
        n: 3,
        title: "Codex ko lamba context dena band kijiye",
        body: "Ginti tokens par hai. Poori repo chipka dene aur sirf zaroori file dene me farak ab paisa banta hai. Jo file sawaal se judi nahi hai, usko prompt me daalna seedha allowance jalana hai.",
    },
    {
        n: 4,
        title: "Team me ek card par kai accounts chalate hain to check kijiye",
        body: "Per card aur per device cap naya hai, aur Go se Pro 500 tak sab par lagta hai. Agar aapke paas ek hi card par kai subscriptions hain, to is badlaav ko ignore mat kijiye — ye limit wali baat se alag hai.",
    },
];

const FAQ = [
    {
        q: "ChatGPT aur Codex ka limit ek kab se hoga?",
        a: "December 2026 se. OpenAI ne exact tareekh public nahi ki — sirf mahina bataya hai. Isliye is page par koi date nahi likhi gayi. Pakka pata karne ka ek hi tareeka hai: Settings me Usage kholiye, wahan aapka asli number dikhta hai.",
    },
    {
        q: "Iska matlab meri limit aadhi ho gayi?",
        a: "Zaroori nahi. Allowance ek ho gaya hai, iska matlab ye nahi ki kam ho gaya. Farak unhe padega jo dono cheezein bhaari use karte hain — ChatGPT me bhi kaam aur Codex me bhi coding. Agar aap sirf ek use karte hain, to aapke liye kuch khaas nahi badla.",
    },
    {
        q: "Ginti message me hogi ya tokens me?",
        a: "Tokens me. Ye farak samajhna zaroori hai — 10 chhote sawaal se kam katega aur 1 bade code file ke sawaal se zyada. Pehle jo log message gin kar apna usage andaza lagate the, unka tareeka ab kaam nahi karega.",
    },
    {
        q: "Instant chat bhi count hogi?",
        a: "Nahi. Instant chats shared limit me nahi gine jaate. Chhote kaam ke liye ye raasta khula hai, aur ye asli bachat ka tareeka hai.",
        },
    {
        q: "Apna bacha hua usage kahan dekhoon?",
        a: "Settings me Usage section kholiye. Wahan ChatGPT aur Codex ka milaa hua bacha hua usage aur reset ka time dono dikhega.",
    },
    {
        q: "Konse plans par ye lag raha hai?",
        a: "Shared allowance Plus, Pro aur Business par. Jo alag badlaav hai — ek card aur ek device par paid accounts ka cap — wo Go, Plus, Pro 100, Pro 200 aur Pro 500 par lagta hai.",
    },
    {
        q: "Five-hour window Pro par lagta hai ya nahi?",
        a: "Is par reports aapas me match nahi karti. Ek kehti hai ye Plus aur Business par hai, Pro par nahi. Doosri kehti hai Pro par Work aur Codex me five-hour limit nahi hai, par included allowance hai. Jab tak OpenAI khud saaf na kare, yahan ek jawab nahi diya jaayega — galat jawab se accha hai koi jawab na ho.",
    },
    {
        q: "Limit khatam ho gayi to kya karoon?",
        a: "Teen cheezein. Ek, Settings me Usage me reset ka time dekh lijiye — intezaar kitna hai. Do, chhota kaam Instant chat par kijiye, wo count nahi hota. Teen, Codex me prompt chhota kijiye — sirf wahi file dijiye jo sawaal se judi hai.",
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
        dateModified: PUBLISHED,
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
            { "@type": "ListItem", position: 3, name: "ChatGPT Codex Shared Limit", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function ChatGPTCodexSharedLimit() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">ChatGPT Codex Shared Limit</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko verified
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ChatGPT Aur Codex Ka Limit Ek Ho Raha Hai — December Se
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            Ab tak ChatGPT ka usage aur Codex ka usage alag-alag gine jaate the. December se nahi.
                            <strong className="text-white"> Plus, Pro aur Business</strong> wale ek hi allowance se
                            kharch karenge, dono jagah. Aur ginti <strong className="text-white">tokens</strong> me
                            hogi, message count me nahi — matlab purana andaza lagane ka tareeka kaam nahi karega.
                            Bahut logon ko ye tab pata chalega jab beech kaam me limit khatam ho jaayegi. Neeche saaf
                            hai ki kya count hoga, kya nahi, aur apna asli number kahan dikhta hai.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>Ek allowance, dono jagah — <strong className="text-white">tokens</strong> me ginti, message me nahi.</li>
                            <li><strong className="text-white">Instant chats count nahi hote</strong> — chhota kaam wahan daal dijiye.</li>
                            <li>Asli number sirf ek jagah: <strong className="text-white">Settings → Usage</strong>.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Poora badlaav, chhe point me</h2>
                        <div className="space-y-4">
                            {FACTS.map((f) => (
                                <div key={f.q} className={`rounded-2xl border p-5 ${TONE[f.tone]}`}>
                                    <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
                                    <p className="text-gray-300 leading-7 text-sm">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Chaar cheezein jo aaj kar sakte hain</h2>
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
                        <h2 className="text-2xl font-bold text-white mb-3">Ye panic wali baat nahi hai</h2>
                        <p className="text-gray-300 leading-8">
                            Allowance ek ho gaya, iska matlab ye nahi ki wo aadha ho gaya. Farak sirf un logon ko
                            padega jo dono cheezein bhaari use karte hain — din me ChatGPT par kaam aur Codex par
                            coding, dono. Agar aap sirf ek use karte hain, to aapke liye asal me kuch nahi badla, bas
                            hisaab ka tareeka badla. Pehle number dekhiye, phir pareshaan hoiye — usi kram me.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            Ye badlaav OpenAI ke apne help article me likha hai, jo public coverage ke mutabik
                            31 October 2026 ko update hua tha. Yahan ki details uski coverage se 4 December 2026 ko
                            check ki gayi hain. Do cheezein jaan-boojh kar nahi likhi gayi: exact start date, kyunki
                            OpenAI ne sirf mahina bataya hai, aur Pro ka five-hour window, jis par reports aapas me
                            match nahi karti. Jo saaf nahi hai use saaf bata diya hai — andaza likhna aapke kaam ka
                            nahi hai.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/chatgpt-hidden-features-hacks" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT ke chhupe features</Link>
                                {" "}— kam usage me zyada kaam nikalne ka tareeka.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-vs-gemini-vs-claude-best-ai-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT vs Gemini vs Claude</Link>
                                {" "}— agar limit baar-baar khatam hoti hai to backup kya ho.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-dots-agent-kya-hai-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Dots agent kya hai</Link>
                                {" "}— Plus par aaya naya feature.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — shared usage limit</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="chatgpt-codex-shared-limit-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
