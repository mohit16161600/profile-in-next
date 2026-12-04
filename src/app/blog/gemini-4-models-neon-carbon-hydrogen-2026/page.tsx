import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/gemini-4-models-neon-carbon-hydrogen-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/gemini-4-models-neon-carbon-hydrogen-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";

const TITLE = "Gemini 4 Neon, Carbon, Hydrogen, Argon — Chaar Naam, Kaunsa Kiske Liye";
const DESCRIPTION =
    "Google ne Gemini 4 ke chaar model nikaal diye aur naam se kuch samajh nahi aata. Har ek ka asli kaam, kiske liye hai, kahan milta hai, aur kaunsa aapko lena hi nahi chahiye.";

export const metadata: Metadata = {
    title: "Gemini 4 Neon vs Carbon vs Hydrogen: Kaunsa Kiske Liye",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "gemini 4 neon vs carbon",

        // SECONDARY — H2 aur body
        "gemini 4 models", "gemini 4 neon kya hai", "gemini 4 carbon", "gemini 4 hydrogen",
        "gemini 4 argon", "gemini 4 kaunsa best hai",

        // LONG-TAIL — FAQ aur specific sections
        "gemini 4 neon context window", "gemini 4 carbon swarm antigravity",
        "google ai pro me kaunsa model", "gemini 4 argon kab aayega",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "Gemini 4 Neon Carbon Hydrogen Argon comparison 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Gemini 4 Ke Chaar Model — Kaunsa Kiske Liye",
        description: "Neon, Carbon, Hydrogen, Argon. Naam se kuch samajh nahi aata — andar saaf kiya hai.",
        images: [IMAGE],
    },
};

/**
 * Sources: Google ka apna blog — November 2026 AI announcements roundup (3 December 2026
 * ko publish) aur Gemini 4 Argon ka announcement page. 4 December 2026 ko padhe gaye.
 *
 * Jaan-boojh kar nahi likha: kisi bhi model ka benchmark score, aur Argon ka public
 * release date — Google ne kaha hai ki wider release safety testing ke liye roki gayi
 * hai, tareekh nahi di. Gemini 3.5 Pro bhi yahan nahi hai: I/O 2026 me announce hua tha
 * par iske ship hone ki confirmation nahi mili.
 */
const MODELS = [
    {
        name: "Gemini 4 Hydrogen",
        tag: "Sabse zyada log isi se milenge",
        forWho: "Sab — kyunki ye Google Search me chala gaya hai",
        what: "Google ise Search ka apna sabse bada model upgrade kehta hai, aur ye globally available hai. Aapke typo samajhta hai, query fan out behtar karta hai, aur jawab me chart, table aur zyada direct links deta hai. Yahi model Tasks in Gemini ke peeche bhi hai.",
        where: "Google Search me, globally. Tasks in Gemini me bhi.",
        tone: "green" as const,
    },
    {
        name: "Gemini 4 Neon",
        tag: "Roz ke bhaari kaam ke liye",
        forWho: "Developers, researchers, jo bade files par kaam karte hain",
        what: "Google ke mutabik ye frontier-level intelligence ke saath tez end-to-end task completion deta hai — coding, deep research aur scientific kaam ke liye. Context window 1 million token ka hai, aur ye spreadsheet, PDF aur high-resolution image jaise bhaari files sambhalta hai.",
        where: "Gemini API (Google AI Studio), Gemini for Google Workspace, Gemini app aur Google Antigravity — Google AI Pro aur Ultra subscribers ke liye.",
        tone: "amber" as const,
    },
    {
        name: "Gemini 4 Carbon",
        tag: "Sabse taakatwar",
        forWho: "Lambe, mushkil projects — developers, enterprises, scientists, consumers",
        what: "Google ise apna sabse powerful model kehta hai, jo lambe-horizon projects aur deep research me kaam aata hai. Iske saath Google Antigravity me ek naya /swarm preview bhi aaya hai, jisse ek hi prompt se agents ki poori team coordinate ki jaa sakti hai.",
        where: "Google AI Studio aur Android Studio me developers ke liye; consumers ko bhi available.",
        tone: "amber" as const,
    },
    {
        name: "Gemini 4 Argon",
        tag: "Aapko abhi nahi milega",
        forWho: "Trusted cyber defenders — aam user nahi",
        what: "30 September 2026 ko announce hua frontier model. Google ne ise pehle sirf trusted cyber defenders ko diya, aur public release safety testing ke liye roki hui hai. Matlab ye list me hai, par aapke liye nahi hai — abhi.",
        where: "Public release nahi hua. Google ne koi tareekh nahi di.",
        tone: "red" as const,
    },
];

const TONE = {
    red: "border-red-400/30 bg-red-400/5",
    green: "border-green-400/30 bg-green-400/5",
    amber: "border-amber-400/30 bg-amber-400/5",
};

const PICK = [
    { you: "Aap sirf Google par search karte hain", take: "Hydrogen", why: "Aap already use kar rahe hain. Kuch karna nahi hai." },
    { you: "Aap Gemini app free me use karte hain", take: "Hydrogen", why: "Tasks in Gemini isi par chalta hai, aur India me free hai." },
    { you: "Aap code likhte hain, bade files dete hain", take: "Neon", why: "1 million token context aur tez task completion. Google AI Pro ya Ultra chahiye." },
    { you: "Aapka kaam hafton chalne wala research hai", take: "Carbon", why: "Google ise sabse powerful kehta hai, lambe-horizon kaam ke liye." },
    { you: "Aap agents ki team chalana chahte hain", take: "Carbon", why: "Google Antigravity me /swarm preview isi ke saath aaya hai." },
    { you: "Aapne Argon ke baare me suna hai", take: "Koi nahi", why: "Public release nahi hua. Jo blogs iska access bech rahe hain, un se door rahiye." },
];

const FAQ = [
    {
        q: "Gemini 4 me kitne model hain?",
        a: "Google ke November 2026 roundup me chaar naam aate hain: Hydrogen, Neon, Carbon aur Argon. Chaar alag-alag kaam ke liye hain, aur naam se wo kaam bilkul samajh nahi aata — yahi poori confusion ki jadd hai.",
    },
    {
        q: "Gemini 4 Neon aur Carbon me kya fark hai?",
        a: "Google Neon ko frontier-level intelligence ke saath tez end-to-end task completion wala model batata hai — coding, deep research, scientific kaam. Carbon ko wo apna sabse powerful model kehta hai, jo sabse mushkil lambe-horizon projects ke liye hai. Seedhe shabdon me: Neon tez hai, Carbon bhaari hai.",
    },
    {
        q: "Neon ka context window kitna hai?",
        a: "1 million token. Isi wajah se ye spreadsheet, PDF aur high-resolution image jaise bhaari files ek saath sambhal leta hai.",
    },
    {
        q: "Mujhe kaunsa model lena chahiye?",
        a: "Agar aap sirf Google par search karte hain to aapko kuch lena hi nahi hai — Hydrogen already Search me chal raha hai, globally. Code likhte hain aur bade files dete hain to Neon, jiske liye Google AI Pro ya Ultra chahiye. Hafton chalne wale research par ho to Carbon.",
    },
    {
        q: "Gemini 4 Argon kahan milega?",
        a: "Abhi kahin nahi. Google ne ise 30 September 2026 ko announce kiya aur pehle sirf trusted cyber defenders ko diya. Wider public release safety testing ke liye roki hui hai, aur Google ne koi tareekh nahi di. Agar koi site Argon access ka dawa kar rahi hai, wo sach nahi hai.",
    },
    {
        q: "Gemini 3.5 Pro ka kya hua?",
        a: "I/O 2026 me Google ne kaha tha ki wo isko internally use kar raha hai aur agle mahine roll out karega. Iske ship hone ki koi confirmation nahi mili. Isliye is page par wo model nahi hai — jo cheez confirm na ho, usko list me rakhna theek nahi.",
    },
    {
        q: "In models ka benchmark score kya hai?",
        a: "Is page par koi benchmark number nahi hai, jaan-boojh kar. Benchmark har kuch hafte badalte hain aur vendor ke apne test hote hain. Jo kaam aap roz karte hain, usi ke 3-4 prompt do model par chala kar khud dekh lena zyada bharosemand hai.",
    },
    {
        q: "/swarm kya hai?",
        a: "Google Antigravity me aaya ek naya preview feature, jo Gemini 4 Carbon ke saath aaya. Isse ek hi prompt se collaborative agents ki ek team coordinate ki jaa sakti hai. Preview hai, matlab ye badal sakta hai.",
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
            { "@type": "ListItem", position: 3, name: "Gemini 4 Models", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function Gemini4Models() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">Gemini 4 Models</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko verified
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            Gemini 4 Ke Chaar Model — Naam Se Kuch Samajh Nahi Aata, To Saaf Kar Dein
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            Neon. Carbon. Hydrogen. Argon. Google ne Gemini 4 ke chaar model nikaal diye aur naam
                            periodic table se liye — jisse ye bilkul pata nahi chalta ki kaunsa kis kaam ka hai.
                            Sach ye hai ki inme se <strong className="text-white">ek aap already use kar rahe
                            hain</strong> aur jaante bhi nahi, aur <strong className="text-white">ek aapko mil hi
                            nahi sakta</strong>. Neeche chaaron ka asli kaam, kahan milta hai, aur ek chhoti table
                            jisse aap 30 second me apna model chun lenge.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">Hydrogen</strong> — Google Search me chala gaya hai, globally. Aap isko already use kar rahe hain.</li>
                            <li><strong className="text-white">Neon</strong> aur <strong className="text-white">Carbon</strong> — paid. Google AI Pro ya Ultra wale raaste se aate hain.</li>
                            <li><strong className="text-white">Argon</strong> — public release nahi hua. Jo iska access bech raha hai, wo jhooth bol raha hai.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Chaaron model, ek-ek kar ke</h2>
                        <div className="space-y-5">
                            {MODELS.map((m) => (
                                <div key={m.name} className={`rounded-2xl border p-6 ${TONE[m.tone]}`}>
                                    <div className="flex flex-wrap items-center gap-3 mb-3">
                                        <h3 className="text-xl font-bold text-white">{m.name}</h3>
                                        <span className="text-xs font-bold uppercase tracking-wide text-gray-300">{m.tag}</span>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-4"><strong className="text-gray-200">Kiske liye:</strong> {m.forWho}</p>
                                    <p className="text-gray-300 leading-8 mb-4">{m.what}</p>
                                    <p className="text-sm text-gray-400"><strong className="text-gray-200">Kahan milta hai:</strong> {m.where}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">30 second me apna model chuniye</h2>
                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-white/5 text-gray-200">
                                    <tr><th className="p-4 font-semibold">Agar aap</th><th className="p-4">Model</th><th className="p-4">Kyun</th></tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    {PICK.map((p) => (
                                        <tr key={p.you} className="border-t border-white/5">
                                            <td className="p-4">{p.you}</td>
                                            <td className="p-4 font-semibold text-white whitespace-nowrap">{p.take}</td>
                                            <td className="p-4">{p.why}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Is page par benchmark score kyun nahi hai</h2>
                        <p className="text-gray-300 leading-8">
                            Kyunki wo aapke kaam ka nahi hai. Benchmark har kuch hafte badalte hain, vendor apne test
                            par apna number dikhata hai, aur do model me 2% ka farak aapke roz ke kaam me dikhta hi
                            nahi. Jo kaam aap sach me karte hain, usi ke teen-chaar prompt do model par chala kar
                            khud dekh lijiye. Us ek test ka jawab kisi leaderboard se zyada kaam ka hai.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            Ye page Google ke apne blog se banaya gaya hai — November 2026 ka AI announcements
                            roundup (3 December 2026 ko publish) aur Gemini 4 Argon ka announcement page, dono
                            4 December 2026 ko padhe gaye. Teen cheezein jaan-boojh kar nahi likhi gayi: koi benchmark
                            score, Argon ka public release date (Google ne di hi nahi), aur Gemini 3.5 Pro — jo I/O
                            2026 me announce hua tha par jiske ship hone ki confirmation nahi mili.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/gemini-tasks-india-free-kaise-use-kare" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Gemini Tasks India me free</Link>
                                {" "}— Hydrogen par chalta hai, aur paisa nahi lagta.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-vs-gemini-vs-claude-best-ai-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT vs Gemini vs Claude</Link>
                                {" "}— Gemini ke bahar nikal kar compare.
                            </li>
                            <li>
                                <Link href="/blog/gemini-3-1-chhupe-features-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Gemini ke chhupe features</Link>
                                {" "}— Canvas, Gems aur baaki jo log kholte hi nahi.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — Gemini 4 models</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="gemini-4-models-neon-carbon-hydrogen-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
