import { MetadataRoute } from 'next';
import { BLOG_POSTS, postDateUtc } from '@/data/posts';

export const revalidate = 86400;

const baseUrl = 'https://mohitkoli.in';

// Stable <lastmod> anchors. Bump these ONLY when the underlying page content
// actually changes. Previously every deploy stamped `new Date()` (today) on all
// static + location pages, so Google saw 18 pages "changed" every single day and
// learned to distrust our lastmod signal. Accurate, stable dates fix that.
const SECTION_PAGES_UPDATED = '2026-12-30'; // home, profile, services, projects
const LEGAL_PAGES_UPDATED = '2026-01-21';   // privacy-policy, terms — rarely change
const TOOLS_UPDATED = '2026-12-28';         // /tools/* — bump when a tool's data or logic changes

const DAY_MS = 1000 * 60 * 60 * 24;
const toDay = (value: number | Date) => new Date(value).toISOString().split('T')[0];

export default function sitemap(): MetadataRoute.Sitemap {
    // Home + /blog genuinely change when a new post ships, so anchor their
    // lastmod to the newest post's date instead of "today".
    const newestPostTime = BLOG_POSTS.reduce(
        (max, post) => Math.max(max, postDateUtc(post.date).getTime()),
        0,
    );
    const feedLastMod = toDay(newestPostTime);
    const homeLastMod = feedLastMod > SECTION_PAGES_UPDATED ? feedLastMod : SECTION_PAGES_UPDATED;

    // Noindexed in its route file (off-topic); keep it out of the sitemap too.
    const NOINDEX_SLUGS = new Set(['beyondz900-riding-vlogs']);

    const blogPosts: MetadataRoute.Sitemap = BLOG_POSTS.filter((post) => !NOINDEX_SLUGS.has(post.slug)).map((post) => {
        const published = postDateUtc(post.date);
        const ageInDays = Math.max(0, (Date.now() - published.getTime()) / DAY_MS);
        const changeFrequency = ageInDays < 30 ? 'weekly' : ageInDays < 180 ? 'monthly' : 'yearly';
        const priority = ageInDays < 30 ? 0.9 : ageInDays < 180 ? 0.7 : 0.5;

        return {
            url: `${baseUrl}/blog/${post.slug}`,
            // Freshened posts advertise their update date; others their publish date.
            lastModified: toDay(postDateUtc(post.updated ?? post.date)),
            changeFrequency,
            priority,
        };
    });

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: homeLastMod, changeFrequency: 'weekly', priority: 1.0 },
        { url: `${baseUrl}/profile`, lastModified: SECTION_PAGES_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/services`, lastModified: SECTION_PAGES_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/services/app-development`, lastModified: SECTION_PAGES_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/services/app-deployment`, lastModified: SECTION_PAGES_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/projects/sheopals-crm`, lastModified: SECTION_PAGES_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/blog`, lastModified: feedLastMod, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${baseUrl}/tools/hosting-cost-calculator`, lastModified: TOOLS_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/privacy-policy`, lastModified: LEGAL_PAGES_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${baseUrl}/terms`, lastModified: LEGAL_PAGES_UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    ];

    // Dropped from the sitemap on 14 Dec 2026, and noindexed in their own route files:
    // /lander/* (11 templated service pages) and /developer-in/* (10 city pages that are
    // 47% identical to each other). AdSense rejected the site for "low value content", and
    // these 23 URLs were 20% of the sitemap. The routes still render for direct visitors.
    // Also dropped and noindexed on 23 Dec 2026: the off-topic beyondz900 post.
    // /services/app-deployment (1,027 words) and /projects/sheopals-crm (720) were dropped the
    // same day on a wrong word count, and came back on 30 Dec 2026.
    return [...staticRoutes, ...blogPosts];
}
