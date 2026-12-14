import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Affiliate Disclosure - Mohit Koli | mohitkoli.in",
    description: "Which links on mohitkoli.in pay a commission, which companies they belong to, and how prices on this site are checked before they are published.",
    keywords: "affiliate disclosure, mohitkoli.in, commission, sponsored links, hosting affiliate",
    authors: [{ name: "Mohit Koli" }],
    alternates: {
        canonical: "https://mohitkoli.in/affiliate-disclosure",
    },
};

// Only programs that are actually live are named here. GoDaddy (CJ) is still pending and
// Shopify was declined, so neither appears — and there is no link to either on the site.
const PROGRAMS = [
    { name: "Hostinger", how: "Referral link carrying my referral code." },
    { name: "Namecheap", how: "Affiliate link through the Impact network." },
    { name: "Bluehost", how: "Affiliate link through the Impact network." },
    { name: "Dynadot", how: "Referral link carrying my referral code." },
];

export default function AffiliateDisclosure() {
    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <nav className="mb-6 text-sm" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2 text-gray-400">
                    <li>
                        <Link href="/" className="hover:text-primary-500 transition-colors">
                            Home
                        </Link>
                    </li>
                    <li>/</li>
                    <li className="text-white">Affiliate Disclosure</li>
                </ol>
            </nav>

            <header className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-4">Affiliate Disclosure</h1>
                <p className="text-gray-400">Last Updated: December 14, 2026</p>
            </header>

            <div className="glass rounded-xl shadow-sm p-8 prose prose-lg prose-invert max-w-none border border-white/5 prose-p:text-gray-300 prose-headings:text-white">
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white mb-4">The short version</h2>
                    <p className="text-gray-300 mb-4">
                        Some links on this site are affiliate links. If you click one and buy something, the
                        company pays me a commission. You pay exactly the same price either way — a commission
                        comes out of the seller&apos;s margin, never out of your pocket.
                    </p>
                    <p className="text-gray-300 mb-4">
                        Every such link is marked in the page&apos;s HTML with
                        {" "}<code>rel=&quot;nofollow sponsored&quot;</code>, which is how search engines are told
                        the link is paid.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white mb-4">Which companies pay me</h2>
                    <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-4">
                        {PROGRAMS.map((p) => (
                            <li key={p.name}>
                                <strong className="text-white">{p.name}</strong> — {p.how}
                            </li>
                        ))}
                    </ul>
                    <p className="text-gray-300 mb-4">
                        If a company is written about on this site but is not in that list, nothing on the page
                        earns me anything. GoDaddy and Shopify are written about here and are not affiliate
                        partners — there is no paid link to either anywhere on the site.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white mb-4">What the commission does not buy</h2>
                    <p className="text-gray-300 mb-4">
                        No company has ever paid for a review, approved a draft, or been shown an article before
                        it was published. A commission does not move anything up a list. Where a product I earn
                        from is the wrong choice, the article says so — several pages here recommend against a
                        plan I would be paid for.
                    </p>
                    <p className="text-gray-300 mb-4">
                        If a post is ever paid for directly rather than through a commission, it will say
                        &quot;paid partnership&quot; at the top. None currently is.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white mb-4">About the prices</h2>
                    <p className="text-gray-300 mb-4">
                        Prices are read from the vendor&apos;s own pricing page before publishing, and the date
                        they were checked is printed on the article. Prices change — especially promotional
                        ones, which usually revert at the end of a sale. Always confirm the figure on the
                        vendor&apos;s checkout screen before you pay. If you find a price here that is out of
                        date, tell me and I will correct it.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white mb-4">Questions</h2>
                    <p className="text-gray-300 mb-4">
                        Write to{" "}
                        <a href="mailto:contact@mohitkoli.in" className="text-primary-500 hover:underline">
                            contact@mohitkoli.in
                        </a>
                        . See also the{" "}
                        <Link href="/privacy-policy" className="text-primary-500 hover:underline">Privacy Policy</Link>
                        {" "}and{" "}
                        <Link href="/terms" className="text-primary-500 hover:underline">Terms of Service</Link>.
                    </p>
                </section>
            </div>
        </main>
    );
}
