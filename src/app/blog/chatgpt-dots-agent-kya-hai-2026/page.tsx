import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/chatgpt-dots-agent-kya-hai-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/chatgpt-dots-agent-kya-hai-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";

const TITLE = "ChatGPT Dots Agent Kya Hai — Ab Plus Par Bhi, Sirf Pro Par Nahi";
const DESCRIPTION =
    "Dots OpenAI ka always-on agent hai — app band karne ke baad bhi kaam karta rehta hai. 2 December se Plus par aa gaya. Kya kar sakta hai, kya abhi nahi, aur ye normal ChatGPT se kaise alag hai.";

export const metadata: Metadata = {
    title: "ChatGPT Dots Agent Kya Hai: Ab Plus Plan Par Bhi",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "chatgpt dots agent kya hai",

        // SECONDARY — H2 aur body
        "openai dots", "dots agent chatgpt plus", "what is dots chatgpt",
        "always on ai agent", "chatgpt dots kaise use kare", "openai always on agent",

        // LONG-TAIL — FAQ aur specific sections
        "dots agent india me hai kya", "dots vs chatgpt normal",
        "chatgpt wallet kya hai", "dots slack teams integration",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "ChatGPT Dots agent kya hai 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "ChatGPT Dots Agent Kya Hai",
        description: "App band karne ke baad bhi kaam karta rehta hai. 2 December se Plus par aa gaya.",
        images: [IMAGE],
    },
};

/**
 * Sources: TechCrunch aur Seattle Times/The Star ki 2-4 December 2026 coverage,
 * 4 December 2026 ko check ki gayi.
 * Jaan-boojh kar nahi likha: Dots ka daily task quota (OpenAI ne publish nahi kiya),
 * aur Business/Enterprise ka coverage — uspar reporting aapas me match nahi karti.
 */
const TIMELINE = [
    { when: "September 2026", what: "Dots sirf $100 wale Pro tier par launch hua." },
    { when: "19 November 2026", what: "Plus par chhota trial shuru hua — sabko nahi mila." },
    { when: "2 December 2026", what: "Plus par poora rollout — saare supported regions, EEA, UK aur Switzerland bhi." },
];

const CAN = [
    {
        n: 1,
        title: "App band karne ke baad bhi kaam karta rehta hai",
        body: "Yahi asli farak hai. Normal ChatGPT tab chalta hai jab aap uske saamne baithe hain. Dots apne alag cloud computer par chalta hai, to aap app band kar denge to bhi wo kaam karta rahega. Ye hi 'always-on' ka matlab hai.",
    },
    {
        n: 2,
        title: "Aapki aadat seekhta jaata hai",
        body: "Samay ke saath aapki preferences yaad rakhta hai. Matlab har baar wahi instruction dohraana nahi padta — jo tareeka aapko pasand hai, wo pakadta jaata hai.",
    },
    {
        n: 3,
        title: "Slack aur Teams par bhi milta hai",
        body: "Sirf ChatGPT me nahi. Dots ChatGPT, Slack, Teams aur doosre channels par kaam karta hai. ChatGPT me message ya call kar sakte hain, ya Slack par seedha message bhej sakte hain.",
    },
    {
        n: 4,
        title: "Password manager se login kar sakta hai",
        body: "1Password jaise password manager se passwords use kar ke sites par sign in kar sakta hai. Matlab jo kaam login ke peeche hai, wahan tak pahunch sakta hai.",
    },
    {
        n: 5,
        title: "Kharidari — par sirf US me, aur aapki permission se",
        body: "US me Dots kharidari kar sakta hai ChatGPT Wallet se. Par wo khud faisla nahi karta — purchase aapke review aur approval ke baad hi complete hoti hai. India me ye abhi nahi hai.",
    },
    {
        n: 6,
        title: "Naya mobile app me alag Dots tab",
        body: "ChatGPT ka app redesign hua hai aur usme Dots ka apna tab hai. Agar aapke app me ye tab nahi dikh raha, to pehle app update kijiye.",
    },
];

const CANNOT = [
    "Email receive karna aur meeting ke notes lena — OpenAI ne ye announce kiya hai, par ye abhi live nahi hai. 'Soon' ka matlab aaj nahi.",
    "Daily kitne kaam kar sakta hai — OpenAI ne Plus par ka quota publish hi nahi kiya. To yahan koi number nahi likha.",
    "Business aur Enterprise plans par kya milta hai — iss par alag-alag reports alag-alag baat kehti hain. Jab tak OpenAI khud confirm na kare, is page par wo claim nahi hoga.",
    "Umr 18 se kam ho to nahi milega. Plus aur Pro dono par Dots sirf adults ke liye hai.",
];

const FAQ = [
    {
        q: "ChatGPT Dots kya hai?",
        a: "Dots OpenAI ka always-on agent hai. Normal ChatGPT se farak ye hai ki ye apne alag cloud computer par chalta hai, isliye aap app band kar denge to bhi kaam karta rahega. Samay ke saath aapki pasand bhi seekhta jaata hai, aur ChatGPT ke alawa Slack aur Teams par bhi milta hai.",
    },
    {
        q: "Dots kab Plus par aaya?",
        a: "2 December 2026 ko. Ye pehle September 2026 me sirf $100 wale Pro tier par tha. 19 November ko Plus par ek chhota trial shuru hua, aur 2 December ko poora rollout ho gaya — saare supported regions me, EEA, UK aur Switzerland bhi shaamil.",
    },
    {
        q: "Mere ChatGPT Plus me Dots nahi dikh raha, kya karoon?",
        a: "Rollout staged hai, matlab har account me ek saath nahi aata. Pehle app update kijiye — naya design aa gaya hai aur usme Dots ka alag tab hai. Phir ek-do din intezaar kijiye. Setting me kuch badalne ki zaroorat nahi hai.",
    },
    {
        q: "Dots aur normal ChatGPT me fark kya hai?",
        a: "Ek line me: normal ChatGPT aapke saamne chalta hai, Dots aapke peeche bhi chalta rehta hai. Normal chat me aap sawaal poochte hain aur jawab lete hain — baat wahin khatam. Dots ko kaam de kar aap app band kar sakte hain, wo apne cloud computer par kaam karta rahega.",
    },
    {
        q: "Dots se kharidari karwa sakte hain?",
        a: "US me haan, ChatGPT Wallet ke through. Par purchase apne aap nahi hoti — aap review karte hain aur approve karte hain, uske baad complete hoti hai. India me ye feature abhi nahi hai.",
    },
    {
        q: "Dots roz kitne kaam kar sakta hai?",
        a: "OpenAI ne Plus par ka exact daily quota publish nahi kiya. Isliye is page par koi number nahi hai. Jo log pehle se Pro par use kar rahe hain unka experience bhi plan ke hisaab se alag hoga.",
    },
    {
        q: "Umr ki koi shart hai?",
        a: "Haan. Plus aur Pro dono par Dots sirf 18 saal ya usse upar ke users ke liye hai.",
    },
    {
        q: "Email aur meeting notes wala feature kab aayega?",
        a: "OpenAI ne kaha hai ki Dots aage email receive kar paayega aur meeting me notes le paayega. Par tareekh nahi di. Aaj ye dono live nahi hain — isliye inke bharose par koi plan mat banaiye.",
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
            { "@type": "ListItem", position: 3, name: "ChatGPT Dots Agent", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function ChatGPTDotsAgent() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">ChatGPT Dots Agent</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko verified
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ChatGPT Dots Agent Kya Hai — Aur Ab Ye Plus Par Kyun Matlab Rakhta Hai
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            2 December 2026 ko OpenAI ne <strong className="text-white">Dots</strong> ko ChatGPT Plus
                            par kholl diya. Pehle ye sirf $100 wale Pro plan par tha. Dots ek always-on agent hai —
                            seedhe shabdon me, aap app band kar denge to bhi wo kaam karta rahega, kyunki wo apne alag
                            cloud computer par chalta hai. Ye normal chat se bilkul alag cheez hai, aur isi wajah se
                            log isko samajh nahi paa rahe. Neeche saaf kiya hai: kya kar sakta hai, kya abhi nahi.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">Always-on</strong> — app band hone ke baad bhi kaam karta rehta hai.</li>
                            <li><strong className="text-white">2 December 2026</strong> se Plus par. Pehle sirf Pro par tha.</li>
                            <li>Rollout <strong className="text-white">staged</strong> hai aur <strong className="text-white">18+</strong> ke liye hai — nahi dikha to app update kijiye.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Kab kya hua</h2>
                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-white/5 text-gray-200">
                                    <tr><th className="p-4 font-semibold">Kab</th><th className="p-4">Kya hua</th></tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    {TIMELINE.map((t) => (
                                        <tr key={t.when} className="border-t border-white/5">
                                            <td className="p-4 font-semibold text-white whitespace-nowrap">{t.when}</td>
                                            <td className="p-4">{t.what}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Dots kya kar sakta hai</h2>
                        <div className="space-y-5">
                            {CAN.map((c) => (
                                <div key={c.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">
                                        <span className="text-primary-400 mr-2">{c.n}.</span>{c.title}
                                    </h3>
                                    <p className="text-gray-300 leading-8">{c.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Ye cheezein abhi nahi hain</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            {CANNOT.map((c) => <li key={c}>{c}</li>)}
                        </ul>
                    </section>

                    <section className="mb-12 rounded-2xl border border-red-400/30 bg-red-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ek baat dhyaan se</h2>
                        <p className="text-gray-300 leading-8">
                            Dots password manager se aapke accounts me login kar sakta hai. Ye bahut kaam ka hai, par
                            iska matlab ye bhi hai ki ek agent ke paas aapke live accounts ka access aa jaata hai.
                            Shuruaat me isko bank, government portal ya kisi aise account par mat lagaiye jahan galti
                            mehengi padti hai. Pehle kam risk wale kaam par chalaiye, uske tareeke par bharosa ban
                            jaaye, phir aage badhaiye. Kharidari wala part is wajah se hi approval ke peeche rakha gaya hai.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            Dots ke Plus rollout ki coverage 2 se 4 December 2026 ke beech aayi, aur yahan ki details
                            usi se 4 December 2026 ko check ki gayi hain. Do cheezein jaan-boojh kar chhodi gayi hain:
                            Plus par Dots ka daily quota, jo OpenAI ne publish nahi kiya, aur Business/Enterprise plans
                            par ka coverage, jiske baare me alag-alag reports alag baat kehti hain. Jab OpenAI khud
                            confirm karega, ye page update hoga.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/what-are-ai-agents-2026-guide" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">AI agents kya hote hain</Link>
                                {" "}— basics, agar ye pehla agent hai jo aap try kar rahe hain.
                            </li>
                            <li>
                                <Link href="/blog/how-to-build-ai-agent-no-code-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Apna AI agent bina code banaiye</Link>
                                {" "}— jab ready-made agent kaafi na ho.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-advanced-voice-band-gpt-live-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT voice 11 December ko band</Link>
                                {" "}— iss mahine ka doosra bada badlaav.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — ChatGPT Dots</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="chatgpt-dots-agent-kya-hai-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
