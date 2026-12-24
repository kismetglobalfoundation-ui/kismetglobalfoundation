import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site-config';
import { PROGRAMS } from '@/data/programs';
import { BLOG_POSTS } from '@/data/blog';
import { NEWS_ENTRIES } from '@/data/news';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/programs',
    '/impact',
    '/donate',
    '/partner',
    '/apply',
    '/join',
    '/contact',
    '/gallery',
    '/news',
    '/blog',
    '/careers',
    '/events',
    '/knowledge',
    '/ebooks',
    '/seminars',
    '/faq',
    '/legal/ndpa-privacy',
    '/legal/terms',
    '/governance/donor-acceptance-policy',
  ];

  const programRoutes = PROGRAMS.map((p) => `/programs/${p.slug}`);
  const blogRoutes = BLOG_POSTS.map((p) => `/blog/${p.slug}`);
  const newsRoutes = NEWS_ENTRIES.map((n) => `/news/${n.slug}`);

  return [...staticRoutes, ...programRoutes, ...blogRoutes, ...newsRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/news' || route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/donate' || route === '/programs' || route === '/contact' ? 0.9 : 0.8,
  }));
}
