import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const CANONICAL = "https://mohitkoli.in/blog/ek-rupee-domain-sach-2026";
const IMAGE = "https://mohitkoli.in/assets/blog/ek-rupee-domain-sach-2026.svg";
const PUBLISHED = "2026-12-04T00:00:00.000Z";
const VERIFIED = "4 December 2026";
const MODIFIED = "2026-12-23T00:00:00.000Z";

const REFERRAL_URL = "https://www.hostinger.com/in?REFERRALCODE=mohitkoli";

const TITLE = "₹1 Me Domain Mil Raha Hai — Par Doosre Saal ₹899 Dene Padenge";
const DESCRIPTION =
    "Hostinger par .in aur .com dono ₹1 me hain — sach hai. Par renewal .in ₹899, .com ₹1,499, .store ₹5,329. Paanch saal ka hisaab, 4 December 2026 ko check kiya.";

export const metadata: Metadata = {
    title: "₹1 Me Domain: Sach Hai, Par Renewal ₹899 Hai",
    description: DESCRIPTION,
    // Keyword tiers. Meta keywords apne aap rank nahi karte — ye isliye hai ki page ka
    // ek PRIMARY term saaf rahe, aur title, H1 aur intro usi ke around likhe jaayein.
    keywords: [
        // PRIMARY
        "1 rupee domain",

        // SECONDARY — H2 aur body
        "sasta domain kaise kharide", "domain renewal price india", "1 rupaye me domain",
        "cheapest domain india 2026", ".in domain price", "domain kitne ka milta hai",

        // LONG-TAIL — FAQ aur specific sections
        "1 rupee domain sach hai kya", "domain renewal mehnga kyun hota hai",
        "store domain renewal price", "domain 5 saal ka kharcha",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "article",
        publishedTime: PUBLISHED,
        modifiedTime: MODIFIED,
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "₹1 domain ka sach — renewal price 2026" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "₹1 Me Domain — Par Renewal ₹899 Hai",
        description: "Offer sach hai. Jo nahi bataya jaata wo doosre saal ka number hai. Paanch saal ka hisaab andar.",
        images: [IMAGE],
    },
};

/**
 * Har price 4 December 2026 ko hostinger.com/in/domains aur /in/tld/in-domain se padha gaya.
 * Ye Hostinger ki apni price table hai, kisi aggregator ki report nahi.
 *
 * Jaan-boojh kar nahi likha: .co.in, .xyz aur .io ke number — wo us table me nahi the jo
 * check ki gayi. Jo verify nahi hua, wo nau verified numbers ke saath nahi baithega.
 *
 * Paanch saal ka hisaab = pehla saal + 4 × renewal. Ye seedha multiplication hai, koi
 * andaza nahi — par renewal badal sakta hai, aur ye page par likha hai.
 */
// firstCost is the first-year figure as a number, kept beside the display string so the
// five-year column is one multiplication instead of a chain of ternaries at render time.
const TLD = [
    { ext: ".in", first: "₹1", firstCost: 1, renew: 899, note: "Sabse sasta renewal. Indian audience ke liye yahi sahi hai." },
    { ext: ".com", first: "₹1 (3-saal ka term)", firstCost: 1, renew: 1499, note: "₹1 ke liye 3 saal ka commitment chahiye." },
    { ext: ".org", first: "₹1 (3-saal ka term)", firstCost: 1, renew: 1749, note: "NGO, club, community ke liye." },
    { ext: ".net", first: "₹999 (2-saal ka term)", firstCost: 999, renew: 1749, note: "Jab .com mil hi na rahi ho." },
    { ext: ".online", first: "₹99", firstCost: 99, renew: 3489, note: "Pehle saal sasta, phir 35 guna." },
    { ext: ".shop", first: "₹99", firstCost: 99, renew: 3879, note: "Dukaan jaisa naam, par renewal dekh lijiye." },
    { ext: ".store", first: "₹99", firstCost: 99, renew: 5329, note: "Is list ka sabse mehnga renewal." },
    { ext: ".tech", first: "₹489", firstCost: 489, renew: 6199, note: "Dev aur SaaS brands — dono saal mehnga." },
    { ext: ".ai", first: "₹4,849 (sirf 2-saal)", firstCost: 4849, renew: 10649, note: "AI product ke liye. Shuruaat se mehnga." },
];

// Sanity check for the five-year column — the two numbers quoted in the body must match
// what the table renders, or the page contradicts itself.
if (process.env.NODE_ENV !== "production") {
    const fiveYear = (t: { firstCost: number; renew: number }) => t.firstCost + 4 * t.renew;
    console.assert(fiveYear(TLD[0]) === 3597, "`.in` five-year total must be 3597");
    console.assert(fiveYear(TLD[6]) === 21415, "`.store` five-year total must be 21415");
}

const TRAPS = [
    {
        n: 1,
        title: "₹1 sirf pehle saal ka hai",
        body: "Ye offer jhooth nahi hai — Hostinger ki apni price table par .in ka pehla saal ₹1 likha hai. Par usi table me agle column me ₹899 bhi likha hai. Wo doosra column hi aapka asli kharcha hai, kyunki domain aap ek saal ke liye nahi lete.",
    },
    {
        n: 2,
        title: ".com ke ₹1 ke saath ek shart hai",
        body: "Hostinger .com ke ₹1 ke neeche saaf likhta hai: \"with 3-year term\". Matlab ye ek saal ka ₹1 wala domain nahi hai, ye teen saal ka commitment hai. Checkout screen par hi pata chalta hai ki asli amount kya hai — wahi ek jagah hai jahan sach dikhta hai.",
    },
    {
        n: 3,
        title: "Jo extension sabse sasta lagta hai, wo sabse mehnga hota hai",
        body: ".store pehle saal ₹99 ka hai — .in se mehnga lagta bhi nahi. Par renewal ₹5,329 hai. Yahi wo jagah hai jahan log phasate hain: dono pehle saal ₹100 ke neeche dikhte hain, aur paanchve saal tak ek ka kharcha doosre se chhe guna ho jaata hai.",
    },
    {
        n: 4,
        title: "Free domain wala plan sirf ek saal bachaata hai",
        body: "Hosting ke saath 'free domain' milta hai — Premium, Unlimited aur Cloud Pro par 12 mahine ya zyada ke term par, aur Single ke plan card par bhi 'Free domain' tick hai (23 December 2026 ko Hostinger ka plan card dekha; Single par term likha nahi hai). Par Premium aur upar wala free sirf pehle saal ka hai. Doosre saal se wahi ₹899 ya ₹1,499 lagega. Agar aap hosting le hi rahe hain to ye faayda hai; agar sirf free domain ke liye hosting le rahe hain to ye ghaata hai.",
    },
];

const FAQ = [
    {
        q: "₹1 me domain milna sach hai?",
        a: "Haan, sach hai. 4 December 2026 ko Hostinger ki apni price table par .in aur .com dono ka pehla saal ₹1 likha tha. .com ke saath shart ye hai ki 3 saal ka term lena padega. Jhooth offer me nahi hai — jhooth us baat me hai jo bataai nahi jaati, aur wo doosre saal ka number hai.",
    },
    {
        q: "Doosre saal kitna lagega?",
        a: ".in par ₹899 per year. .com par ₹1,499 per year. Ye Hostinger ki apni published renewal price hai, 4 December 2026 ko check ki gayi. Aur ye har saal lagta rahega jab tak aap domain rakhte hain.",
    },
    {
        q: "Sabse sasta domain kaunsa hai?",
        a: "Pehle saal ke hisaab se .in, .com aur .org teeno ₹1 ke hain. Par asli sawaal paanch saal ka hai, aur wahan .in jeet jaata hai — ₹1 + 4 × ₹899 = ₹3,597. .com usi hisaab se ₹5,997 ka padta hai. Agar aapka audience India me hai, .in hi sahi faisla hai.",
    },
    {
        q: ".store ya .online lena chahiye?",
        a: "Soch samajh kar. Pehle saal ₹99 dono ke, par .store ka renewal ₹5,329 hai aur .online ka ₹3,489. Paanch saal me .store ₹21,415 ka padta hai jabki .in ₹3,597 ka. Agar aap bas ek site chalaana chahte hain, naam ki shakal ke liye chhe guna paisa dena theek nahi.",
    },
    {
        q: "Renewal mehnga kyun hota hai?",
        a: "Pehle saal ka price promotion hota hai, renewal asli lagat ke kareeb hota hai — jo badi hadd tak registry tay karti hai (.com ke liye Verisign, .in ke liye NIXI). Ye har registrar par hota hai, sirf Hostinger par nahi. Isliye tulna renewal column par kijiye, banner par nahi.",
    },
    {
        q: "Domain multiple saal ka ek saath lena chahiye?",
        a: "Agar project sach me chalaana hai to haan. Do faayde hain: aaj ka rate poore term ke liye lock ho jaata hai, aur renewal email miss hone se naam khone ka risk khatam ho jaata hai. Ek test project ke liye ek saal kaafi hai.",
    },
    {
        q: "Free domain wala hosting plan lena faaydemand hai?",
        a: "Agar aap hosting le hi rahe hain to haan — domain ek saal free ho jaata hai. Agar aap sirf free domain ke chakkar me hosting le rahe hain to nahi. Hosting ka saal bhar ka kharcha domain ke ₹899 se kaafi zyada hai, to ye bachat nahi ho rahi.",
    },
    {
        q: "Ye prices kab tak sahi rahenge?",
        a: "Pehle saal ke prices sale ke saath badalte rehte hain — ye year-end sale ke daur ke numbers hain. Renewal kaafi kam badalta hai. Isliye is page par renewal column ko main cheez banaya gaya hai. Kharidne se pehle checkout screen par number dekh lena hamesha sahi rehta hai.",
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
        articleSection: "Domains",
        inLanguage: "hi-Latn",
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://mohitkoli.in/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://mohitkoli.in/blog" },
            { "@type": "ListItem", position: 3, name: "₹1 Domain Ka Sach", item: CANONICAL },
        ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function EkRupeeDomainSach() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <main className="pt-28 pb-20">
                <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-primary-400">Home</Link></li><li>/</li>
                            <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li><li>/</li>
                            <li className="text-gray-300">₹1 Domain Ka Sach</li>
                        </ol>
                    </nav>

                    <header className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-wider text-primary-400 mb-3">
                            Domains · {VERIFIED} ko verified · Updated 23 December 2026
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                            ₹1 Me Domain Mil Raha Hai — Aur Ye Sach Hai
                        </h1>
                        <p className="text-lg text-gray-300 leading-8">
                            Main ye maan kar aaya tha ki ye koi chaal hogi. Nahi hai. 4 December 2026 ko Hostinger ki
                            apni price table par <strong className="text-white">.in ka pehla saal ₹1</strong> likha
                            hai, aur .com ka bhi ₹1 (3 saal ke term ke saath). Offer asli hai. Jhooth offer me nahi
                            hai — jhooth us column me hai jise koi nahi dikhata:{" "}
                            <strong className="text-white">renewal</strong>. .in ₹899/saal, .com ₹1,499/saal, aur
                            .store ₹5,329/saal. Neeche nau extension ka poora paanch-saal ka hisaab hai.
                        </p>
                    </header>

                    <section className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Jaldi me hain? Teen line me</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li><strong className="text-white">₹1 sach hai</strong> — par sirf pehle saal ka.</li>
                            <li>Paanch saal me <strong className="text-white">.in sabse sasta</strong> padta hai: ₹3,597 kul.</li>
                            <li><strong className="text-white">.store se bachiye</strong> — pehle saal ₹99, paanch saal me ₹21,415.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-3">Nau extension, paanch saal ka asli kharcha</h2>
                        <p className="text-gray-300 leading-8 mb-6">
                            Paanch saal ka column = pehla saal + 4 × renewal. Yahi wo number hai jo aapko chunna
                            chahiye, kyunki domain koi ek saal ke liye nahi leta.
                        </p>
                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-white/5 text-gray-200">
                                    <tr>
                                        <th className="p-4 font-semibold">Extension</th>
                                        <th className="p-4">Pehla saal</th>
                                        <th className="p-4">Renewal/saal</th>
                                        <th className="p-4">5 saal me</th>
                                        <th className="p-4">Baat</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    {TLD.map((t, i) => (
                                        <tr key={t.ext} className={`border-t border-white/5 ${i % 2 === 0 ? "bg-white/2" : ""}`}>
                                            <td className="p-4 font-medium text-white whitespace-nowrap">{t.ext}</td>
                                            <td className="p-4 text-green-400 whitespace-nowrap">{t.first}</td>
                                            <td className="p-4 whitespace-nowrap">{inr(t.renew)}</td>
                                            <td className="p-4 font-semibold text-white whitespace-nowrap">{inr(t.firstCost + 4 * t.renew)}</td>
                                            <td className="p-4">{t.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-gray-500 mt-3">
                            Pehla saal aur renewal — dono <strong className="text-gray-300">4 December 2026</strong> ko
                            hostinger.com/in/domains aur unke .in extension page se padhe gaye, year-end sale ke daur me.
                            5-saal ka column seedha multiplication hai. Renewal aage badal sakta hai.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">Chaar jagah log phasate hain</h2>
                        <div className="space-y-5">
                            {TRAPS.map((t) => (
                                <div key={t.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                    <h3 className="text-xl font-bold text-white mb-3">
                                        <span className="text-primary-400 mr-2">{t.n}.</span>{t.title}
                                    </h3>
                                    <p className="text-gray-300 leading-8">{t.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12 rounded-2xl border border-red-400/30 bg-red-400/5 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">Ek number jo sab kuch samjha deta hai</h2>
                        <p className="text-gray-300 leading-8">
                            <strong className="text-white">.in paanch saal me ₹3,597.</strong>{" "}
                            <strong className="text-white">.store paanch saal me ₹21,415.</strong> Dono pehle saal
                            ₹100 se neeche shuru hote hain. Paanchve saal tak ek ka kharcha doosre se chhe guna ho
                            jaata hai — bilkul usi naam ke liye, usi site ke liye. Is ek line me poora domain business
                            samajh me aa jaata hai.
                        </p>
                    </section>

                    <section className="mb-12 rounded-2xl border border-primary-500/30 bg-primary-500/6 p-6">
                        <h2 className="text-2xl font-bold text-white mb-3">To kya kijiye</h2>
                        <p className="text-gray-300 leading-8 mb-4">
                            Audience India me hai to <strong className="text-white">.in</strong> lijiye — ₹899 renewal
                            is list ka sabse kam number hai. Brand global banana hai to{" "}
                            <strong className="text-white">.com</strong>, aur ₹1,499/saal ka hisaab pehle se maan kar
                            chaliye. Hosting bhi chahiye to Premium aur upar ke plan par pehla saal domain free aa jaata
                            hai, aur Single ke plan card par bhi free domain dikhaya gaya hai — par ye faisla hosting ki zaroorat par kijiye, free domain par nahi.
                        </p>
                        <a
                            href={REFERRAL_URL}
                            target="_blank"
                            rel="nofollow sponsored noopener"
                            className="inline-block rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition hover:bg-primary-500"
                        >
                            Hostinger ki live price table khud dekhiye
                        </a>
                        <p className="text-xs text-gray-500 mt-3">
                            Referral link · prices me GST shaamil nahi · 4 December 2026 ko check kiya
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Aage kya padhein</h2>
                        <ul className="space-y-3 text-gray-300 list-disc list-inside leading-8">
                            <li>
                                <Link href="/blog/hostinger-domain-price-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Hostinger domain price, poori list</Link>
                                {" "}— transfer rate aur free-domain ki shart ke saath.
                            </li>
                            <li>
                                <Link href="/blog/best-domain-registrars-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">India ke best domain registrars</Link>
                                {" "}— 8 registrar, paanch saal ke kharche par tulna.
                            </li>
                            <li>
                                <Link href="/blog/domain-kaise-kharide-galtiyan-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Domain kharidte waqt ki galtiyan</Link>
                                {" "}— price se aage ki baatein.
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-3xl font-bold text-white mb-6">FAQ — ₹1 domain</h2>
                        <div className="space-y-4">
                            {FAQ.map((item) => (
                                <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <summary className="cursor-pointer font-semibold text-white marker:text-primary-400">{item.q}</summary>
                                    <p className="mt-3 text-gray-300 leading-8">{item.a}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <RelatedPosts slug="ek-rupee-domain-sach-2026" />

                    <div className="glass rounded-xl shadow-sm p-6 border border-white/5">
                        <h2 className="text-lg font-bold text-white mb-4">Share this guide</h2>
                        <ShareButtons url={CANONICAL} title={TITLE} />
                    </div>
                </article>
            </main>
        </>
    );
}
