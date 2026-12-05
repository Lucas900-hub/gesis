import type { MetadataRoute } from 'next';

const BASE_URL = 'https://gesis-ong.org';

const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/actions', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/get-involved', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/donate', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.flatMap(({ path, changeFrequency, priority }) => {
    const frUrl = `${BASE_URL}${path || '/'}`;
    const enUrl = `${BASE_URL}/en${path}`;
    const languages = { fr: frUrl, en: enUrl };

    return [
      {
        url: frUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: enUrl,
        lastModified,
        changeFrequency,
        priority: Math.max(0.5, Number((priority - 0.1).toFixed(1))),
        alternates: { languages },
      },
    ];
  });
}
