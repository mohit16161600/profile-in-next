import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import RelatedPosts from "@/components/RelatedPosts";
import { VPS_PLANS, VPS_VERIFIED } from "@/data/hostinger-vps";

const REFERRAL_URL = "https://www.hostinger.com/in?REFERRALCODE=mohitkoli";
const CANONICAL = "https://mohitkoli.in/blog/hostinger-black-friday-2026";
const TITLE = "Hostinger Black Friday 2026 Ended: Premium ₹139 Is Now ₹149";
const DESCRIPTION =
  "Hostinger Black Friday 2026 is over. On 23 Dec, Premium is ₹149 (was ₹139), Unlimited ₹249 (was ₹199), Single still ₹69. Renewals, GST and when to buy.";
const PUBLISHED = "2026-11-16T00:00:00.000Z";
const MODIFIED = "2026-12-23T00:00:00.000Z";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Keyword tiers. Meta keywords do not rank on their own — this exists so the page has
  // one explicit PRIMARY term, which the title, H1 and intro are then written around.
  keywords: [
    // PRIMARY
    "hostinger black friday 2026",

    // SECONDARY — H2s and body
    "hostinger price after black friday", "hostinger black friday sale india",
    "hostinger black friday deal", "hostinger cyber monday 2026", "hostinger sale 2026",
    "hostinger offer india", "hostinger price december 2026",

    // LONG-TAIL — FAQ and specific sections
    "is hostinger black friday sale still on",
    "hostinger black friday 2027",
    "hostinger black friday renewal price",
    "hostinger black friday vps deal india",
    "should i wait for hostinger black friday",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description:
      "Black Friday is over. What every Hostinger India plan costs now, which prices went up after the sale, and the Black Friday figures for the record.",
    url: CANONICAL,
    type: "article",
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    images: [{ url: "/assets/blog/hostinger-black-friday-2026.svg", width: 1200, height: 630, alt: "Hostinger India prices after Black Friday 2026: Black Friday price, price on 23 December 2026 and renewal rate for Single, Premium and Unlimited" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostinger after Black Friday 2026 — Premium ₹149, Unlimited ₹249",
    description: "The sale is over and two plans got dearer. Today's Hostinger India prices beside the Black Friday ones, checked 23 December 2026.",
    images: ["/assets/blog/hostinger-black-friday-2026.svg"],
  },
};

const CHECKED_BF = "16 November 2026";
const CHECKED_NOW = "23 December 2026";

type Row = { plan: string; sale: number; term: number; months: number; renew: number };

// Black Friday window — read off Hostinger's India storefront on CHECKED_BF. Kept as a
// historical record; nothing on the page presents these as today's prices.
const BF_SHARED: Row[] = [
  { plan: "Single", sale: 69, term: 3312, months: 48, renew: 289 },
  { plan: "Premium", sale: 139, term: 6672, months: 48, renew: 449 },
  { plan: "Unlimited", sale: 199, term: 9552, months: 48, renew: 649 },
  { plan: "Cloud Startup", sale: 599, term: 28752, months: 48, renew: 1599 },
];

const BF_VPS: Row[] = [
  { plan: "KVM 1", sale: 599, term: 14376, months: 24, renew: 999 },
  { plan: "KVM 2", sale: 779, term: 18696, months: 24, renew: 1199 },
  { plan: "KVM 4", sale: 1099, term: 26376, months: 24, renew: 2399 },
  { plan: "KVM 8", sale: 2199, term: 52776, months: 24, renew: 4399 },
];

// After the sale — read off hostinger.com/in on CHECKED_NOW. "Cloud Startup" is now sold as
// "Cloud Pro" at the same price. Same order as BF_SHARED so the rows can be compared by index.
const NOW_SHARED: Row[] = [
  { plan: "Single", sale: 69, term: 3312, months: 48, renew: 289 },
  { plan: "Premium", sale: 149, term: 7152, months: 48, renew: 449 },
  { plan: "Unlimited", sale: 249, term: 11952, months: 48, renew: 649 },
  { plan: "Cloud Pro", sale: 599, term: 28752, months: 48, renew: 1599 },
];

// VPS comes from the shared data file (verified VPS_VERIFIED), 24-month term.
const NOW_VPS: Row[] = VPS_PLANS.map((p) => ({ plan: p.name, sale: p.sale, term: p.sale * 24, months: 24, renew: p.renewal }));

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const jump = (sale: number, renew: number) => Math.round((renew / sale - 1) * 100);

const FAQ = [
  {
    q: "Is the Hostinger Black Friday 2026 sale still on?",
    a: "No. Black Friday 2026 was 27 November and Cyber Monday 30 November. When I re-checked Hostinger's India pages on 23 December 2026 there was no named sale and no end date on the page — just the standard discounted long-term prices. Single was still ₹69/mo, but Premium had gone from ₹139 to ₹149/mo and Unlimited from ₹199 to ₹249/mo compared with what I recorded on 16 November.",
  },
  {
    q: "What was the Hostinger Black Friday price in India in 2026?",
    a: "As checked on 16 November 2026, in the Black Friday window: Single ₹69/mo, Premium ₹139/mo, Unlimited ₹199/mo and Cloud Startup ₹599/mo, each on a 48-month term. On VPS, KVM 1 was ₹599/mo, KVM 2 ₹779/mo, KVM 4 ₹1,099/mo and KVM 8 ₹2,199/mo on 24-month terms. All before 18% GST and before any referral discount.",
  },
  {
    q: "What does Hostinger cost now that Black Friday is over?",
    a: "On 23 December 2026, on the 48-month term: Single ₹69/mo (₹3,312 upfront), Premium ₹149/mo (₹7,152), Unlimited ₹249/mo (₹11,952) and Cloud Pro ₹599/mo (₹28,752). Renewals are ₹289, ₹449, ₹649 and ₹1,599/mo. Add 18% GST at checkout.",
  },
  {
    q: "Should I wait for Black Friday 2027 to buy Hostinger?",
    a: "Only if you are on Premium or Unlimited and the project can genuinely wait eleven months. The gap on those two is real — ₹480 more on Premium's 48-month bill and ₹2,400 more on Unlimited's, compared with 16 November. On Single nothing changed: it was ₹69/mo during Black Friday and still ₹69/mo on 23 December. Black Friday 2027 falls on 26 November; I will re-check the storefront then rather than guess what the sale price will be.",
  },
  {
    q: "Does a sale or coupon discount apply to the renewal price?",
    a: "No. Every Hostinger sale, coupon and referral discount is first-purchase only. When the term ends you move to the standard renewal rate — ₹289/mo on Single, ₹449 Premium, ₹649 Unlimited, ₹1,599 Cloud Pro, ₹999 on KVM 1. That is the most expensive thing people miss, because the sale price is printed in large type and the renewal rate is not printed at all.",
  },
  {
    q: "Can I still use a referral code after Black Friday?",
    a: "Yes — a referral code is not tied to a sale calendar, so it works the same in December as it did in November. It sits on top of the public price rather than replacing it. I run two referral codes — MOHITKOLI and HOSTFIFTY — and either applies automatically when checkout opens through the link, so there is nothing to type. The checkout accepts only one code in the field, so public price plus referral is the realistic floor.",
  },
  {
    q: "Is the advertised ₹69/mo an actual monthly bill?",
    a: "No, and this catches people every year. ₹69/mo is ₹3,312 divided by 48 months, charged as one invoice today, plus 18% GST. There is no ₹69 monthly charge. Take the same plan month-to-month and there is effectively no discount at all. The headline price is a financing decision dressed as a hosting decision.",
  },
  {
    q: "What about domains, business email and the other Hostinger services?",
    a: "Domains, business email, Horizons and the AI website builder all sit behind their own price pages and their own renewal rates, and registry pricing on domains moves independently of any hosting sale. I keep those on separate pages with their own verified figures rather than folding guesses into this table — the domain renewal gap in particular is wider than the hosting one and deserves its own read.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://mohitkoli.in/assets/blog/hostinger-black-friday-2026.svg",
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
    keywords: "hostinger black friday 2026, hostinger price after black friday, hostinger black friday sale india, hostinger cyber monday 2026, hostinger sale 2026",
    articleSection: "Hosting",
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
      { "@type": "ListItem", position: 3, name: "Hostinger Black Friday 2026", item: CANONICAL },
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

function PriceTable({ rows, caption }: { rows: Row[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 mb-4">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/5 text-gray-300">
          <tr>
            <th scope="col" className="p-4 font-semibold">Plan</th>
            <th scope="col" className="p-4 font-semibold">Price</th>
            <th scope="col" className="p-4 font-semibold">Upfront bill</th>
            <th scope="col" className="p-4 font-semibold">Renews at</th>
            <th scope="col" className="p-4 font-semibold">Increase</th>
          </tr>
        </thead>
        <tbody className="text-gray-300">
          {rows.map((r) => (
            <tr key={r.plan} className="border-t border-white/5">
              <th scope="row" className="p-4 font-medium text-white">{r.plan}</th>
              <td className="p-4">{inr(r.sale)}/mo</td>
              <td className="p-4">{inr(r.term)} · {r.months} mo</td>
              <td className="p-4">{inr(r.renew)}/mo</td>
              <td className="p-4 text-amber-300">+{jump(r.sale, r.renew)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Black Friday row vs today's row, paired by index.
function ChangeTable({ before, after, caption }: { before: Row[]; after: Row[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 mb-4">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/5 text-gray-300">
          <tr>
            <th scope="col" className="p-4 font-semibold">Plan</th>
            <th scope="col" className="p-4 font-semibold">{CHECKED_BF}</th>
            <th scope="col" className="p-4 font-semibold">{CHECKED_NOW}</th>
            <th scope="col" className="p-4 font-semibold">Extra on the full term</th>
          </tr>
        </thead>
        <tbody className="text-gray-300">
          {after.map((r, i) => {
            const diff = r.term - before[i].term;
            return (
              <tr key={r.plan} className="border-t border-white/5">
                <th scope="row" className="p-4 font-medium text-white">
                  {r.plan}
                  {before[i].plan !== r.plan && <span className="block text-xs text-gray-500">was {before[i].plan}</span>}
                </th>
                <td className="p-4">{inr(before[i].sale)}/mo</td>
                <td className="p-4">{inr(r.sale)}/mo</td>
                <td className={`p-4 ${diff > 0 ? "text-amber-300" : "text-gray-400"}`}>
                  {diff > 0 ? `+${inr(diff)}` : "No change"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function HostingerBlackFriday2026() {
  const worst = NOW_SHARED.reduce((a, b) => (jump(a.sale, a.renew) > jump(b.sale, b.renew) ? a : b));
  const flattest = NOW_SHARED.reduce((a, b) => (jump(a.sale, a.renew) < jump(b.sale, b.renew) ? a : b));
  const flattestVps = NOW_VPS.reduce((a, b) => (jump(a.sale, a.renew) < jump(b.sale, b.renew) ? a : b));
  const premium = NOW_SHARED[1];
  const unlimited = NOW_SHARED[2];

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
              <li className="text-gray-300">Hostinger Black Friday 2026</li>
            </ol>
          </nav>

          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 mb-3">
            Updated {CHECKED_NOW} · Black Friday prices checked {CHECKED_BF}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            Hostinger Black Friday 2026 Is Over — What It Costs Now, and What Went Up
          </h1>

          <p className="text-lg text-gray-300 leading-8 mb-3">
            Black Friday 2026 was <strong className="text-white">27 November</strong> and Cyber Monday 30 November.
            Both are over. I recorded Hostinger&apos;s India prices on {CHECKED_BF}, in the Black Friday window, and
            went back to the same pages on {CHECKED_NOW}. The cheapest plan did not move — Single is still{" "}
            {inr(69)}/mo. Two plans got dearer: <strong className="text-white">Premium went from {inr(139)} to{" "}
            {inr(premium.sale)}/mo</strong> and <strong className="text-white">Unlimited from {inr(199)} to{" "}
            {inr(unlimited.sale)}/mo</strong>.
          </p>
          <p className="text-lg text-gray-300 leading-8 mb-3">
            This page now shows today&apos;s prices first, then exactly what changed after the sale, and keeps the
            Black Friday figures underneath as a dated record. Every number was read off Hostinger&apos;s own India
            pages on the date written next to it, with the renewal rate beside every sale rate.
          </p>
          <p className="text-xs text-gray-500 mb-8 border-l-2 border-white/10 pl-3">
            Disclosure: links on this page use my Hostinger referral code. You get an extra discount on top of the
            listed price, I earn a commission at no extra cost to you. Hostinger changes prices through the year, so
            the order summary at checkout is always the real number — not this table, and not any banner.
          </p>

          {/* Hero image */}
          <div className="relative w-full aspect-[1200/630] mb-10 rounded-2xl overflow-hidden border border-white/10">
            <Image
              src="/assets/blog/hostinger-black-friday-2026.svg"
              alt="Hostinger India prices after Black Friday 2026: Single ₹69 then and now, Premium ₹139 on Black Friday and ₹149 on 23 December 2026, Unlimited ₹199 then and ₹249 now, renewing at ₹289, ₹449 and ₹649"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Direct answer */}
          <section className="p-8 bg-primary-500/5 rounded-2xl border border-primary-500/20 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">The short answer</h2>
            <p className="text-gray-300 leading-8 mb-4">
              The Black Friday sale is over. On {CHECKED_NOW} Hostinger India showed no named sale and no end date —
              just its standard long-term prices: Single {inr(69)}/mo, Premium {inr(premium.sale)}/mo, Unlimited{" "}
              {inr(unlimited.sale)}/mo and Cloud Pro {inr(NOW_SHARED[3].sale)}/mo on 48 months. Premium now costs{" "}
              {inr(premium.term - BF_SHARED[1].term)} more over the term than it did on {CHECKED_BF}; Unlimited costs{" "}
              {inr(unlimited.term - BF_SHARED[2].term)} more.
            </p>
            <p className="text-gray-300 leading-8">
              The renewal rule has not changed: <strong className="text-white">{worst.plan} renews at{" "}
              {inr(worst.renew)}/mo</strong>, a {jump(worst.sale, worst.renew)}% increase — the steepest on the
              ladder. {flattest.plan} now has the flattest shared renewal at +{jump(flattest.sale, flattest.renew)}%,
              and on VPS {flattestVps.plan} is flattest at +{jump(flattestVps.sale, flattestVps.renew)}%.
            </p>
          </section>

          {/* Current prices */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Hostinger prices now ({CHECKED_NOW}) — after Black Friday
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            Shared, WordPress and cloud plans on the 48-month term, which is the term the discounted price is attached
            to. &ldquo;Cloud Startup&rdquo; is now sold as <strong className="text-white">Cloud Pro</strong> at the same
            price. Add 18% GST at checkout; none of these numbers include it.
          </p>
          <PriceTable rows={NOW_SHARED} caption={`Hostinger India shared and cloud hosting prices and renewal rates, checked ${CHECKED_NOW}`} />
          <p className="text-sm text-gray-500 mb-10">
            Read the last column, not the second. {worst.plan} is the cheapest sticker and the harshest renewal on
            the page. {flattest.plan} costs more today and jumps the least when the term ends.
          </p>

          <h3 className="text-2xl font-bold text-white mt-10 mb-4">KVM VPS now</h3>
          <p className="text-gray-300 leading-8 mb-6">
            VPS prices sit on 24-month terms, checked on Hostinger&apos;s India VPS page on {VPS_VERIFIED}.
          </p>
          <PriceTable rows={NOW_VPS} caption={`Hostinger India KVM VPS prices and renewal rates, checked ${VPS_VERIFIED}`} />
          <p className="text-gray-300 leading-8 mb-12">
            Tier-by-tier specs, what each box actually carries, and the month it stops being enough are in{" "}
            <Link href="/blog/hostinger-kvm-vps-plans-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">
              the full KVM plan breakdown
            </Link>.
          </p>

          <div className="text-center my-12">
            <DealButton label="Check today's Hostinger India price →" />
            <p className="text-xs text-gray-500 mt-3">
              Opens Hostinger India with my referral code applied. The order summary is the real number.
            </p>
          </div>

          {/* What changed */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            What went up after the sale ended
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            Same plans, same terms, two dates. The last column is the extra you would pay on the full upfront bill
            today compared with the Black Friday window, before GST.
          </p>
          <ChangeTable before={BF_SHARED} after={NOW_SHARED} caption={`Hostinger India shared and cloud prices, ${CHECKED_BF} versus ${CHECKED_NOW}`} />
          <ChangeTable before={BF_VPS} after={NOW_VPS} caption={`Hostinger India KVM VPS prices, ${CHECKED_BF} versus ${VPS_VERIFIED}`} />
          <p className="text-sm text-gray-500 mb-6">
            VPS &ldquo;now&rdquo; column is from {VPS_VERIFIED}. Renewal rates did not change on any plan — only the
            first-term price did, which also makes the renewal jump smaller on Premium (+{jump(premium.sale, premium.renew)}%,
            was +{jump(BF_SHARED[1].sale, BF_SHARED[1].renew)}%) and Unlimited (+{jump(unlimited.sale, unlimited.renew)}%,
            was +{jump(BF_SHARED[2].sale, BF_SHARED[2].renew)}%).
          </p>
          <p className="text-gray-300 leading-8 mb-12">
            So the people who lost the most by missing Black Friday are the ones who wanted Unlimited. On Single,
            Cloud and most of the VPS ladder, the deadline made no difference at all.
          </p>

          {/* Historical */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Hostinger Black Friday 2026 prices — the record ({CHECKED_BF})
          </h2>
          <p className="text-gray-300 leading-8 mb-6">
            These are the prices as I read them in the Black Friday window. <strong className="text-white">They are
            not today&apos;s prices</strong> — they are here so you can compare next November&apos;s sale against a
            real, dated baseline instead of a banner.
          </p>
          <PriceTable rows={BF_SHARED} caption={`Hostinger India shared and cloud hosting Black Friday prices and renewal rates, checked ${CHECKED_BF}`} />
          <PriceTable rows={BF_VPS} caption={`Hostinger India KVM VPS Black Friday prices and renewal rates, checked ${CHECKED_BF}`} />
          <p className="text-sm text-gray-500 mb-12">
            Shared plans on 48-month terms, VPS on 24-month terms, all before 18% GST.
          </p>

          {/* Wait or buy */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Should you wait for Black Friday 2027?
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            Black Friday 2027 falls on 26 November. Whether waiting is worth it depends on the plan, and the table
            above answers it better than any countdown timer.
          </p>
          <p className="text-gray-300 leading-8 mb-4">
            On Single, there is nothing to wait for — {inr(69)}/mo in the sale, {inr(69)}/mo a month after it. On
            Premium the gap is {inr(premium.term - BF_SHARED[1].term)} across four years, which is not worth eleven
            months of a site that does not exist. Unlimited is the only plan where the gap ({inr(unlimited.term - BF_SHARED[2].term)})
            is large enough to think about — and even then only if the project can genuinely sit still until
            November. I will re-check the storefront then rather than guess what next year&apos;s price will be.
          </p>
          <p className="text-gray-300 leading-8 mb-4">
            The variable that actually matters is still the <strong className="text-white">term</strong>. The low
            price exists only on the longest term, so the real decision is not <em>which month do I buy</em> but{" "}
            <em>am I willing to pay four years up front</em>. {inr(premium.term)} today on Premium is a bet that the
            project still exists in 2030.
          </p>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-12">
            <p className="text-gray-300 leading-8">
              If the site has not found users yet, the honest answer is to skip the long term entirely and pay
              monthly at the undiscounted rate. It costs more per month and far less in total when the project does
              not survive — which is most of the time. The discount is only a discount if you were going to stay four
              years anyway.
            </p>
          </div>

          {/* Stacking */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            The one discount that works with or without a sale
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            Nearly every &ldquo;Hostinger Black Friday coupon code&rdquo; you will find is a dead campaign string that
            has been recycled through three different years. Coupon aggregators scrape codes automatically, swap the
            year in the title each January and label everything verified — and the click sets their affiliate cookie
            whether or not your total moves by a rupee.
          </p>
          <p className="text-gray-300 leading-8 mb-4">
            What does work is a referral code, because it is attached to a customer account rather than a sale
            calendar — it works the same in December as it did on Black Friday. I run two,{" "}
            <strong className="text-white">MOHITKOLI</strong> and{" "}
            <strong className="text-white">HOSTFIFTY</strong>, and either applies automatically when checkout opens
            through the link. There is nothing to type and no third &ldquo;exclusive&rdquo; code that beats them.
          </p>
          <p className="text-gray-300 leading-8 mb-12">
            The checkout accepts one code in the field, and two campaign coupons will not stack with each other.
            Public price plus referral is the floor. Why most listed codes are dead, and how to tell in five seconds
            whether one did anything, is in{" "}
            <Link href="/blog/hostinger-discount-code-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">
              the coupon code breakdown
            </Link>.
          </p>

          {/* GST */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            The 18% nobody quotes
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            Every price on this page is pre-GST, because that is how Hostinger displays them. GST at 18% is added at
            checkout. On Premium&apos;s {inr(premium.term)} term that is roughly {inr(Math.round(premium.term * 0.18))}{" "}
            on top.
          </p>
          <p className="text-gray-300 leading-8 mb-12">
            This is the single biggest reason dollar-priced comparison articles are wrong for Indian buyers before the
            renewal error even starts — they quote the US page and skip the tax entirely. To see a total with the term,
            the renewal and GST together, use the{" "}
            <Link href="/tools/hosting-cost-calculator" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">
              hosting cost calculator
            </Link>.
          </p>

          {/* Other services */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-4">
            Domains, email and the rest of the Hostinger catalogue
          </h2>
          <p className="text-gray-300 leading-8 mb-4">
            Hostinger sells more than hosting — domains, business email, cloud plans, the AI website builder, game
            servers. Each sits behind its own price page with its own renewal rate, and domain pricing in particular
            moves with registry costs rather than with any hosting promotion.
          </p>
          <p className="text-gray-300 leading-8 mb-4">
            Rather than fold guesses into the tables above, those live on their own pages with their own checked
            figures and dates:
          </p>
          <ul className="list-disc pl-8 space-y-3 text-gray-300 mb-12">
            <li>
              <Link href="/blog/hostinger-domain-price-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Hostinger domain prices in India</Link>
              {" "}— where the first-year and renewal gap is wider than it is on hosting
            </li>
            <li>
              <Link href="/blog/hostinger-business-email-price-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Hostinger business email pricing</Link>
            </li>
            <li>
              <Link href="/blog/hostinger-cloud-hosting-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">Hostinger cloud hosting plans</Link>
            </li>
            <li>
              <Link href="/blog/hostinger-renewal-price-india-2026" className="text-primary-400 hover:text-primary-300 underline underline-offset-4">What every Hostinger plan renews at</Link>
              {" "}— the whole catalogue in one table
            </li>
          </ul>

          {/* FAQ */}
          <h2 className="text-3xl font-bold text-white mt-16 mb-6">Hostinger Black Friday 2026 — questions people actually ask</h2>
          <div className="space-y-6 mb-12">
            {FAQ.map((f) => (
              <div key={f.q} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-3">{f.q}</h3>
                <p className="text-gray-300 leading-8">{f.a}</p>
              </div>
            ))}
          </div>

          {/* Verdict */}
          <section className="p-8 bg-primary-500/5 rounded-2xl border border-primary-500/20 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">The verdict</h2>
            <p className="text-gray-300 leading-8 mb-4">
              Missing Black Friday cost nothing on Single and {inr(premium.term - BF_SHARED[1].term)} on Premium. It
              cost real money only on Unlimited. So if you already know you are staying, buy now and pick the plan by
              its renewal rate, not its discount percentage — which means {flattest.plan} or {flattestVps.plan} before{" "}
              {worst.plan}, however the banner is ordered.
            </p>
            <p className="text-gray-300 leading-8">
              And if you are not sure yet, the right move is the unglamorous one: pay monthly, stay free to leave, and
              buy the long term once you know the project survived.
            </p>
          </section>

          <div className="text-center my-12">
            <DealButton label="Open Hostinger India with the referral discount →" />
          </div>

          <ShareButtons title={TITLE} url={CANONICAL} />
          <RelatedPosts slug="hostinger-black-friday-2026" />
        </article>
      </main>
    </>
  );
}
