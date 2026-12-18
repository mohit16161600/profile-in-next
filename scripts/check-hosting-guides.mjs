// Run with node scripts/check-hosting-guides.mjs after npm run build.
import { readFileSync } from "node:fs";

const read = path => readFileSync(".next/server/app/" + path, "utf8");
const slugs = [
    "best-vps-hosting-india-2026",
    "hostinger-vps-review-hindi-2026",
    "nodejs-hosting-india-2026",
    "hostinger-plans-pricing-india-2026",
    "hostinger-n8n-hosting-india-2026",
];
const sitemap = read("sitemap.xml.body");
const feed = read("feed.xml.body");
const index = read("blog.html");

function normalize(text) {
    return text.replaceAll("&#x27;", "'").replaceAll("&quot;", '"')
        .replaceAll("&amp;", "&").replace(/\s+/g, " ").trim();
}

for (const slug of slugs) {
    const url = "https://mohitkoli.in/blog/" + slug;
    const html = read("blog/" + slug + ".html");
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
        .flatMap(match => JSON.parse(match[1]))
        .flatMap(node => node["@graph"] ?? node);
    const questions = schema.find(node => node["@type"] === "FAQPage")?.mainEntity ?? [];
    const article = schema.find(node => node.dateModified);
    const day = article?.dateModified.slice(0, 10);
    const content = html.replace(/<script.*?<\/script>/gs, "").replaceAll("<!-- -->", "");
    const visible = normalize(content.replace(/<[^>]+>/g, " "));
    const links = [...content.matchAll(/href="(\/blog\/[^"?#]+)(?:#[^"]*)?"/g)];
    const entry = sitemap.split("<loc>" + url + "</loc>")[1]?.split("</url>")[0];
    const item = feed.split("<link>" + url + "</link>")[1]?.split("</item>")[0];
    const checks = {
        blogIndex: index.includes('href="/blog/' + slug + '"'),
        sitemapDate: entry?.includes("<lastmod>" + day + "</lastmod>"),
        feedDate: item?.includes("<pubDate>" + new Date(day).toUTCString() + "</pubDate>"),
        canonical: content.includes('rel="canonical" href="' + url + '"'),
        robots: content.includes('name="robots" content="index, follow"'),
        title: article && normalize(content).includes("<title>" + article.headline + "</title>"),
        h1: content.match(/<h1\b/g)?.length === 1,
        dates: article && article.datePublished <= article.dateModified,
        faqCount: questions.length > 0 && questions.length === content.match(/<details\b/g)?.length,
        faqText: questions.every(q => visible.includes(normalize(q.name)) &&
            visible.includes(normalize(q.acceptedAnswer.text))),
        blogLinks: links.every(([, path]) => sitemap.includes("<loc>https://mohitkoli.in" + path + "</loc>")),
        anchors: [...content.matchAll(/href="#([^"]+)"/g)].every(([, id]) => content.includes('id="' + id + '"')),
    };
    const failures = Object.keys(checks).filter(key => !checks[key]);
    if (failures.length) process.exitCode = 1;
    console.log(slug, questions.length, "FAQs", failures.length ? failures : "OK");
}
