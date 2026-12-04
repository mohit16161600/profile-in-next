import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/gemini-tasks-india-free-kaise-use-kare";
const IMAGE = "https://mohitkoli.in/assets/blog/gemini-tasks-india-free-kaise-use-kare.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";

const TITLE = "Gemini Tasks India Me Free Ho Gaya — Roz Ke Kaam Ab Gemini Ko De Dijiye";
const DESCRIPTION =
    "Google ne 17 November 2026 ko Tasks in Gemini India me bina kisi shulk ke khol diya. Ye kya hai, India me kya milta hai, aur US me jo do cheezein extra hain wo yahan kyun nahi.";

export const metadata: Metadata = {
    title: "Gemini Tasks India Me Free: Kaise Use Kare",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "gemini tasks india",

        // SECONDARY — H2 aur body
        "tasks in gemini free", "gemini tasks kya hai", "gemini tasks kaise use kare",
        "gemini free features india", "gemini 4 hydrogen", "google gemini tasks",

        // LONG-TAIL — FAQ aur specific sections
        "gemini tasks india me free hai kya", "gemini call payment india",
        "gemini 66 regional voices", "gemini tasks nahi dikh raha",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "Gemini Tasks India me free 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Gemini Tasks India Me Free Ho Gaya",
        description: "17 November se India me bina shulk. Par US wale do feature yahan nahi hain — wajah andar.",
        images: [IMAGE],
    },
};

/**
 * Sources: Google ka apna blog (November 2026 AI roundup, 3 December 2026 ko publish)
 * aur Gemini Apps ke official release notes, entry 2026.11.17. Dono 4 December 2026 ko
 * padhe gaye — ye aggregator coverage nahi, Google ka khud ka page hai.
 *
 * Jaan-boojh kar nahi likha: Tasks se exactly kaun-kaun se kaam ho sakte hain ki poori
 * list — Google ne "everyday chores" kaha hai, ginti nahi di. Neeche jo ideas hain wo
 * try karne ke liye hain, documented feature list nahi.
 */
const WHERE = [
    { country: "India", status: "Free", note: "Bina kisi shulk ke. Call aur payment wale feature yahan nahi." },
    { country: "United States", status: "Free + 2 extra", note: "Gemini aapki taraf se call aur payment kar sakta hai, aur Google Wallet jod kar kharch ka hisaab de sakta hai." },
    { country: "Canada", status: "Free", note: "US wale do extra feature nahi." },
    { country: "Australia", status: "Free", note: "US wale do extra feature nahi." },
    { country: "Japan", status: "Free", note: "US wale do extra feature nahi." },
    { country: "Korea", status: "Free", note: "US wale do extra feature nahi." },
];

const IDEAS = [
    {
        n: 1,
        title: "Jo kaam aap har hafte dohrate hain",
        body: "Tasks ka matlab hai roz ka kaam Gemini ko handover karna. To shuruaat wahan se kijiye jahan aap khud ek hi cheez baar-baar karte hain — har hafte ki report, har mahine ki list, wahi reminder. Ek baar set kijiye, phir dekhiye.",
    },
    {
        n: 2,
        title: "Ek kaam se shuru kijiye, paanch se nahi",
        body: "Naya feature aane par log das cheezein ek saath try karte hain, aur kuch bhi chipakta nahi. Ek kaam chuniye jo aapko sach me irritate karta hai. Wo ek hafte chal gaya, to aage badhaiye.",
    },
    {
        n: 3,
        title: "Jiska result aap check kar sakte hain",
        body: "Shuruaat me aisa kaam dijiye jiska output aap khud dekh kar bata sakein ki theek hai ya nahi. Jo kaam aap verify nahi kar sakte, usko kisi bhi agent ko dene ka matlab nahi hai — chahe wo Gemini ho ya koi aur.",
    },
    {
        n: 4,
        title: "66 nayi regional voices bhi aa gayi hain",
        body: "Isi update ke saath Gemini app me 66 nayi regional voices aa rahi hain, Android aur iOS dono par. Agar aapko ab tak Gemini ki awaaz parayi lagti thi, to Settings me ek baar nayi voices dekh lijiye.",
    },
];

const FAQ = [
    {
        q: "Gemini Tasks India me free hai?",
        a: "Haan. Google ne 17 November 2026 ke release note me likha hai ki Tasks in Gemini bina kisi shulk ke roll out ho raha hai — US, India, Canada, Australia, Japan aur Korea me. India iss list me shaamil hai.",
    },
    {
        q: "Tasks in Gemini kya hai?",
        a: "Google iske baare me seedhe shabd use karta hai: roz ke chhote-mote kaam Gemini ko de dijiye. Matlab aap ek kaam set karte hain aur Gemini usko aage sambhalta hai. Ye Gemini 4 Hydrogen model par chalta hai.",
    },
    {
        q: "US me kya extra milta hai jo India me nahi?",
        a: "Do cheezein. Ek, Gemini aapki taraf se call kar sakta hai aur payment kar sakta hai. Do, Google Wallet ko Gemini se jod kar aap kharch aur budget ka hisaab le sakte hain. Google ne ye dono US ke liye bataye hain. India me abhi ye nahi hain, aur Google ne inke India aane ki koi tareekh nahi di.",
    },
    {
        q: "Tasks kaun-kaun se kaam kar sakta hai?",
        a: "Google ne poori list publish nahi ki — usne sirf itna kaha hai ki roz ke chhote kaam. Isliye is page par bhi ginti nahi di gayi. Sabse bharosemand tareeka ye hai ki jo kaam aap har hafte khud dohrate hain, usko ek baar Tasks par daal kar dekh lijiye.",
    },
    {
        q: "Mere Gemini app me Tasks nahi dikh raha?",
        a: "Ye rolling out hai, matlab har account me ek saath nahi aata. Pehle app update kijiye. Phir ek-do din dekhiye. Account ki country India honi chahiye — agar aap VPN ya kisi doosre region par hain to feature wahan ke hisaab se dikhega.",
    },
    {
        q: "Iske liye Google AI Pro lena padega?",
        a: "Nahi. Tasks ke liye Google ne saaf likha hai ki ye bina shulk ke hai. Jo cheez paid hai wo alag hai — Gemini 4 Neon jaise naye model Google AI Pro aur Ultra subscribers ko milte hain. Tasks un se alag hai.",
    },
    {
        q: "Ye kis model par chalta hai?",
        a: "Gemini 4 Hydrogen par. Yahi model Google Search me bhi gaya hai — Google ne usko Search ka sabse bada model upgrade kaha hai aur wo globally available hai.",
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
            { "@type": "ListItem", position: 3, name: "Gemini Tasks India Free", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function GeminiTasksIndia() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">Gemini Tasks India Free</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko verified
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            Gemini Tasks India Me Free Ho Gaya — Aur India Us Choti List Me Hai
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            Google ne <strong className="text-white">17 November 2026</strong> ke release note me
                            likha: Tasks in Gemini ab bina kisi shulk ke roll out ho raha hai — US, <strong className="text-white">India</strong>,
                            Canada, Australia, Japan aur Korea me. Chhe desh. India unme hai. Ye isliye matlab rakhta
                            hai ki aksar naya Gemini feature India me mahino baad aata hai, ya aata hi nahi. Par ek
                            baat saaf kar dein: US me do cheezein extra hain jo yahan nahi hain. Neeche poora hisaab.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">India me free</strong> — Google AI Pro lene ki zaroorat nahi.</li>
                            <li>Call aur payment karne wala feature <strong className="text-white">sirf US me</strong> hai.</li>
                            <li>App me nahi dikh raha? <strong className="text-white">Rolling out hai</strong> — app update kijiye, ek-do din dekhiye.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Kahan kya mil raha hai</h2>
                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-white/5 text-gray-200">
                                    <tr><th className="p-4 font-semibold">Desh</th><th className="p-4">Kya mila</th><th className="p-4">Detail</th></tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    {WHERE.map((w) => (
                                        <tr key={w.country} className="border-t border-white/5">
                                            <td className="p-4 font-semibold text-white whitespace-nowrap">{w.country}</td>
                                            <td className="p-4 whitespace-nowrap">{w.status}</td>
                                            <td className="p-4">{w.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Shuruaat kaise kijiye</h2>
                        <div className="space-y-5">
                            {IDEAS.map((i) => (
                                <div key={i.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">
                                        <span className="text-primary-400 mr-2">{i.n}.</span>{i.title}
                                    </h3>
                                    <p className="text-gray-300 leading-8">{i.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ek baat seedhi</h2>
                        <p className="text-gray-300 leading-8">
                            Google ne Tasks ke liye kaam ki poori list nahi di — usne sirf &ldquo;roz ke chhote
                            kaam&rdquo; kaha hai. Isliye is page par bhi ginti nahi di gayi. Jo blogs aapko 20 kaam ki
                            pakki list dikha rahe hain, wo andaza hai. Asli tareeka ye hai: jo kaam aap har hafte khud
                            dohrate hain, wahi ek kaam Tasks par daal kar dekh lijiye. Chal gaya to aage badhaiye.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            Ye page Google ke apne do page se banaya gaya hai: November 2026 ka AI announcements
                            roundup (3 December 2026 ko publish) aur Gemini Apps ke official release notes ka
                            17 November 2026 wala entry. Dono 4 December 2026 ko padhe gaye. Ye kisi aggregator ki
                            report nahi hai — yahi wajah hai ki yahan desho ki list exact hai. Jo Google ne nahi
                            bataya, wo yahan nahi likha.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/gemini-4-models-neon-carbon-hydrogen-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Gemini 4 ke saare model — Neon, Carbon, Hydrogen, Argon</Link>
                                {" "}— chaar naam, kaunsa kiske liye.
                            </li>
                            <li>
                                <Link href="/blog/gemini-3-1-chhupe-features-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Gemini ke chhupe features</Link>
                                {" "}— Canvas, Gems aur baaki jo log kholte hi nahi.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-dots-agent-kya-hai-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT ka Dots agent</Link>
                                {" "}— doosri taraf ka always-on agent.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — Gemini Tasks</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="gemini-tasks-india-free-kaise-use-kare" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
