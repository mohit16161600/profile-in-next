import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/chatgpt-gif-kaise-banaye-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/chatgpt-gif-kaise-banaye-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";

const TITLE = "ChatGPT Me GIF Kaise Banaye — Images 2.6, Free Users Ko Bhi Mil Raha";
const DESCRIPTION =
    "ChatGPT Images 2.6 me animated GIF banane ka feature aa gaya — text se ya apni photo se. 6 copy-paste prompt, speed aur frame control, aur wo teen cheezein jo ye abhi nahi kar sakta.";

export const metadata: Metadata = {
    title: "ChatGPT Me GIF Kaise Banaye: Images 2.6 Free Me",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "chatgpt me gif kaise banaye",

        // SECONDARY — H2 aur body
        "chatgpt gif generator", "chatgpt images 2.6", "how to make gif in chatgpt",
        "chatgpt animated gif", "photo se gif kaise banaye", "chatgpt gif prompt",

        // LONG-TAIL — FAQ aur specific sections
        "chatgpt gif free hai kya", "chatgpt gif option nahi dikh raha",
        "gpt image 2.6 flare sunburst", "chatgpt gif kitne second ka",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "ChatGPT Images 2.6 me GIF kaise banaye" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "ChatGPT Me GIF Kaise Banaye",
        description: "Images 2.6 me animated GIF aa gaya — free users ko bhi. 6 copy-paste prompt andar.",
        images: [IMAGE],
    },
};

/**
 * OpenAI ne ChatGPT Images 2.6 ko 4 November 2026 ko release kiya. Yahan ke facts uski
 * public coverage se 4 December 2026 ko check kiye gaye.
 * Jaan-boojh kar nahi likha: GIF ki length ya frame count ki koi limit, aur per-plan
 * quota — OpenAI ne ye batayi hi nahi hai, to yahan iska number nahi hai.
 *
 * Neeche ke prompts template hain, verified output nahi. Image model ka output har
 * baar alag aata hai — ye starting point hain jisme aap apna subject daalte hain.
 */
const PROMPTS = [
    {
        n: 1,
        name: "Logo reveal",
        use: "Website header, Instagram bio, email signature",
        text: "Make an animated GIF: my logo fades in from the center on a clean dark background, a soft light sweep passes across it once, then it holds still. Loop it smoothly. Keep it under 3 seconds and keep the edges sharp.",
    },
    {
        n: 2,
        name: "Apni photo se reaction GIF",
        use: "WhatsApp, Slack, group chats",
        text: "Turn this uploaded photo into a short looping GIF. Keep my face exactly as it is and only add subtle motion: a slow zoom in, then a slight head tilt. Natural, not cartoonish. Loop seamlessly.",
    },
    {
        n: 3,
        name: "Product spin",
        use: "E-commerce listing, ad creative",
        text: "Create an animated GIF of this product rotating slowly 360 degrees on a plain white background, even lighting, soft shadow underneath. Keep the product colours accurate. Smooth loop, no jump at the end.",
    },
    {
        n: 4,
        name: "Text animation",
        use: "Blog post, YouTube thumbnail, story",
        text: "Make an animated GIF where the words \"50% OFF\" type out letter by letter in bold white on a deep red background, then a thin underline draws itself beneath. Clean, flat design, no gradients. Loop with a 1 second pause before restarting.",
    },
    {
        n: 5,
        name: "Loading / waiting GIF",
        use: "App, website, presentation",
        text: "Create a minimal looping GIF: three dots bouncing one after another, white dots on a transparent-looking dark grey background. Perfectly seamless loop. Simple and lightweight.",
    },
    {
        n: 6,
        name: "Before-after switch",
        use: "Service page, case study, portfolio",
        text: "Make a GIF that switches between these two uploaded images with a clean horizontal wipe. Hold each image for 1.5 seconds. Add a small label in the corner that says BEFORE on the first and AFTER on the second.",
    },
];

const STEPS = [
    {
        n: 1,
        title: "ChatGPT kholiye — koi paid plan zaroori nahi",
        body: "Images 2.6 globally sab users ko mil gaya hai, free tier ko bhi. To shuru karne ke liye Plus lena zaroori nahi hai. Bas latest app ya web par hona chahiye.",
    },
    {
        n: 2,
        title: "Prompt me 'animated GIF' saaf likhiye",
        body: "Sirf \"ye animate kar do\" likhne se wo still image bana sakta hai. Prompt me shabd 'animated GIF' aana chahiye — tab model samajhta hai ki output moving chahiye.",
    },
    {
        n: 3,
        title: "Photo se banana ho to pehle upload kijiye",
        body: "Apni photo ya product ki image upload kijiye, phir usi message me GIF ka prompt likhiye. Text se zero se banana ho to upload ki zaroorat nahi.",
    },
    {
        n: 4,
        title: "Speed aur frame adjust kijiye",
        body: "Images 2.6 me GIF ki speed aur individual frames par control milta hai. Pehla output pasand na aaye to naya prompt mat likhiye — usi GIF par bol kar kahiye ki 'dheema karo' ya 'last frame hatao'.",
    },
];

const LIMITS = [
    "Aapki upload ki hui GIF ko edit nahi kar sakta. Nayi GIF bana sakta hai, purani ko chhed nahi sakta.",
    "GIF kitne second ki ho sakti hai, kitne frame ho sakte hain, aur kisi plan par roz kitni GIF banegi — OpenAI ne ye numbers batayi hi nahi hain. Jahan number nahi mila, yahan number nahi likha.",
    "GIF creation ab bhi rollout par hai. Images 2.6 sabko mil gaya, par GIF ka option har account me abhi nahi dikh raha.",
];

const FAQ = [
    {
        q: "ChatGPT me GIF banana free hai?",
        a: "Images 2.6 globally saare ChatGPT users ko mila hai, free tier wale bhi shaamil. To shuruaat ke liye paisa nahi lagta. Par ye ek image model hai, aur free plan par image banane ki apni limit hoti hai — wo limit yahan bhi lagti hai.",
    },
    {
        q: "GIF ka option mera ChatGPT me nahi dikh raha, kya karoon?",
        a: "Ye normal hai. GIF creation ka rollout staged hai — Images 2.6 sabko mil gaya hai, par GIF ka hissa har account me ek saath nahi aaya. Launch wale din kuch logon ko ye nahi mila tha. App update kijiye aur ek-do din me dobara dekhiye. Setting badalne ki zaroorat nahi.",
    },
    {
        q: "Apni photo se GIF ban sakti hai?",
        a: "Haan. Photo upload kijiye aur usi message me likhiye ki aap animated GIF chahte hain, saath me ye bhi ki kaunsa movement chahiye — zoom, tilt, pan. Chehre ko waisa hi rakhne ke liye prompt me saaf likhiye 'keep the face exactly as it is', warna model usko badal deta hai.",
    },
    {
        q: "Images 2.6 me naya kya hai?",
        a: "Teen cheezein. Ek, animated GIF ban sakti hai — text se ya photo se. Do, image generation 50% tez ho gaya hai. Teen, editing rounds par zyada control mila hai, matlab ek image ko baar-baar edit karne par wo pehle jaisi nahi bigadti.",
    },
    {
        q: "Ye kab aaya?",
        a: "4 November 2026 ko OpenAI ne ChatGPT Images 2.6 release kiya, ChatGPT aur Codex dono me.",
    },
    {
        q: "Jo GIF maine upload ki hai, usko ChatGPT edit kar sakta hai?",
        a: "Nahi. Abhi ChatGPT upload ki hui animated GIF ko edit nahi karta. Nayi GIF bana sakta hai — chahe text se, chahe aapki still photo se. Par purani GIF me badlaav nahi.",
    },
    {
        q: "GIF kitni lambi ban sakti hai?",
        a: "OpenAI ne iski limit public nahi ki. Na length, na frame count, na per-plan quota. Isliye yahan koi number nahi likha gaya. Practical tareeka ye hai ki prompt me khud bol dijiye — jaise 'keep it under 3 seconds'.",
    },
    {
        q: "Developers ke liye API me kya mila?",
        a: "API me do model aaye hain: GPT-Image-2.6 Flare aur GPT-Image-2.6 Sunburst. Par ek coverage report ke mutabik documentation aur feature flag abhi aise haalat me hain ki third-party apps isko production me bharosa nahi kar sakte. Experiment ke liye theek hai, live product ke liye abhi nahi.",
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
            { "@type": "ListItem", position: 3, name: "ChatGPT Me GIF Kaise Banaye", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

export default function ChatGPTGifGuide() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">ChatGPT Me GIF Kaise Banaye</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            AI Tools · {VERIFIED} ko verified
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ChatGPT Me GIF Kaise Banaye — Ab Free Users Ko Bhi Mil Raha
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            4 November 2026 ko OpenAI ne <strong className="text-white">ChatGPT Images 2.6</strong>
                            {" "}release kiya, aur isme ek cheez aayi jiska log saalon se intezaar kar rahe the —
                            animated GIF. Text likh kar bana sakte hain, ya apni photo upload kar ke. Image banane ki
                            speed bhi 50% tez ho gayi hai. Aur sabse achhi baat: ye globally sab users ko mila hai,
                            free plan wale bhi. Neeche poora tareeka, 6 copy-paste prompt, aur wo teen cheezein jo ye
                            abhi nahi kar sakta.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>Prompt me <strong className="text-white">&ldquo;animated GIF&rdquo;</strong> shabd likhna zaroori hai — warna still image aayegi.</li>
                            <li>Photo se banani ho to pehle <strong className="text-white">upload</strong> kijiye, phir usi message me prompt.</li>
                            <li>Option nahi dikh raha? <strong className="text-white">Rollout staged hai</strong> — ek-do din me aa jaayega. Kuch badalna nahi hai.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Chaar step me GIF</h2>
                        <div className="space-y-5">
                            {STEPS.map((s) => (
                                <div key={s.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">
                                        <span className="text-primary-400 mr-2">{s.n}.</span>{s.title}
                                    </h3>
                                    <p className="text-gray-300 leading-8">{s.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-3">6 copy-paste prompt</h2>
                        <p className="text-gray-300 leading-8 mb-6">
                            Ye template hain, jaadu nahi. Image model ka output har baar thoda alag aata hai — inme
                            apna subject daaliye aur ek-do baar aage-peeche kijiye. Prompt par tap karke select kar
                            sakte hain.
                        </p>
                        <div className="space-y-5">
                            {PROMPTS.map((p) => (
                                <div key={p.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        <span className="text-primary-400 mr-2">{p.n}.</span>{p.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-4"><strong className="text-gray-200">Kahan kaam aayega:</strong> {p.use}</p>
                                    <pre className="overflow-x-auto rounded-xl border border-primary-500/25 bg-black/50 p-4 text-sm leading-7 text-gray-200 whitespace-pre-wrap select-all font-mono">{p.text}</pre>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Ye teen cheezein ye nahi kar sakta</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            {LIMITS.map((l) => <li key={l}>{l}</li>)}
                        </ul>
                    </section>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ye jaankari kahan se hai</h2>
                        <p className="text-gray-300 leading-8">
                            OpenAI ne Images 2.6 ko 4 November 2026 ko release kiya. Yahan ki dates aur features uski
                            public coverage se 4 December 2026 ko check kiye gaye hain. Jo numbers OpenAI ne nahi diye —
                            GIF ki length, frame count, per-plan quota — wo is page par nahi likhe gaye. Jab OpenAI ye
                            batayega, ye page update hoga.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/viral-chatgpt-image-prompts-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Viral ChatGPT image prompts</Link>
                                {" "}— still images ke liye tested prompts.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-advanced-voice-band-gpt-live-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT voice 11 December ko band</Link>
                                {" "}— ek aur badlaav jo iss mahine aa raha hai.
                            </li>
                            <li>
                                <Link href="/blog/chatgpt-hidden-features-hacks" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">ChatGPT ke chhupe features</Link>
                                {" "}— jo 90% log kholte hi nahi.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — ChatGPT GIF</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="chatgpt-gif-kaise-banaye-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
