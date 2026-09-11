import type { APIRoute } from 'astro';

const URLS = [
  'https://compressmyimg.com/',
  'https://compressmyimg.com/how-it-works',
  'https://compressmyimg.com/faq',
  'https://compressmyimg.com/privacy',
  'https://compressmyimg.com/about',
  'https://compressmyimg.com/contact',
  'https://compressmyimg.com/terms',
];

export const GET: APIRoute = async () => {
  const urlEntries = URLS.map(
    (url) => `  <url>\n    <loc>${url}</loc>\n  </url>`
  ).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
