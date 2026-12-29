import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RelatedPosts from "@/components/RelatedPosts";

export const metadata: Metadata = {
  title: "50 Viral ChatGPT Image Prompts Everyone Uses in 2026",
  description:
    "Copy 50 viral ChatGPT image prompts for 2026 — memory caricature, pet-to-human, anti-AI film look and double-exposure edits. Free copy-paste list.",
  // Keyword tiers. Meta keywords do not rank on their own — this exists so the page has
  // one explicit PRIMARY term, which the title, H1 and intro are then written around.
    keywords: [
        // PRIMARY
        "viral chatgpt image prompts",

        // SECONDARY — H2s and body
        "chatgpt image prompts 2026", "trending ai photo prompts", "chatgpt action figure prompt",
        "polaroid ai prompt chatgpt", "caricature chatgpt prompt", "chatgpt dalle prompts list",
        "toy figure ai prompt",

        // LONG-TAIL — FAQ and specific sections
        "best chatgpt image prompts copy paste", "ai photo trend prompts 2026",
    ],
  alternates: {
    canonical: "https://mohitkoli.in/blog/viral-chatgpt-image-prompts-2026",
  },
  openGraph: {
    title: "50 Viral ChatGPT Image Prompts Everyone Uses in 2026",
    description:
      "Copy 50 viral ChatGPT image prompts for 2026 — memory caricature, pet-to-human, anti-AI film look and double-exposure edits. Free copy-paste list. Beginner-friendly formula + free prompt list.",
    url: "https://mohitkoli.in/blog/viral-chatgpt-image-prompts-2026",
    type: "article",
    images: ["/assets/blog/viral-chatgpt-image-prompts-2026.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "50 Viral ChatGPT Image Prompts Everyone Uses in 2026",
    description:
      "Copy 50 viral ChatGPT image prompts for 2026 — memory caricature, pet-to-human, anti-AI film look and double-exposure edits. Free copy-paste list. Beginner-friendly formula + free prompt list.",
    images: ["/assets/blog/viral-chatgpt-image-prompts-2026.png"],
  },
};

export default function ViralChatGPTImagePrompts2026() {
  const faqData = [
    {
      question: "Can free ChatGPT users generate images?",
      answer:
        "Yes, free users get limited image generations per day in 2026; heavy use may require ChatGPT Go or Plus to avoid hitting caps.",
    },
    {
      question: "Do these prompts work with other AI tools?",
      answer:
        "Most work in Gemini, Grok, and other image models with light edits, since they rely on a universal subject-style-lighting-background formula.",
    },
    {
      question: "Why does ChatGPT refuse some image prompts?",
      answer:
        "It blocks prompts featuring real celebrities, copyrighted characters, or unsafe content. Replace them with original or generic subjects.",
    },
    {
      question: "How do I get a consistent face across edits?",
      answer:
        "Upload a clear reference photo and ask ChatGPT to keep the same face, then describe only the style change you want.",
    },
    {
      question: "What image size should I request?",
      answer:
        "Ask for the aspect ratio you need: 1:1 for Instagram posts, 9:16 for stories and reels, 16:9 for thumbnails.",
    },
    {
      question: "Are AI-generated images watermarked?",
      answer:
        "Yes, ChatGPT images include C2PA metadata identifying them as AI-generated, which some platforms read automatically.",
    },
    {
      question: "Can I sell or post these images commercially?",
      answer:
        "OpenAI grants users rights to images they create, but avoid recognizable people, brands, and trademarks to stay safe commercially.",
    },
    {
      question: "Why do my results look low quality?",
      answer:
        "Vague prompts cause generic output. Add specific lighting, lens, mood, and background details for a sharper, trendier look.",
    },
    {
      question: "What is ChatGPT Images 2.0 and do I need it for these prompts?",
      answer:
        "ChatGPT Images 2.0, powered by the gpt-image-2 model, launched on 21 April 2026 and is available on every ChatGPT plan including free. OpenAI lists 2K output, nine aspect ratios and improved text rendering, and it is the first OpenAI image model with reasoning built into the architecture. OpenAI then released ChatGPT Images 2.5 on 8 September 2026, which is now the current model: it preserves the subject of a reference photo more faithfully, follows edits more reliably across several turns, and generates up to 50% faster than 2.0. Every prompt here works on both, and photo-edit prompts benefit most from 2.5.",
    },
    {
      question: "How does the ‘based on everything you know about me’ prompt work?",
      answer:
        "It leans on ChatGPT’s saved memory of your past chats rather than on an uploaded photo, so the model draws on what it has recorded about your interests and habits. Results vary wildly between accounts, which is exactly why the trend spread. If your memory is switched off or newly cleared, the output will be generic — that is the setting to check first, not the prompt.",
    },
    {
      question: "Why do some people want their AI images to look worse?",
      answer:
        "Because polished AI output has become instantly recognisable, and recognisable means scroll-past. The anti-AI look deliberately adds film grain, flash blowout, slight motion blur and imperfect framing so an image reads as a real photo someone took. It is the fastest-growing prompt style of 2026 for exactly that reason.",
    },
    {
      question: "Is there a newer ChatGPT image model than Images 2.5?",
      answer:
        "Not as of December 2026. ChatGPT Images 2.5, released on 8 September 2026, is still the current image model on every plan, including free. Custom GPTs were retired on 11 December 2026, so run these prompts in a normal ChatGPT chat rather than through an image-generator GPT.",
    },
    {
      question: "How many images can I generate per day?",
      answer:
        "OpenAI does not publish a fixed public number and the caps move with demand, so treat any specific figure you read as unverified. Free accounts hit limits fastest, and paid tiers get more headroom. If generations start failing or queueing, you have reached your cap — waiting for the window to reset is the only fix.",
    },
  ];

  const keyTakeaways = [
    "Viral image prompts share one formula: subject, style, lighting, background, and aspect ratio.",
    "All 50 prompts are copy-paste ready and grouped by trend so you can remix quickly.",
    "ChatGPT Images 2.0 (gpt-image-2) landed on 21 April 2026, and Images 2.5 followed on 8 September 2026 as the current model — both available on every plan, including free.",
    "Upload a reference photo to keep a consistent face across different styles.",
    "Free ChatGPT users can generate images but may hit daily limits during heavy use.",
    "Avoid celebrities and copyrighted characters so prompts are not refused or risky to post.",
  ];

  const canonical = "https://mohitkoli.in/blog/viral-chatgpt-image-prompts-2026";

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "50 Viral ChatGPT Image Prompts Everyone Uses in 2026",
    description:
      "Copy 50 viral ChatGPT image prompts for 2026 — memory caricature, pet-to-human, anti-AI film look and double-exposure edits. Free copy-paste list. Beginner-friendly formula + free prompt list.",
    image: "https://mohitkoli.in/assets/blog/viral-chatgpt-image-prompts-2026.png",
    datePublished: "2026-06-16",
    dateModified: "2026-12-23",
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
      logo: {
        "@type": "ImageObject",
        url: "https://mohitkoli.in/assets/mohit-koli-profile-photo.jpg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    keywords:
      "viral chatgpt image prompts, chatgpt image prompts 2026, trending ai photo prompts, chatgpt action figure prompt, polaroid ai prompt chatgpt, caricature chatgpt prompt, best chatgpt image prompts copy paste, ai photo trend prompts 2026, chatgpt dalle prompts list, toy figure ai prompt",
    articleSection: "AI Tips",
    inLanguage: "en-IN",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://mohitkoli.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://mohitkoli.in/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "50 Viral ChatGPT Image Prompts Everyone Uses in 2026",
        item: canonical,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="pt-28 pb-20 bg-[#040404] text-white">
      {/* BlogPosting JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {/* BreadcrumbList JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb nav */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-cyan-400 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-cyan-400 transition">
            Blog
          </Link>
          <span>/</span>
          <span className="text-gray-300">Viral ChatGPT Image Prompts</span>
        </nav>

        <header className="mb-10 text-center">
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-sm font-semibold">
            Prompts
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
            50 Viral ChatGPT Image Prompts
          </h1>
          <div className="flex items-center justify-center gap-4 text-gray-400 text-sm mb-8">
            <span>By Mohit Koli</span>
            <span>•</span>
            <span>June 16, 2026</span>
            <span>•</span>
            <span>Updated 23 December 2026</span>
            <span>•</span>
            <span>14 min read</span>
          </div>
        </header>

        <div className="relative w-full aspect-[1200/630] mb-12 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10">
          <Image
            src="/assets/blog/viral-chatgpt-image-prompts-2026.svg"
            alt="50 Viral ChatGPT Image Prompts Everyone Uses in 2026"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        <section className="prose prose-invert max-w-none">
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Every few weeks a new AI photo trend floods your feed: tiny action
            figures in blister packs, faded Polaroids of you and a celebrity,
            big-headed caricatures, and dreamy time-travel portraits. The secret
            behind almost all of them is a handful of repeatable{" "}
            <strong>ChatGPT image prompts</strong>. This guide hands you 30 of the
            most viral, copy-paste-ready prompts for 2026, plus a simple formula
            so you can remix any trend in seconds.
          </p>

          {/* Key Takeaways */}
          <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border-l-4 border-cyan-500 p-6 my-8 rounded-r-2xl">
            <h2 className="text-2xl font-bold mb-4 text-cyan-300">
              Key Takeaways
            </h2>
            <ul className="list-disc pl-6 text-gray-200 space-y-2">
              {keyTakeaways.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Table of Contents */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10 backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-4 text-cyan-400">
              Table of Contents
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-300">
              <li>
                <a href="#why-image-prompts-go-viral" className="hover:text-cyan-400 transition">
                  → Why These Image Prompts Go Viral
                </a>
              </li>
              <li>
                <a href="#how-to-use-them" className="hover:text-cyan-400 transition">
                  → How to Use These Prompts in ChatGPT
                </a>
              </li>
              <li>
                <a href="#the-prompt-formula" className="hover:text-cyan-400 transition">
                  → The Subject-Style-Lighting-Background-Ratio Formula
                </a>
              </li>
              <li>
                <a href="#action-figure-toy-prompts" className="hover:text-cyan-400 transition">
                  → Action Figure &amp; Toy Prompts
                </a>
              </li>
              <li>
                <a href="#polaroid-retro-prompts" className="hover:text-cyan-400 transition">
                  → Polaroid &amp; Retro Prompts
                </a>
              </li>
              <li>
                <a href="#caricature-cartoon-prompts" className="hover:text-cyan-400 transition">
                  → Caricature &amp; Cartoon Prompts
                </a>
              </li>
              <li>
                <a href="#time-travel-cinematic-prompts" className="hover:text-cyan-400 transition">
                  → Time-Travel &amp; Cinematic Prompts
                </a>
              </li>
              <li>
                <a href="#whats-new-images-2" className="hover:text-cyan-400 transition">
                  → What Changed in 2026: ChatGPT Images 2.0
                </a>
              </li>
              <li>
                <a href="#memory-personality-prompts" className="hover:text-cyan-400 transition">
                  → Memory &amp; Personality Prompts (New)
                </a>
              </li>
              <li>
                <a href="#pet-transformation-prompts" className="hover:text-cyan-400 transition">
                  → Pet &amp; Animal Transformations (New)
                </a>
              </li>
              <li>
                <a href="#anti-ai-look-prompts" className="hover:text-cyan-400 transition">
                  → The Anti-AI Look (New)
                </a>
              </li>
              <li>
                <a href="#poster-double-exposure-prompts" className="hover:text-cyan-400 transition">
                  → Poster, Double-Exposure &amp; Miniature (New)
                </a>
              </li>
              <li>
                <a href="#tips-better-results" className="hover:text-cyan-400 transition">
                  → Tips for Sharper, On-Trend Results
                </a>
              </li>
              <li>
                <a href="#common-mistakes" className="hover:text-cyan-400 transition">
                  → Common Mistakes to Avoid
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-cyan-400 transition">
                  → FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Section 1 */}
          <h2 id="why-image-prompts-go-viral" className="text-3xl font-bold mt-12 mb-6">
            Why These Image Prompts Go Viral
          </h2>
          <p className="text-gray-300 mb-6">
            Viral AI photo trends are not random luck. They spread because they
            are <strong>instantly recognizable</strong>, deeply personal, and
            extremely easy to copy. When someone turns themselves into a boxed
            action figure or a 90s Polaroid, your brain immediately wants to try
            the same thing with your own face. That &quot;I could do that in 30
            seconds&quot; feeling is the engine of every trend.
          </p>
          <p className="text-gray-300 mb-6">
            In 2026, ChatGPT&apos;s built-in image model makes this easier than
            ever. You no longer need to learn a separate tool or fiddle with
            sliders. You upload a photo, paste a prompt, and get a share-ready
            image. The prompts that win on Instagram, TikTok, and Pinterest tend
            to share three things:
          </p>
          <ul className="list-disc pl-6 text-gray-300 space-y-3 mb-8">
            <li>
              <strong>A strong, single concept</strong> — &quot;action figure,&quot;
              &quot;Polaroid,&quot; or &quot;caricature&quot; is easy to say and
              easy to picture.
            </li>
            <li>
              <strong>A personal hook</strong> — it features <em>you</em>, your
              pet, or someone you love, so it feels custom-made.
            </li>
            <li>
              <strong>A clean, repeatable format</strong> — the same prompt works
              for thousands of people with only the photo changed.
            </li>
          </ul>
          <div className="bg-gradient-to-r from-cyan-600/20 to-indigo-600/20 border-l-4 border-cyan-500 p-6 my-8 rounded-r-2xl">
            <h3 className="text-xl font-bold mb-2">Quick tip</h3>
            <p className="text-gray-200 italic">
              Trends move fast. The best way to stay ahead is not to memorize
              prompts, but to learn the formula in the next section so you can
              build a fresh prompt the moment a new trend appears. If you also
              want curated, ready-made text prompts, see my{" "}
              <Link href="/blog/best-chatgpt-prompts-2026" className="text-cyan-300 underline not-italic">
                best ChatGPT prompts for 2026
              </Link>
              .
            </p>
          </div>

          {/* Section 2 */}
          <h2 id="how-to-use-them" className="text-3xl font-bold mt-12 mb-6">
            How to Use These Prompts in ChatGPT
          </h2>
          <p className="text-gray-300 mb-6">
            You do not need any special plan to start. If you are brand new to the
            tool, my{" "}
            <Link href="/blog/how-to-use-chatgpt-beginners-2026" className="text-cyan-300 underline">
              ChatGPT beginner&apos;s guide
            </Link>{" "}
            walks through the basics. Here is the exact workflow for image prompts:
          </p>
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-white/10 mb-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
                  1
                </div>
                <p className="text-gray-300">
                  Open ChatGPT and start a new chat. On mobile, tap the photo or
                  attachment icon.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                  2
                </div>
                <p className="text-gray-300">
                  Upload a clear, well-lit photo of your subject if the prompt is
                  a &quot;turn me into&quot; edit.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
                  3
                </div>
                <p className="text-gray-300">
                  Paste one of the prompts below, then add your aspect ratio
                  (1:1, 9:16, or 16:9).
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
                  4
                </div>
                <p className="text-gray-300">
                  Generate, then refine with short follow-ups like &quot;make the
                  lighting warmer&quot; or &quot;keep the same face.&quot;
                </p>
              </div>
            </div>
          </div>
          <p className="text-gray-300 mb-6">
            Free accounts can create images but may hit a daily cap during heavy
            use. If you generate a lot, ChatGPT Go or Plus removes most of the
            friction. Curious what Google&apos;s image model can do with the same idea? See my{" "}
            <Link href="/blog/nano-banana-saree-trend-prompts-2026" className="text-cyan-300 underline">
              Nano Banana saree trend prompts
            </Link>{" "}
            walkthrough.
          </p>

          {/* Section 3 - Formula */}
          <h2 id="the-prompt-formula" className="text-3xl font-bold mt-12 mb-6">
            The Subject-Style-Lighting-Background-Ratio Formula
          </h2>
          <p className="text-gray-300 mb-6">
            Memorize one formula and you can recreate or remix any trend. Every
            strong image prompt answers five questions in order:
          </p>
          <div className="overflow-x-auto mb-10 border border-white/10 rounded-2xl">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-4 font-bold text-white">Element</th>
                  <th className="p-4 font-bold text-white">What it answers</th>
                  <th className="p-4 font-bold text-white">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-4 font-semibold text-cyan-300">Subject</td>
                  <td className="p-4">Who or what is in the image</td>
                  <td className="p-4">The person in my photo</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-cyan-300">Style</td>
                  <td className="p-4">The look or art direction</td>
                  <td className="p-4">Boxed action figure, vinyl toy</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-cyan-300">Lighting</td>
                  <td className="p-4">Mood and light source</td>
                  <td className="p-4">Soft studio light, golden hour</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-cyan-300">Background</td>
                  <td className="p-4">Scene behind the subject</td>
                  <td className="p-4">Plain gray, neon city street</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-cyan-300">Ratio</td>
                  <td className="p-4">Output shape</td>
                  <td className="p-4">1:1, 9:16, or 16:9</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-300 mb-6">
            Put together, a finished prompt reads like a sentence:{" "}
            <strong>
              &quot;Turn the person in my photo into a collectible action figure
              (subject + style), lit with soft studio light (lighting), inside a
              blister-pack box on a plain gray background (background), 1:1
              (ratio).&quot;
            </strong>{" "}
            Swap any one element and you have a brand-new image. Keep this in your
            notes and you will never run out of ideas.
          </p>

          {/* Section 4 - Action figure */}
          <h2 id="action-figure-toy-prompts" className="text-3xl font-bold mt-12 mb-6">
            Action Figure &amp; Toy Prompts
          </h2>
          <p className="text-gray-300 mb-6">
            The boxed-figure trend refuses to die because it is endlessly
            customizable. Add your own accessories, job, or hobby to make it feel
            personal. Upload a clear photo first, then paste any of these.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">1. Classic action figure</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn the person in my photo into a realistic collectible action
                figure sealed in a blister-pack box, with my name on the header
                card, soft studio lighting, plain gray background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">2. Job-themed figure</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make me into a toy figure with accessories that match my job (a
                laptop, coffee, and headphones), packaged in a retail box, clean
                product lighting, white background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">3. Vinyl chibi toy</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a cute vinyl chibi toy with a big head and small
                body, glossy plastic finish, soft pastel studio lighting, simple
                background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">4. LEGO-style minifigure (generic)</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a generic plastic brick minifigure with a printed
                outfit and simple face, bright even lighting, plain backdrop,
                1:1. Do not use any branded logos.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">5. Diorama scene figure</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Place a small action figure of me inside a detailed tabletop
                diorama of my favorite hobby, cinematic side lighting, shallow
                depth of field, 16:9.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">6. Plush toy version</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a soft plush toy with stitched details and button
                eyes, cozy warm lighting, on a knitted blanket background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">7. Pet action figure</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn my pet into a boxed collectible figure with a fun name and
                accessories, bright product lighting, pastel background, 1:1.
              </p>
            </div>
          </div>

          {/* Section 5 - Polaroid */}
          <h2 id="polaroid-retro-prompts" className="text-3xl font-bold mt-12 mb-6">
            Polaroid &amp; Retro Prompts
          </h2>
          <p className="text-gray-300 mb-6">
            Faded film, slight blur, and a white border make any photo feel
            nostalgic. These prompts are great for couples, friends, and
            throwback aesthetics. Keep subjects original or fictional to avoid
            refusals.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">8. Classic Polaroid look</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make my photo look like a vintage Polaroid with a white border,
                slight film grain, warm faded colors, soft flash lighting, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">9. 90s disposable camera</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Recreate my photo as a candid 90s disposable-camera snapshot,
                direct on-camera flash, slight motion blur, date stamp in the
                corner, 4:3.
              </p>
            </div>
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">10. Retro film couple shot</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn the two people in my photo into a cozy retro film portrait,
                warm golden tones, soft grain, indoor lamp lighting, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">11. Old yearbook photo</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make me into a vintage 1980s yearbook portrait with a marbled
                blue studio backdrop, soft key light, retro styling, 3:4.
              </p>
            </div>
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">12. Sepia heritage portrait</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Convert my photo into an old sepia heritage portrait with subtle
                cracks and aged paper texture, soft window light, neutral
                background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-blue-400/20 rounded-2xl p-5">
              <p className="text-blue-300 font-bold mb-2">13. Polaroid wall collage</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Arrange several Polaroid-style versions of my photo as a taped
                wall collage with handwritten captions, soft daylight, 16:9.
              </p>
            </div>
          </div>

          {/* Section 6 - Caricature */}
          <h2 id="caricature-cartoon-prompts" className="text-3xl font-bold mt-12 mb-6">
            Caricature &amp; Cartoon Prompts
          </h2>
          <p className="text-gray-300 mb-6">
            Exaggerated features and bold colors make caricatures perfect profile
            pictures and gifts. Ask ChatGPT to keep your key features
            recognizable so the result still looks like you.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">14. Friendly caricature</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a friendly caricature with a slightly larger head
                and a big smile, keep my features recognizable, bright flat
                lighting, simple colorful background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">15. 3D animated movie style</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a 3D animated character in a modern family-film
                style, soft rounded features, warm cinematic lighting, blurred
                background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">16. Comic book hero</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Draw me as a comic-book hero with bold ink outlines and halftone
                shading, dramatic rim lighting, action background with motion
                lines, 2:3. No existing characters.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">17. Watercolor portrait</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn my photo into a soft watercolor portrait with loose brush
                strokes and pastel washes, gentle natural light, paper texture
                background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">18. Pop-art poster</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make me into a bold pop-art poster with high-contrast colors and
                dot patterns, flat graphic lighting, bright duotone background,
                1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">19. Anime-style avatar</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a clean anime-style avatar with expressive eyes and
                soft cel shading, gentle key light, simple gradient background,
                1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-indigo-400/20 rounded-2xl p-5">
              <p className="text-indigo-300 font-bold mb-2">20. Pencil sketch</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Convert my photo into a detailed graphite pencil sketch with soft
                shading and visible strokes, neutral lighting, white paper
                background, 4:5.
              </p>
            </div>
          </div>

          {/* Section 7 - Time travel */}
          <h2 id="time-travel-cinematic-prompts" className="text-3xl font-bold mt-12 mb-6">
            Time-Travel &amp; Cinematic Prompts
          </h2>
          <p className="text-gray-300 mb-6">
            These prompts drop you into another era or a movie still. They are
            some of the most-shared edits of 2026 because the storytelling feels
            cinematic. Add a decade and a mood for the best results.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">21. 1950s diner scene</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Place me in a 1950s American diner with period clothing and
                styling, warm neon and tungsten lighting, retro booth background,
                cinematic 16:9.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">22. 1980s synthwave</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into an 80s synthwave portrait with neon pink and blue
                lighting, retro outfit, grid-and-sunset background, slight VHS
                grain, 16:9.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">23. Future cyberpunk city</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Place me in a futuristic cyberpunk city at night, sleek
                techwear, glowing neon signs, moody rim lighting, rain-soaked
                street background, 9:16.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">24. Old-Hollywood glamour</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a black-and-white old-Hollywood glamour portrait,
                dramatic studio key light with soft shadows, classic backdrop,
                3:4.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">25. Renaissance painting</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Paint me as a Renaissance oil portrait with rich textures and
                warm chiaroscuro lighting, dark muted background, ornate framing,
                4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">26. Movie poster still</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make me the hero of a dramatic movie poster, cinematic color
                grade, strong backlight and lens flare, epic landscape
                background, leave space at the top for a title, 2:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">27. Astronaut portrait</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into an astronaut floating in space, realistic suit
                reflections, soft cosmic lighting, Earth and stars background,
                1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">28. Fantasy adventurer</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn me into a fantasy adventurer with detailed armor and a cloak,
                moody torchlight, misty forest background, cinematic 2:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">29. Golden-hour magazine cover</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make me a stylish magazine-cover portrait at golden hour, warm
                rim light, blurred city background, leave room for cover text,
                3:4.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">30. Double-exposure dream</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Create a double-exposure portrait of me blended with a mountain
                landscape, soft balanced lighting, dark minimal background, 4:5.
              </p>
            </div>
          </div>

          <p className="text-gray-300 mb-6">
            Want a region-specific viral idea? My{" "}
            <Link href="/blog/nano-banana-saree-trend-prompts-2026" className="text-cyan-300 underline">
              Nano Banana saree trend prompts
            </Link>{" "}
            guide uses the exact same formula for a different aesthetic.
          </p>

          {/* What changed in 2026 */}
          <h2 id="whats-new-images-2" className="text-3xl font-bold mt-12 mb-6">
            What Changed in 2026: ChatGPT Images 2.0
          </h2>
          <p className="text-gray-300 mb-4">
            OpenAI released <strong className="text-white">ChatGPT Images 2.0</strong> on
            21 April 2026, running on the <strong className="text-white">gpt-image-2</strong> model.
            It is available on every ChatGPT plan, free included, so you do not need a paid
            tier to run anything on this page.
          </p>
          <p className="text-gray-300 mb-4">
            Three changes matter for the prompts below. Output goes up to 2K, there are nine
            aspect ratios instead of a handful, and text rendering improved sharply — which is
            why packaging, poster and album-cover prompts suddenly started working in 2026
            after years of producing garbled lettering. It is also the first OpenAI image model
            with reasoning built into the architecture, so longer, more specific prompts are
            handled better than they used to be.
          </p>
          <p className="text-gray-300 mb-4">
            <strong className="text-white">Update, 8 September 2026:</strong> OpenAI released{" "}
            <strong className="text-white">ChatGPT Images 2.5</strong>, now the current model in
            ChatGPT. For the photo-edit prompts on this page it matters most in two ways: it keeps
            the person in your reference photo looking like themselves more reliably, and it holds
            onto earlier instructions when you refine an image over several turns. OpenAI also says
            generation is up to 50% faster than Images 2.0.
          </p>
          <p className="text-gray-300 mb-4">
            <strong className="text-white">Status, December 2026:</strong> Images 2.5 is still the
            current ChatGPT image model — OpenAI has not released a newer one since September. Two
            Images 2.5 extras help with the prompts on this page: ready-made Templates (Images &gt;
            Templates) and, on mobile, a Sketch tool (type @ and select Sketch) that turns a rough
            drawing into an image. One more change: custom GPTs were retired on 11 December 2026, so
            if you used an &quot;image generator&quot; GPT, paste these prompts into a normal chat instead
            — they work the same there.
          </p>
          <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-2xl p-5 mb-10">
            <p className="text-cyan-300 font-bold mb-2">Quick tip</p>
            <p className="text-gray-300">
              If a prompt with words in the image still comes out misspelled, put the exact
              text in quotes and say where it goes — for example: the words &quot;LIMITED
              EDITION&quot; printed across the top of the box.
            </p>
          </div>

          {/* Section 7b - Memory & personality */}
          <h2 id="memory-personality-prompts" className="text-3xl font-bold mt-12 mb-6">
            Memory &amp; Personality Prompts (New in 2026)
          </h2>
          <p className="text-gray-300 mb-4">
            This is the biggest new category of 2026, and it works differently from everything
            above: it uses no uploaded photo at all. Instead it draws on ChatGPT&apos;s saved
            memory of your past conversations, so two people running the identical prompt get
            completely different images. That unpredictability is exactly why it spread.
          </p>
          <p className="text-gray-300 mb-6">
            One requirement: memory has to be switched on and have something in it. If yours is
            off or recently cleared, you will get a generic result and assume the prompt is
            broken. Check Settings before you blame the wording.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">31. Caricature from memory</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Create a caricature of me based on everything you know about me from our conversations, exaggerated features, warm humorous tone, clean studio background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">32. How you see me</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Generate a single image that represents how you see me based on our chat history, symbolic rather than literal, soft cinematic lighting, muted colour palette, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">33. My personality as a room</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Design a room that represents my personality based on what you know about me, isometric view, warm practical lighting, detailed props that reflect my interests, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">34. My year in one frame</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Create a single illustrated scene summarising my year based on our conversations, storybook style, golden-hour lighting, layered background details, 16:9.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">35. Me as a product box</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Design retail packaging for a product version of me based on my personality, with the words &quot;LIMITED EDITION&quot; across the top, bright studio lighting, plain white background, 4:5.
              </p>
            </div>
          </div>

          {/* Section 7c - Pet transformations */}
          <h2 id="pet-transformation-prompts" className="text-3xl font-bold mt-12 mb-6">
            Pet &amp; Animal Transformations (New in 2026)
          </h2>
          <p className="text-gray-300 mb-6">
            Pet-to-human edits took over Reddit and Threads through 2026. Upload a clear,
            well-lit photo of your pet — front-facing works best — and let the model translate
            personality rather than just features. The results are often unsettling, which is
            most of the appeal.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">36. Pet as a human</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Reimagine the pet in this photo as a human being, keeping their exact personality, colouring and expression, natural soft lighting, plain neutral background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">37. Pet corporate headshot</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn my pet into a professional corporate headshot wearing a blazer, soft key light with subtle rim light, blurred office background, 1:1.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">38. Pet action figure</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn my pet into a boxed collectible action figure with accessories, the pet name printed on the packaging, bright product-shot lighting, plain white background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">39. Owner and pet as a duo</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Create a portrait of me and my pet as a matching duo in the same outfit and pose, warm cinematic lighting, simple studio background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">40. Me as my pet&apos;s species</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Reimagine me as the same species as my pet, keeping my hairstyle and expression recognisable, natural daylight, plain background, 1:1.
              </p>
            </div>
          </div>

          {/* Section 7d - Anti-AI look */}
          <h2 id="anti-ai-look-prompts" className="text-3xl font-bold mt-12 mb-6">
            The Anti-AI Look (New in 2026)
          </h2>
          <p className="text-gray-300 mb-4">
            The fastest-growing prompt style of 2026 is the one that tries to look worse.
            Polished AI output has become instantly recognisable, and recognisable means people
            scroll past it. So the trend inverted: film grain, flash blowout, slight motion
            blur, imperfect framing.
          </p>
          <p className="text-gray-300 mb-6">
            The trick is to name a specific camera failure rather than asking for
            &quot;realistic&quot;. Realism is vague; a blown-out on-camera flash is not.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">41. 35mm film grain</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make this look like a candid 35mm film photograph, visible grain, slightly muted colours, natural window light, imperfect framing, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">42. Disposable camera night out</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Recreate this as a disposable camera photo at a party, harsh direct flash, blown-out highlights, slight red-eye, dark cluttered background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">43. Casual phone snapshot</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Make this look like an unposed photo taken quickly on a phone, slightly crooked angle, ordinary indoor lighting, mundane background, 4:5.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">44. Early-2000s digital camera</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Recreate this as an early-2000s compact digital camera photo, slight over-sharpening, date stamp in the corner, flat on-camera flash, 4:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">45. Slightly imperfect portrait</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                A natural portrait of me with soft focus falloff, visible skin texture, no retouching, overcast daylight, plain wall background, 4:5.
              </p>
            </div>
          </div>

          {/* Section 7e - Poster, double exposure, miniature */}
          <h2 id="poster-double-exposure-prompts" className="text-3xl font-bold mt-12 mb-6">
            Poster, Double-Exposure &amp; Miniature (New in 2026)
          </h2>
          <p className="text-gray-300 mb-6">
            These are the prompts that improved most when text rendering got better. All of
            them put words in the image, so quote the exact wording you want and say where it
            sits in the frame.
          </p>
          <div className="space-y-4 mb-10">
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">46. Double-exposure travel poster</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                A double exposure of my silhouette layered with the landmarks of Jaipur, vintage travel poster style, limited warm colour palette, city name printed along the bottom, 2:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">47. Vintage travel poster</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Turn this photo into a 1960s screen-printed travel poster, flat bold colours, grainy print texture, destination name in retro type across the top, 2:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">48. Tilt-shift miniature world</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Recreate this scene as a miniature diorama with tilt-shift blur, bright saturated colours, tiny handcrafted props, shallow depth of field, 16:9.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">49. Movie poster</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Design a cinematic movie poster starring me, dramatic low-key lighting with a strong rim light, title text at the bottom and a credits block underneath, 2:3.
              </p>
            </div>
            <div className="bg-black/60 border border-cyan-400/20 rounded-2xl p-5">
              <p className="text-cyan-300 font-bold mb-2">50. Album cover</p>
              <p className="text-gray-300 font-mono text-sm leading-relaxed">
                Design an album cover featuring me, moody single-source lighting, textured film grain, the album title in clean sans-serif type in the lower third, 1:1.
              </p>
            </div>
          </div>

          {/* Section 8 - Tips */}
          <h2 id="tips-better-results" className="text-3xl font-bold mt-12 mb-6">
            Tips for Sharper, On-Trend Results
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <p className="font-bold text-cyan-400 mb-2">Use a clean reference photo</p>
              <p className="text-sm text-gray-400">
                Good lighting and a clear face in your source photo do more for
                quality than any clever wording.
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <p className="font-bold text-blue-400 mb-2">Lock the face</p>
              <p className="text-sm text-gray-400">
                Add &quot;keep the same face and identity&quot; so the edit still
                looks like you across different styles.
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <p className="font-bold text-indigo-400 mb-2">Name your aspect ratio</p>
              <p className="text-sm text-gray-400">
                Always end with 1:1 for posts, 9:16 for reels and stories, or
                16:9 for thumbnails.
              </p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <p className="font-bold text-cyan-400 mb-2">Refine in small steps</p>
              <p className="text-sm text-gray-400">
                Change one thing at a time: lighting, then background, then pose.
                Big rewrites lose what was working.
              </p>
            </div>
          </div>
          <p className="text-gray-300 mb-6">
            If you want to push further into AI tooling beyond images, my{" "}
            <Link href="/blog/top-25-free-ai-tools-2026" className="text-cyan-300 underline">
              top 25 free AI tools for 2026
            </Link>{" "}
            list covers editors, upscalers, and background removers that pair well
            with these prompts.
          </p>

          {/* Section 9 - Mistakes */}
          <h2 id="common-mistakes" className="text-3xl font-bold mt-12 mb-6">
            Common Mistakes to Avoid
          </h2>
          <ul className="list-disc pl-6 text-gray-300 space-y-3 mb-8">
            <li>
              <strong>Naming real celebrities or brands.</strong> ChatGPT will
              refuse prompts featuring real people or trademarked characters. Use
              &quot;a person&quot; or original concepts instead.
            </li>
            <li>
              <strong>Vague, one-line prompts.</strong> &quot;Make me cool&quot;
              gives generic results. Fill in all five formula elements.
            </li>
            <li>
              <strong>Forgetting the aspect ratio.</strong> Without it you get a
              default crop that may not fit the platform you are posting to.
            </li>
            <li>
              <strong>Over-editing in one go.</strong> Stacking ten changes into a
              single follow-up confuses the model. Iterate slowly.
            </li>
            <li>
              <strong>Ignoring the AI label.</strong> ChatGPT images carry C2PA
              metadata marking them as AI-generated, so disclose when a platform
              asks.
            </li>
          </ul>

          {/* FAQ */}
          <h2 id="faqs" className="text-3xl font-bold mt-12 mb-10 border-t border-white/10 pt-10">
            FAQs
          </h2>
          <div className="space-y-6 mb-12">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl"
              >
                <h3 className="text-lg font-bold mb-3 text-cyan-300">
                  Q: {faq.question}
                </h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-cyan-600 to-indigo-700 p-8 rounded-3xl text-center mb-12 shadow-xl shadow-blue-500/20">
            <h2 className="text-3xl font-bold mb-4 text-white">
              Need a Custom AI Workflow or Website?
            </h2>
            <p className="text-cyan-100 mb-8 text-lg">
              I help creators and businesses build AI-powered tools, automations,
              and fast websites. Let&apos;s turn a trend into a product.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/services"
                className="bg-white text-indigo-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg"
              >
                View Services
              </Link>
              <Link
                href="/#contact"
                className="bg-indigo-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-900 transition border border-cyan-400/30"
              >
                Get in Touch
              </Link>
              <Link
                href="/blog"
                className="bg-white/10 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition border border-white/20"
              >
                More Guides
              </Link>
            </div>
          </div>
        </section>

        <footer className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Mohit Koli - Senior Full Stack Developer &amp; AI Strategist</p>
          <div className="mt-2 flex justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-cyan-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-400">
              Terms of Service
            </Link>
          </div>
        </footer>
          <RelatedPosts slug="viral-chatgpt-image-prompts-2026" />
      </article>
    </main>
  );
}
