import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";

const REFERRAL_URL = "https://www.dynadot.com/?s7f7O16308s7px";
const CANONICAL = "https://mohitkoli.in/blog/dynadot-review-2026";
const TITLE = "Dynadot Domain Prices 2026: .xyz $2.04, .sbs $1.99 on Sale";
const DESCRIPTION =
  "Dynadot after Black Friday: .xyz $2.04 till May 2027, .tech $6.64 and a $10.99 .com transfer (COMDEC26) till 31 Dec. Renewals and paying from India.";
const PUBLISHED = "2026-11-24T00:00:00.000Z";
const MODIFIED = "2026-12-23T00:00:00.000Z";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Keyword tiers. Meta keywords do not rank on their own — this exists so the page has
  // one explicit PRIMARY term, which the title, H1 and intro are then written around.
  keywords: [
    // PRIMARY
    "dynadot review",

    // SECONDARY — H2s and body
    "dynadot domain price", "dynadot sale", "dynadot coupon code", "dynadot black friday",
    "cheapest domain name", "cheap domain registration", "cheapest domain registrar 2026",
    "dynadot renewal price",

    // LONG-TAIL — FAQ and specific sections
    "where to buy cheapest domain name",
    "dynadot coupon code december 2026",
    "is a $2 domain worth it",
    "dynadot india payment",
    "is dynadot legit",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description:
      "What Dynadot's domains cost now that Black Friday is over — current sale prices with end dates, the live transfer coupon, and the Black Friday table for the record.",
    url: CANONICAL,
    type: "article",
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    images: [{ url: "/assets/blog/dynadot-review-2026.svg", width: 1200, height: 630, alt: "Dynadot domain sale prices on 23 December 2026: .sbs $1.99 until 31 March 2027, .xyz $2.04 until 31 May 2027, .tech $6.64 until 31 December 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynadot after Black Friday — .xyz $2.04, .sbs $1.99",
    description: "Current Dynadot sale prices with end dates, checked 23 December 2026, beside the Black Friday figures.",
    images: ["/assets/blog/dynadot-review-2026.svg"],
  },
};

const CHECKED_BF = "24 November 2026";
const CHECKED_NOW = "23 December 2026";

// Read off Dynadot's sales table (dynadot.com/domain/sales) on CHECKED_NOW, USD, first-year
// registration price. Only the first page of that table was captured, so an extension that is
// absent here is "not checked", not "not on sale". `bf` is the same extension's price on
// CHECKED_BF where this page recorded one.
const NOW = [
  { tld: ".click", sale: 1.5, ends: "31 Dec 2026", bf: null },
  { tld: ".lol", sale: 1.54, ends: "25 Aug 2027", bf: 1.54 },
  { tld: ".sbs", sale: 1.99, ends: "31 Mar 2027", bf: null },
  { tld: ".xyz", sale: 2.04, ends: "31 May 2027", bf: 1.5 },
  { tld: ".live", sale: 2.5, ends: "31 Dec 2026", bf: 2.5 },
  { tld: ".online", sale: 2.5, ends: "31 Dec 2026", bf: 2.5 },
  { tld: ".blog", sale: 3.5, ends: "30 Apr 2027", bf: 2.0 },
  { tld: ".cloud", sale: 3.99, ends: "31 Dec 2026", bf: 3.99 },
  { tld: ".one", sale: 4.5, ends: "31 Dec 2026", bf: null },
  { tld: ".art", sale: 4.5, ends: "31 Dec 2026", bf: null },
  { tld: ".tech", sale: 6.64, ends: "31 Dec 2026", bf: 6.64 },
  { tld: ".org", sale: 7.99, ends: "7 Jan 2027", bf: 7.99 },
  { tld: ".app", sale: 8.0, ends: "31 Dec 2026", bf: 8.0 },
  { tld: ".dev", sale: 8.0, ends: "31 Dec 2026", bf: 8.0 },
  { tld: ".io", sale: 28.89, ends: "31 Dec 2026", bf: 21.4 },
];

// Black Friday record — read straight off Dynadot's sales table on CHECKED_BF, USD. Columns
// there were TLD / regular price / sale price / end date. Historical: several of these offers
// have since ended or changed price.
const SALE = [
  { tld: ".xyz", regular: 14.45, sale: 1.5, ends: "2 Dec 2026" },
  { tld: ".club", regular: 16.27, sale: 1.5, ends: "6 Dec 2026" },
  { tld: ".biz", regular: 19.5, sale: 1.5, ends: "6 Dec 2026" },
  { tld: ".lol", regular: 26.97, sale: 1.54, ends: "25 Aug 2027" },
  { tld: ".blog", regular: 21.62, sale: 2.0, ends: "30 Nov 2026" },
  { tld: ".live", regular: 32.32, sale: 2.5, ends: "31 Dec 2026" },
  { tld: ".online", regular: 29.64, sale: 2.5, ends: "31 Dec 2026" },
  { tld: ".cloud", regular: 21.62, sale: 3.99, ends: "31 Dec 2026" },
  { tld: ".vip", regular: 16.27, sale: 4.49, ends: "31 Dec 2026" },
  { tld: ".tech", regular: 52.65, sale: 6.64, ends: "31 Dec 2026" },
  { tld: ".net", regular: 12.52, sale: 7.49, ends: "5 Dec 2026" },
  { tld: ".org", regular: 11.64, sale: 7.99, ends: "7 Jan 2027" },
  { tld: ".io", regular: 53.5, sale: 21.4, ends: "30 Nov 2026" },
];

// Standing prices on CHECKED_BF — not in the Black Friday registration list then.
const FLAT = [
  { tld: ".com", price: 11.62, note: "register, renew and transfer were all the same number" },
  { tld: ".app", price: 8.0, note: "same $8.00 in December, now listed in the sales table to 31 Dec" },
  { tld: ".dev", price: 8.0, note: "same $8.00 in December, now listed in the sales table to 31 Dec" },
];

const COUPON = { code: "COMDEC26", what: "domain transfer", price: 10.99, was: 11.62, ends: "31 December 2026, 23:59 UTC" };
const BF_COUPON = { code: "BFCOM26", price: 10.49, ends: "1 December 2026, 00:00 UTC" };

const usd = (n: number) => "$" + n.toFixed(2);
const off = (regular: number, sale: number) => Math.round((1 - sale / regular) * 100);

const FAQ = [
  {
    q: "What is the cheapest domain at Dynadot right now?",
    a: "On 23 December 2026 Dynadot's sales table had .click at $1.50 and .lol at $1.54 for the first year, then .sbs at $1.99 and .xyz at $2.04. The .click offer ends on 31 December 2026; .sbs runs to 31 March 2027, .xyz to 31 May 2027 and .lol to 25 August 2027. Those are first-year prices — the regular price applies from year two.",
  },
  {
    q: "Is the Dynadot Black Friday 2026 sale still on?",
    a: "No. The Black Friday table I read on 24 November 2026 had 363 extensions discounted, with .xyz, .club and .biz at $1.50. Several of the headline offers ended between 30 November and 6 December — .blog and .io on 30 November, .xyz on 2 December, .net on 5 December, .club and .biz on 6 December. Some prices carried on: .tech is still $6.64, .live and .online $2.50, .cloud $3.99 and .org $7.99 on 23 December. .xyz is back up to $2.04 and .blog to $3.50.",
  },
  {
    q: "Is there a Dynadot coupon code for December 2026?",
    a: "Yes, one Dynadot features itself: COMDEC26, which brings a domain transfer down to $10.99 from $11.62. It expires on 31 December 2026 at 23:59 UTC. The Black Friday code, BFCOM26, expired on 1 December 2026. Most 'Dynadot coupon codes' on deal aggregators are expired campaign strings recycled from previous years — only codes listed on Dynadot's own sales page with an expiry printed next to them are worth typing.",
  },
  {
    q: "How much is a .com at Dynadot?",
    a: "On 24 November 2026 a .com was $11.62 to register, $11.62 to renew and $11.62 to transfer — the same number in all three columns. On 23 December the COMDEC26 transfer coupon was still discounting from that same $11.62. Extensions that go on sale for under $2 are the ones that snap back to $14 or $30 at renewal; the .com does not drop much because it does not rise.",
  },
  {
    q: "Is a $2 domain actually worth buying?",
    a: "For a project you will abandon, yes, and it is the correct choice. For anything you intend to keep, do the five-year arithmetic first. A .xyz at today's $2.04, renewing at the $14.45 regular price Dynadot listed on 24 November, costs $59.84 over five years. A .com at a flat $11.62 costs $58.10 over the same five years — slightly less, on the extension people actually trust.",
  },
  {
    q: "Can I buy a domain from Dynadot in India?",
    a: "Yes. Dynadot lists INR among its supported currencies alongside USD, EUR, GBP and others, and accepts credit cards, debit cards, PayPal, bank wire and account credit. Two practical caveats: prices are set in USD and Dynadot's own table notes that amounts move with exchange rates, and an Indian card may add a foreign-transaction fee on top. Budget a few percent above the dollar figure rather than treating it as the final rupee cost.",
  },
  {
    q: "Is Dynadot legit and safe to buy domains from?",
    a: "Dynadot is an ICANN-accredited registrar and has been operating since 2002. Accreditation means it sells domains directly rather than reselling. The things genuinely worth checking before moving a portfolio anywhere are whether registrar lock and two-factor authentication are available on your account, and what the restore fee is if a domain lapses — on 24 November 2026 Dynadot listed that at $100.92 on .com, which is an expensive way to learn about auto-renew.",
  },
  {
    q: "Does Dynadot put renewals on sale too, or only new registrations?",
    a: "Both, and this is unusual enough to be worth knowing. The sales page carries separate Registration, Transfer and Renewal sales, so some extensions are discounted on renewal as well as on first registration. Most registrars discount only the first year, because the renewal is where the margin lives. Check the renewal sales for the extension you already own before you assume there is nothing there.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://mohitkoli.in/assets/blog/dynadot-review-2026.svg",
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: {
      "@type": "Person",
      name: "Mohit Koli",
      url: "https://mohitkoli.in/profile",
      jobTitle: "Senior Full Stack Developer",
      sameAs: [
        "https://github.com/mohit16161600",
        "https://www.linkedin.com/in/mohit-koli-b47260213",
        "https://x.com/mohitko86979490",
      ],
    },
    publisher: {
      "@type": "Person",
      name: "Mohit Koli",
      logo: { "@type": "ImageObject", url: "https://mohitkoli.in/assets/mohit-koli-profile-photo.jpg" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
    keywords: "dynadot review, dynadot domain price, dynadot sale, dynadot coupon code, dynadot black friday, cheapest domain name",
    articleSection: "Domains",
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://mohitkoli.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://mohitkoli.in/blog" },
      { "@type": "ListItem", position: 3, name: "Dynadot Review 2026", item: CANONICAL },
    ],
  },
];

function DealButton({ label }: { label: string }) {
  return (
    <a
      href={REFERRAL_URL}
      target="_blank"
      rel="nofollow sponsored noopener"
      className="inline-block bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-purple-900/40 hover:scale-[1.02]"
    >
      {label}
    </a>
  );
}

export default function DynadotBlackFriday2026() {
  const xyzNow = NOW.find((t) => t.tld === ".xyz")!;
  const techNow = NOW.find((t) => t.tld === ".tech")!;
  const sbsNow = NOW.find((t) => t.tld === ".sbs")!;
  const xyzBf = SALE[0];
  const biggestSaving = SALE.reduce((a, b) => (a.regular - a.sale >= b.regular - b.sale ? a : b));
  const com = FLAT[0];
  // Today's first-year price + the regular price recorded on CHECKED_BF (not re-read on CHECKED_NOW).
  const fiveYearXyz = xyzNow.sale + xyzBf.regular * 4;
  const fiveYearCom = com.price * 5;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-28 pb-20 bg-[#040404] text-white">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-primary-400">Home</Link></li>
              <li>/</li>
              <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li>
              <li>/</li>
              <li className="text-gray-300">Dynadot Review 2026</li>
            </ol>
          </nav>

          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 mb-3">
            Domains · Updated {CHECKED_NOW}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            Dynadot in 2026 — What Domains Cost After Black Friday, and What They Renew At
          </h1>

          <p className="text-lg text-gray-300 leading-8 mb-3">
            Dynadot&apos;s Black Friday sale is over. On {CHECKED_BF} it had{" "}
            <strong className="text-white">363 extensions discounted</strong>, with .xyz, .club and .biz at{" "}
            {usd(1.5)}. On {CHECKED_NOW} I went back to the same sales table: {xyzNow.tld} is now{" "}
            <strong className="text-white">{usd(xyzNow.sale)}</strong> until {xyzNow.ends}, {sbsNow.tld} is{" "}
            {usd(sbsNow.sale)} until {sbsNow.ends}, and {techNow.tld} is still {usd(techNow.sale)} — but only
            until {techNow.ends}.
          </p>
          <p className="text-lg text-gray-300 leading-8 mb-3">
            This page shows today&apos;s prices first, each with its own end date, then the Black Friday table as a
            dated record with the <strong className="text-white">regular price next to every sale price</strong>.
            That second number is the difference between a cheap domain and a cheap first year.
          </p>
          <p className="text-xs text-gray-500 mb-8 border-l-2 border-white/10 pl-3">
            Disclosure: links to Dynadot on this page are referral links — I earn a commission at no extra cost to
            you. All prices are in USD, as Dynadot publishes them. Dynadot notes that amounts move with exchange
            rates, so your checkout total is the real number. Each offer has its own end date, listed below.
          </p>

          {/* Hero image */}
          <div className="relative w-full aspect-[1200/630] mb-10 rounded-2xl overflow-hidden border border-white/10">
            <Image
              src="/assets/blog/dynadot-review-2026.svg"
              alt="Dynadot domain sale prices on 23 December 2026: .sbs $1.99 until 31 March 2027, .xyz $2.04 until 31 May 2027, .tech $6.64 until 31 December 2026"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Direct answer */}
          <section className="p-8 bg-primary-500/5 rounded-2xl border border-primary-500/20 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">The short answer</h2>
            <p className="text-gray-300 leading-8 mb-4">
              <strong className="text-white">Cheapest long-running offers:</strong> .lol at {usd(1.54)} (to 25 Aug
              2027), {sbsNow.tld} at {usd(sbsNow.sale)} (to {sbsNow.ends}) and {xyzNow.tld} at {usd(xyzNow.sale)} (to{" "}
              {xyzNow.ends}).{" "}
              <strong className="text-white">Ending soonest:</strong> {techNow.tld} at {usd(techNow.sale)}, plus .live,
              .online and .cloud, all on {techNow.ends}.{" "}
              <strong className="text-white">Best long-term value:</strong> {com.tld} at a flat {usd(com.price)}, the
              same to register, renew and transfer.
            </p>
            <p className="text-gray-300 leading-8">
              There is also a live coupon Dynadot publishes itself — <strong className="text-white">{COUPON.code}</strong>,
              {" "}which takes a {COUPON.what} to {usd(COUPON.price)} from {usd(COUPON.was)}, expiring {COUPON.ends}.
            </p>
          </section>

          {/* Current table */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Dynadot sale prices now ({CHECKED_NOW})
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            First-year registration prices from Dynadot&apos;s sales table, sorted cheapest first, with the end date
            each offer carries. The last column is the same extension&apos;s price on {CHECKED_BF}, where I had one.
            These are first-year prices; renewal is at the regular rate.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 mb-4">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Dynadot domain sale prices and end dates by extension, checked {CHECKED_NOW}</caption>
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Extension</th>
                  <th scope="col" className="p-4 font-semibold">Price now</th>
                  <th scope="col" className="p-4 font-semibold">Offer ends</th>
                  <th scope="col" className="p-4 font-semibold">Black Friday (24 Nov)</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {NOW.map((t) => (
                  <tr key={t.tld} className="border-t border-white/5">
                    <th scope="row" className="p-4 font-medium text-white">{t.tld}</th>
                    <td className="p-4 text-green-400 font-semibold">{usd(t.sale)}</td>
                    <td className="p-4 text-gray-400">{t.ends}</td>
                    <td className="p-4 text-gray-400">{t.bf === null ? "—" : usd(t.bf)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mb-10">
            I captured only the first page of Dynadot&apos;s sales table, so an extension missing here — .biz, .club,
            .net, .vip — is not checked rather than not on sale. Its current price is on Dynadot&apos;s full sales
            list with its own expiry.
          </p>

          <div className="text-center my-12">
            <DealButton label={`Search your domain at Dynadot →`} />
            <p className="text-xs text-gray-500 mt-3">
              Opens Dynadot with my referral link. Prices move with exchange rates — the checkout total is the real number.
            </p>
          </div>

          {/* Coupon */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            The Dynadot coupon code that is actually live
          </h2>
          <div className="p-6 rounded-2xl border border-green-500/25 bg-green-500/[0.06] mb-6">
            <p className="text-gray-300 leading-8">
              <strong className="text-white text-lg">{COUPON.code}</strong> — {COUPON.what} for{" "}
              <strong className="text-white">{usd(COUPON.price)}</strong> instead of {usd(COUPON.was)}.
              Expires {COUPON.ends}.
            </p>
          </div>
          <p className="text-gray-300 leading-8 mb-12">
            It replaced the Black Friday code, {BF_COUPON.code} ({usd(BF_COUPON.price)} transfers), which expired on{" "}
            {BF_COUPON.ends}. Both were published by Dynadot on its own sales page with the expiry printed beside
            them. Almost every other &ldquo;Dynadot coupon&rdquo; you will find is a dead campaign string that a deal
            aggregator scraped years ago and relabelled for the current year. The test takes five seconds: if the
            order total does not move when you apply a code, the code is dead.
          </p>

          {/* Black Friday record */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Dynadot Black Friday 2026 prices — the record ({CHECKED_BF})
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            These are the Black Friday prices as I read them. <strong className="text-white">They are not
            today&apos;s prices</strong> — several offers have ended or changed, so use the table above for what is
            on today. They are kept here because the regular
            column is the useful part: it is what each extension costs from year two, and it gives next
            November&apos;s sale a dated baseline.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 mb-4">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Dynadot Black Friday 2026 sale prices, regular prices and end dates by extension, checked {CHECKED_BF}</caption>
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Extension</th>
                  <th scope="col" className="p-4 font-semibold">Black Friday price</th>
                  <th scope="col" className="p-4 font-semibold">Regular</th>
                  <th scope="col" className="p-4 font-semibold">Off</th>
                  <th scope="col" className="p-4 font-semibold">Offer end date</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {SALE.map((t) => (
                  <tr key={t.tld} className="border-t border-white/5">
                    <th scope="row" className="p-4 font-medium text-white">{t.tld}</th>
                    <td className="p-4">{usd(t.sale)}</td>
                    <td className="p-4">{usd(t.regular)}</td>
                    <td className="p-4 text-amber-300">{off(t.regular, t.sale)}%</td>
                    <td className="p-4 text-gray-400">{t.ends}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mb-10">
            For .biz, .club, .net and .vip I have no December figure — what they cost on 24 November is all this
            page can say. The biggest absolute saving in the Black Friday table was {biggestSaving.tld}, down from{" "}
            {usd(biggestSaving.regular)} to {usd(biggestSaving.sale)} — a price that is still on until{" "}
            {techNow.ends}.
          </p>

          {/* The honest part */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            The part a cheap-domain roundup should tell you
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            A {usd(xyzNow.sale)} domain is a real price for exactly twelve months. After that {xyzNow.tld} renews at
            its regular rate — {usd(xyzBf.regular)} a year as Dynadot listed it on {CHECKED_BF}. That is not Dynadot
            doing something to you — the renewal rates on new extensions are set by the registries behind them and
            look similar wherever you buy.
          </p>
          <p className="text-gray-300 leading-8 mb-4">
            Run it over five years and the ranking inverts:
          </p>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-6">
            <p className="text-gray-300 leading-8 mb-2">
              {xyzNow.tld} — {usd(xyzNow.sale)} + four years at {usd(xyzBf.regular)} ={" "}
              <strong className="text-white">{usd(fiveYearXyz)}</strong>
            </p>
            <p className="text-gray-300 leading-8">
              {com.tld} — five years at a flat {usd(com.price)} ={" "}
              <strong className="text-white">{usd(fiveYearCom)}</strong>
            </p>
          </div>
          <p className="text-gray-300 leading-8 mb-12">
            The {usd(xyzNow.sale)} domain is the more expensive one, on the extension people trust less. So the
            honest advice is split, not single: <strong className="text-white">take the cheap extension for anything
            experimental</strong> — a side project, a campaign page, a name you are parking — and
            <strong className="text-white"> take the flat-priced {com.tld} for anything with your name or your
            business on it.</strong> Both decisions are correct. Mixing them up is what costs money.
          </p>

          {/* Flat priced */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            The extensions that were not in the Black Friday sale — and why that is fine
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            Three of the most useful extensions were absent from the Black Friday registration list on {CHECKED_BF},
            because their price barely moves:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 mb-6">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Dynadot flat-priced extensions, checked {CHECKED_BF}</caption>
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Extension</th>
                  <th scope="col" className="p-4 font-semibold">Price ({CHECKED_BF})</th>
                  <th scope="col" className="p-4 font-semibold">Note</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {FLAT.map((f) => (
                  <tr key={f.tld} className="border-t border-white/5">
                    <th scope="row" className="p-4 font-medium text-white">{f.tld}</th>
                    <td className="p-4 text-green-400 font-semibold">{usd(f.price)}</td>
                    <td className="p-4 text-gray-400">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-300 leading-8 mb-12">
            On .com, register, renew and transfer were all {usd(com.price)} — the same number in all three columns.
            Moving a .com in therefore costs a year of renewal you were going to pay anyway (less with{" "}
            {COUPON.code} until {COUPON.ends}), and adds that year to the existing expiry rather than resetting it.
            For a domain attached to a business, the renewal price <em>is</em> the price, and the first year is a
            rounding error. I compared that across registrars in{" "}
            <Link href="/blog/best-domain-registrars-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">
              five-year cost for the major domain registrars
            </Link>.
          </p>

          {/* Buying from India */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Buying from India
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            Dynadot lists INR among its supported currencies alongside USD, EUR, GBP and others, and takes credit
            cards, debit cards, PayPal, bank wire and account credit. So the purchase itself is straightforward.
          </p>
          <p className="text-gray-300 leading-8 mb-12">
            Two things to budget for. Pricing is set in USD and Dynadot&apos;s own table notes that amounts vary with
            exchange-rate movement, so the rupee figure is not fixed. And an Indian card may add a
            foreign-transaction fee on top of that. Treat the dollar price as a floor. If you would rather pay in
            rupees with no conversion at all, that is a genuine argument for an Indian registrar — the trade-off is
            usually a higher renewal rate, which is the thing this whole page exists to make you check.
          </p>

          {/* Who for */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Buy now if — and skip it if
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 mb-12">
            <div className="p-6 rounded-2xl border border-green-500/25 bg-green-500/[0.06]">
              <h3 className="font-bold text-green-300 mb-3">Worth buying now</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm">
                <li>A side project or campaign name — {xyzNow.tld} at {usd(xyzNow.sale)} runs to {xyzNow.ends}</li>
                <li>A {techNow.tld} you were going to buy anyway, at {usd(techNow.sale)} — before {techNow.ends}</li>
                <li>A transfer you have been putting off — {COUPON.code} until {COUPON.ends}</li>
                <li>Multi-year registration, which locks the sale price for longer</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl border border-red-500/25 bg-red-500/[0.06]">
              <h3 className="font-bold text-red-300 mb-3">Skip it</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm">
                <li>A business domain — buy the flat {usd(com.price)} .com instead</li>
                <li>Anything you will keep 5+ years on a sub-$3 extension</li>
                <li>If you need to pay in rupees with zero forex exposure</li>
                <li>If you cannot name the project yet — Dynadot&apos;s sale list keeps rotating</li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-6">Dynadot — questions people actually ask</h2>
          <div className="space-y-6 mb-12">
            {FAQ.map((f) => (
              <div key={f.q} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-3">{f.q}</h3>
                <p className="text-gray-300 leading-8">{f.a}</p>
              </div>
            ))}
          </div>

          {/* Related */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">If you are still choosing a registrar</h2>
          <ul className="list-disc pl-8 space-y-3 text-gray-300 mb-12">
            <li>
              <Link href="/blog/best-domain-registrars-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Best domain registrars compared on five-year cost</Link>
              {" "}— GoDaddy, Namecheap, Porkbun and Dynadot side by side
            </li>
            <li>
              <Link href="/blog/namecheap-vs-godaddy" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Namecheap vs GoDaddy</Link>
              {" "}— the two most people are actually choosing between
            </li>
            <li>
              <Link href="/blog/how-to-transfer-domain-from-godaddy" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">How to transfer a domain away from GoDaddy</Link>
              {" "}— unlock, auth code and the 60-day lock, step by step
            </li>
            <li>
              <Link href="/blog/domain-kaise-kharide-galtiyan-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Domain kharidte waqt hone wali galtiyan</Link>
              {" "}— the mistakes that cost money later
            </li>
          </ul>

          {/* Verdict */}
          <section className="p-8 bg-primary-500/5 rounded-2xl border border-primary-500/20 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">The verdict</h2>
            <p className="text-gray-300 leading-8 mb-4">
              Dynadot is unusually honest about its pricing — the regular price sat in the column next to the sale
              price on its own Black Friday table, with an expiry date beside each one, and the December table still
              prints an end date on every offer. Most registrars make you discover the second number a year later, on
              an invoice.
            </p>
            <p className="text-gray-300 leading-8">
              So buy the {usd(xyzNow.sale)} name for the idea you want to test this weekend. Buy the flat{" "}
              {usd(com.price)} .com for the thing you are building for real. And whatever you buy, turn auto-renew
              on — the restore fee after a lapse was {usd(100.92)} on .com when I checked, which is more than a
              decade of renewals.
            </p>
          </section>

          <div className="text-center my-12">
            <DealButton label="See the live sale prices at Dynadot →" />
          </div>

          <ShareButtons title={TITLE} url={CANONICAL} />
          <RelatedPosts slug="dynadot-review-2026" />
        </article>
      </main>
    </>
  );
}
