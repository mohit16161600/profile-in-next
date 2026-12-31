import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CANONICAL = "https://mohitkoli.in/services/app-development";
const TITLE = "Android & iOS App Developer in India | React Native";
const DESCRIPTION =
    "Hire a React Native developer in India to build and publish your Android and iOS app. See three apps live on Google Play, then share your details for a quote.";
const OG_IMAGE = "/assets/projects/driftload-app.webp";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        "android app developer in india",
        "ios app developer in india",
        "react native developer india",
        "mobile app development service",
        "freelance app developer india",
        "hire react native developer",
    ],
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: CANONICAL,
        type: "website",
        images: [{ url: OG_IMAGE, width: 1200, height: 672, alt: "DriftLoad truck booking app built by Mohit Koli" }],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const APPS = [
    {
        name: "DriftLoad: truck booking app",
        store: "https://play.google.com/store/apps/details?id=in.driftload.app",
        image: "/assets/projects/driftload-app.webp",
        alt: "DriftLoad app screens: truck booking in Hindi and English, and active trips",
        body: "The customer app for a logistics company. A business picks a pickup and drop point, books a truck and follows the shipment until it is delivered.",
        features: ["Full and part truckload booking", "Live GPS tracking of the trip", "Trip history, payments and KYC", "Full interface in Hindi and English"],
    },
    {
        name: "Driftload Driver: driver and fleet app",
        store: "https://play.google.com/store/apps/details?id=in.driftload.driver",
        image: "/assets/projects/driftload-driver-app.webp",
        alt: "Driftload Driver app screens: vehicle documents, available loads and fare quote",
        body: "The other side of the same service. Drivers and truck owners use it to find loads, quote a fare and run the trip from their phone.",
        features: ["Load listing with fare quotes", "Location updates while a trip is running", "Vehicle document upload with status", "Earnings and payment history"],
    },
    {
        name: "Prime Care: patient app",
        store: "https://play.google.com/store/apps/details?id=in.co.primecares.app",
        image: "/assets/projects/prime-care-app.webp",
        alt: "Prime Care patient app screens: doctor search, home and appointments",
        body: "The patient app of the PrimeCare healthcare platform. It brings doctor search, appointments and health records into one place.",
        features: ["Doctor search by speciality and symptom", "Clinic and video appointments", "Prescriptions, lab reports and vitals", "Reminders and emergency SOS"],
    },
];

const INCLUDED = [
    {
        title: "One codebase, two platforms",
        body: "React Native runs the same app code on Android and iOS. A feature is written once, not built twice by two teams, and both apps stay in step.",
    },
    {
        title: "Screens before code",
        body: "We agree on the screens and the path a user takes through them first. Changing a sketch is quick; changing a finished feature is not.",
    },
    {
        title: "Backend and admin panel",
        body: "Most apps need a server, a database and a panel where your team manages users, orders or bookings. I can build those in the same project.",
    },
    {
        title: "The features apps usually need",
        body: "Login with a mobile number, live location and maps, push notifications, document upload, payment records, and more than one language.",
    },
    {
        title: "Store rules planned in",
        body: "Privacy forms, permissions and reviewer logins are handled while the app is being built, so they do not turn into a rejection at the end.",
    },
    {
        title: "Publishing",
        body: "I prepare the signed builds and store listing, submit the app for review, and deal with the reviewer's questions if there are any.",
    },
];

const NEEDED = [
    "What the app should do, and who will use it",
    "Whether you need Android, iOS or both",
    "One or two apps that work the way you want yours to",
    "Whether you already have a website, backend or data it must connect to",
    "The date you want to be live by",
];

const FAQ = [
    {
        q: "How much does it cost to build an app?",
        a: "There is no fixed price list, because the cost depends on the number of screens, the backend and features such as live tracking or payments. Share your details and I will send you my best offer. Store fees are separate and paid by you to the store: Google Play charges 25 USD once, and the Apple Developer Program is 99 USD per year.",
    },
    {
        q: "How long does it take?",
        a: "That depends on the same things as the cost, so I give a date with the quote and not before I have seen the requirements. Keep time for store review as well. A new personal Google Play account must also run a 14-day closed test before the app can go public.",
    },
    {
        q: "Why React Native and not two separate native apps?",
        a: "For booking, delivery, healthcare, shopping and internal business apps, one shared codebase means less work to build and less to maintain. Heavy 3D games, and apps that depend on very specialised hardware, are usually better as native apps, and I will tell you if yours is one of them.",
    },
    {
        q: "Can you turn my website into an app?",
        a: "Your app can use the same data and accounts as your website. What I do not recommend is an app that only opens the website inside it: Apple's review guidelines ask for more than a repackaged website, so an app like that is likely to be rejected.",
    },
    {
        q: "Can you only publish an app that is already built?",
        a: "Yes. Publishing is a separate service, and I do not need to have written the app. The app deployment page explains the steps, the review times and the common rejections.",
    },
];

export default function AppDevelopmentPage() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "@id": `${CANONICAL}#service`,
                name: "Android and iOS app development",
                serviceType: "Mobile app development",
                description: DESCRIPTION,
                areaServed: { "@type": "Country", name: "India" },
                provider: { "@id": "https://mohitkoli.in/#person" },
                url: CANONICAL,
            },
            {
                "@type": "FAQPage",
                "@id": `${CANONICAL}#faq`,
                mainEntity: FAQ.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: { "@type": "Answer", text: item.a },
                })),
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://mohitkoli.in" },
                    { "@type": "ListItem", position: 2, name: "Services", item: "https://mohitkoli.in/services" },
                    { "@type": "ListItem", position: 3, name: "App Development", item: CANONICAL },
                ],
            },
        ],
    };

    return (
        <div className="pt-28 pb-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6">
                    <Link href="/" className="hover:text-white">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/services" className="hover:text-white">Services</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-300">App Development</span>
                </nav>

                <p className="text-sm uppercase tracking-[0.3em] text-primary-400 mb-4">React Native · Android &amp; iOS</p>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                    Android and iOS app development, from idea to store listing
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-300">
                    I&apos;m Mohit Koli, a software developer in New Delhi. I build mobile apps in React Native and I publish
                    them too, so you do not need one person for the code and another for the stores. Three of the apps I
                    built are live on Google Play, and you can install them before you talk to me.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                        href="/#contact"
                        className="inline-flex items-center rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-500"
                    >
                        Share your app idea
                    </Link>
                    <a
                        href="mailto:info@mohitkoli.in?subject=App%20development"
                        className="inline-flex items-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 hover:border-white/40 hover:text-white"
                    >
                        info@mohitkoli.in
                    </a>
                </div>

                <h2 className="mt-16 text-3xl font-bold text-white">Apps I have built and published</h2>
                <div className="mt-8 space-y-8">
                    {APPS.map((app) => (
                        <article key={app.store} className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] md:grid-cols-2">
                            <div className="relative aspect-[25/14] md:aspect-auto md:min-h-[300px]">
                                <Image
                                    src={app.image}
                                    alt={app.alt}
                                    fill
                                    sizes="(max-width: 767px) 100vw, 640px"
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="p-6 md:p-8">
                                <h3 className="text-xl font-semibold text-white">{app.name}</h3>
                                <p className="mt-3 text-gray-400 leading-7">{app.body}</p>
                                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-7 text-gray-300">
                                    {app.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                                <a
                                    href={app.store}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${app.name} on Google Play`}
                                    className="mt-5 inline-block font-semibold text-primary-400 underline underline-offset-4 hover:text-primary-300"
                                >
                                    View on Google Play
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <h2 className="mt-16 text-3xl font-bold text-white">What app development includes</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {INCLUDED.map((item) => (
                        <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                            <p className="mt-2 text-gray-400 leading-7">{item.body}</p>
                        </article>
                    ))}
                </div>
                <p className="mt-6 leading-8 text-gray-300">
                    Already have a finished app?{" "}
                    <Link href="/services/app-deployment" className="font-semibold text-primary-400 underline underline-offset-4 hover:text-primary-300">
                        See how app publishing works
                    </Link>
                    , including review times and the rejections I see most.
                </p>

                <h2 className="mt-16 text-3xl font-bold text-white">What to send me for a quote</h2>
                <ul className="mt-8 list-disc space-y-3 pl-5 leading-8 text-gray-300">
                    {NEEDED.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

                <section className="mt-16" aria-label="Frequently asked questions">
                    <h2 className="text-3xl font-bold text-white">Frequently asked questions</h2>
                    <div className="mt-8 space-y-4">
                        {FAQ.map((item) => (
                            <div key={item.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                <h3 className="text-xl text-white">{item.q}</h3>
                                <p className="mt-2 text-gray-300 leading-8">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="mt-16 rounded-2xl border border-primary-500/30 bg-black/20 p-8">
                    <h2 className="text-2xl font-bold text-white">Have an app in mind?</h2>
                    <p className="mt-4 text-gray-300 leading-8">
                        Share your details and I will send you my best offer. A few lines about what the app should do are
                        enough to start.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-4">
                        <Link
                            href="/#contact"
                            className="inline-flex items-center rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-500"
                        >
                            Get my best offer
                        </Link>
                        <Link
                            href="/services"
                            className="inline-flex items-center rounded-xl border border-primary-500/30 px-5 py-3 text-sm font-semibold text-primary-400 hover:border-primary-500 hover:text-white"
                        >
                            All services
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
