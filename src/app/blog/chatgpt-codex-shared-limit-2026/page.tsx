import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/chatgpt-codex-shared-limit-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/chatgpt-codex-shared-limit-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
// Separate from PUBLISHED on purpose: 23 December par "December se hoga" ko
// "December me rollout ho raha hai" me badla gaya. Publish date kabhi mat badaliye.
const MODIFIED = "2026-12-23T00:00:00.000Z";
const VERIFIED = "23 December 2026";

const TITLE = "ChatGPT Codex Shared Limit Shuru — Ek Allowance, Instant Chat Count Nahi";
const DESCRIPTION =
    "Plus, Pro aur Business me ChatGPT aur Codex ka shared limit December 2026 me rollout ho raha hai. Tokens me ginti, Instant chat count nahi. Usage kahan dekhein.";

export const metadata: Metadata = {
    title: "ChatGPT Codex Shared Limit Shuru: Instant Chat Count Nahi",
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
        "chatgpt codex shared limit kab se", "codex limit chatgpt me count hota hai kya",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: MODIFIED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "ChatGPT aur Codex ka shared usage limit December 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "ChatGPT Codex Shared Limit Shuru",
        description: "December 2026 me rollout: ek hi allowance dono me, tokens me ginti. Instant chats count nahi hote.",
        images: [IMAGE],
    },
};

/**
 * Sources: OpenAI ka help article (public coverage ke mutabik 31 October 2026 ko update
 * hua) aur uski December 2026 coverage, 23 December 2026 ko dobara check ki gayi.
 * Jaan-boojh kar nahi likha: har plan ki exact rollout date (official source me nahi —
 * ek blog ki "14 Dec, Pro pehle" wali baat unconfirmed hai), allowance ka size (OpenAI ne
 * publish nahi kiya; third-party estimates official nahi), aur Pro ka five-hour window —
 * uspar reporting aapas me match nahi karti.
 */
const FACTS = [
    {
        q: "Kya badla hai",
        a: "Plus, Pro aur Business subscribers ke liye ChatGPT (Work) aur Codex ka usage ek hi allowance se katta hai. Ye badlaav December 2026 me rollout ho raha hai, isliye ho sakta hai aapke account par abhi na dikhe. Pehle dono ka hisaab alag tha.",
        tone: "amber" as const,
    },
    {
        q: "Ginti kis cheez ki hoti hai",
        a: "Tokens ki, message count ki nahi. Matlab chhote sawaal se kam katta hai, lambe code, advanced models aur agent tasks se zyada. Message gin kar andaza lagana ab kaam nahi karta.",
        tone: "amber" as const,
    },
    {
        q: "Kya count nahi hota",
        a: "Regular Instant chats shared limit me nahi gine jaate. Chhote, jaldi wale kaam ke liye ye raasta khula hai.",
        tone: "green" as const,
    },
    {
        q: "Usage kahan dikhta hai",
        a: "Settings me Usage section me. Wahan dono ka milaa hua bacha hua usage aur reset ka time dikhta hai.",
        tone: "green" as const,
    },
    {
        q: "Allowance kitna hai",
        a: "OpenAI ne har plan ka allowance size publish nahi kiya hai. Internet par kuch third-party andaze ghoom rahe hain, par wo official nahi hain — isliye is page par koi number nahi diya gaya. Apna asli number Settings → Usage me hi dikhega.",
        tone: "red" as const,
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
        q: "ChatGPT aur Codex ka shared limit kab se laga?",
        a: "Ye December 2026 ka badlaav hai aur abhi rollout ho raha hai. Har plan ki exact tareekh kisi official source ne confirm nahi ki — kuch blogs ne dates likhi hain, par wo OpenAI ki taraf se nahi hain. Isliye ye maan kar mat chaliye ki har account par ek saath lag gaya. Apne account ka haal dekhne ke liye Settings me Usage kholiye.",
    },
    {
        q: "Iska matlab meri limit aadhi ho gayi?",
        a: "Zaroori nahi. Allowance ek hua hai, iska matlab ye nahi ki kam ho gaya. Farak unhe padta hai jo dono cheezein bhaari use karte hain — ChatGPT me bhi kaam aur Codex me bhi coding. Agar aap sirf ek use karte hain, to aapke liye kuch khaas nahi badla.",
    },
    {
        q: "Har plan me allowance kitna hai?",
        a: "OpenAI ne ye number publish nahi kiya. Third-party andaze maujood hain, par official nahi — isliye yahan koi number nahi likha gaya. Aapka asli bacha hua usage Settings → Usage me dikhta hai.",
    },
    {
        q: "Ginti message me hoti hai ya tokens me?",
        a: "Tokens me. Ye farak samajhna zaroori hai — 10 chhote sawaal se kam katta hai aur 1 bade code file ke sawaal se zyada. Advanced models aur agent tasks bhi zyada usage lete hain. Pehle jo log message gin kar apna usage andaza lagate the, unka tareeka ab kaam nahi karta.",
    },
    {
        q: "Instant chat bhi count hoti hai?",
        a: "Nahi. Regular Instant chats shared limit me nahi gine jaate. Chhote kaam ke liye ye raasta khula hai, aur ye asli bachat ka tareeka hai.",
    },
    {
        q: "Apna bacha hua usage kahan dekhoon?",
        a: "Settings me Usage section kholiye. Wahan ChatGPT aur Codex ka milaa hua bacha hua usage aur reset ka time dono dikhega.",
    },
    {
        q: "Konse plans par ye lagta hai?",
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
                            AI Tools · {VERIFIED} ko updated
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ChatGPT Aur Codex Ka Shared Limit Shuru — Ab Ek Hi Allowance
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            Ab tak ChatGPT ka usage aur Codex ka usage alag-alag gine jaate the. December 2026 me ye
                            badal raha hai: <strong className="text-white">Plus, Pro aur Business</strong> ke liye ek hi
                            allowance dono jagah kharch hota hai, aur ye badlaav abhi rollout ho raha hai — har account
                            par ek saath nahi. Ginti <strong className="text-white">tokens</strong> me hoti hai, message
                            count me nahi — matlab purana andaza lagane ka tareeka kaam nahi karta. Bahut logon ko ye tab
                            pata chalta hai jab beech kaam me limit khatam ho jaati hai. Neeche saaf hai ki kya count
                            hota hai, kya nahi, aur apna asli number kahan dikhta hai.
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
                        <h2 className="text-3xl font-bold text-white mb-6">Poora badlaav, saat point me</h2>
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
                            Allowance ek hua, iska matlab ye nahi ki wo aadha ho gaya. Farak sirf un logon ko
                            padta hai jo dono cheezein bhaari use karte hain — din me ChatGPT par kaam aur Codex par
                            coding, dono. Agar aap sirf ek use karte hain, to aapke liye asal me kuch nahi badla, bas
                            hisaab ka tareeka badla. Pehle number dekhiye, phir pareshaan hoiye — usi kram me.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            Ye badlaav OpenAI ke apne help article me likha hai, jo public coverage ke mutabik
                            31 October 2026 ko update hua tha. Yahan ki details uski coverage se 23 December 2026 ko
                            dobara check ki gayi hain. Teen cheezein jaan-boojh kar nahi likhi gayi: har plan ki exact
                            rollout date, kyunki kisi official source ne confirm nahi ki; har plan ka allowance size,
                            kyunki OpenAI ne publish nahi kiya; aur Pro ka five-hour window, jis par reports aapas me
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
