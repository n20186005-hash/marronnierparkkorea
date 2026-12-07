import original from '../data/original-sitemap.xml?raw';
import { nearby } from '../data/nearby';
import { buildAlternates, languagesList } from '../i18n/ui';

export function GET() {
  const routes = ['nearby', ...nearby.map(({ slug }) => `nearby/${slug}`)];
  const current = original.replace(/(<loc>[^<]+\/(?:privacy-policy|terms-of-service|cookie-settings))<\/loc>/g, '$1/</loc>');
  const entries = routes.flatMap((path) => {
    const alternates = buildAlternates(path);
    const links = [...languagesList, 'x-default'].map((language) =>
      `    <xhtml:link rel="alternate" hreflang="${language}" href="${alternates[language === 'x-default' ? 'xDefault' : language]}"/>`,
    ).join('\n');

    return languagesList.map((language) =>
      `  <url>\n    <loc>${alternates[language]}</loc>\n${links}\n  </url>`,
    );
  });

  return new Response(current.replace('</urlset>', `${entries.join('\n')}\n</urlset>`), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
