import { LOCALES, SITE_URL, languageTag } from '@/lib/seo'
import { ANNULMENT_PATH, AREA_PATHS, CADASTRE_PATH, EU_LAW_PATH } from '@/lib/routes'
import { getAnnulmentContent } from '@/content/annulment'
import { getPracticeContent } from '@/content/practice'

// Written by hand instead of with app/sitemap.ts because the installed Next.js
// (14.1) cannot emit the hreflang links that tie the three language versions
// of a page together.

// Path after the locale ('' is the home page), most important first.
// Add a page here when you add a route under src/app/[locale]/.
// `lastModified` is given only for pages whose copy carries a real date; a
// made-up date teaches search engines to ignore the field.
const PAGES: { path: string, priority: string, lastModified?: string }[] = [
    { path: '', priority: '1.0' },
    { path: 'advisory', priority: '0.9' },
    { path: ANNULMENT_PATH, priority: '0.9', lastModified: getAnnulmentContent('gr').updatedISO },
    { path: EU_LAW_PATH, priority: '0.9', lastModified: getPracticeContent(EU_LAW_PATH, 'gr').updatedISO },
    { path: CADASTRE_PATH, priority: '0.9', lastModified: getPracticeContent(CADASTRE_PATH, 'gr').updatedISO },
    ...AREA_PATHS.map((path) => ({ path, priority: '0.8', lastModified: getPracticeContent(path, 'gr').updatedISO })),
    { path: 'communication', priority: '0.8' },
    { path: 'responsibilities', priority: '0.7' },
    { path: 'careers', priority: '0.4' },
    { path: 'privacy', priority: '0.2' }
]

function pageUrl(locale: string, path: string): string {
    return path ? `${SITE_URL}/${locale}/${path}` : `${SITE_URL}/${locale}`
}

export function GET() {
    const urls: string[] = []

    for (const page of PAGES) {
        // Every language version lists all versions, itself included
        const alternates = LOCALES.map((l) =>
            `    <xhtml:link rel="alternate" hreflang="${languageTag(l)}" href="${pageUrl(l, page.path)}" />`
        )
        // Same fallback as the pages' own hreflang tags (see buildAlternates)
        const fallback = page.path ? pageUrl('en', page.path) : SITE_URL
        alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${fallback}" />`)

        for (const locale of LOCALES) {
            urls.push([
                '  <url>',
                `    <loc>${pageUrl(locale, page.path)}</loc>`,
                ...(page.lastModified ? [`    <lastmod>${page.lastModified}</lastmod>`] : []),
                `    <priority>${page.priority}</priority>`,
                ...alternates,
                '  </url>'
            ].join('\n'))
        }
    }

    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...urls,
        '</urlset>',
        ''
    ].join('\n')

    return new Response(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' }
    })
}
