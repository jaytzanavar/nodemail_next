import type { Metadata } from 'next'
import { FIRM_EMAIL, FIRM_GEO, FIRM_HOURS, FIRM_LAWYERS,FIRM_MAPS_URL, FIRM_NAME, FIRM_NAME_GREEK, FIRM_PHONE } from '@/lib/firm'

export const SITE_URL = 'https://damoulilawfirm.com'

// Identifier that ties every piece of structured data to the same firm
export const FIRM_ID = `${SITE_URL}/#firm`

// Identifier of one lawyer in the structured data
function lawyerId(slug: string): string {
    return `${SITE_URL}/#${slug}`
}

const LAWYER_TITLES: { [locale: string]: string } = {
    en: 'Lawyer',
    gr: 'Δικηγόρος',
    fr: 'Avocate'
}

// Picture shown when a page is shared on social media or in a chat app.
// The address is absolute so it never points at a preview or local host.
const OG_IMAGE = { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: FIRM_NAME }

// URL segments used for routing
export const LOCALES = ['en', 'gr', 'fr'] as const

// URL segment → BCP 47 language tag. The Greek pages live under /gr, but "gr"
// is not a language code: browsers, screen readers and search engines expect "el".
const LANGUAGE_TAGS: { [locale: string]: string } = {
    en: 'en',
    gr: 'el',
    fr: 'fr'
}

const OG_LOCALES: { [locale: string]: string } = {
    en: 'en_GB',
    gr: 'el_GR',
    fr: 'fr_FR'
}

export function languageTag(locale: string): string {
    return LANGUAGE_TAGS[locale] ?? locale
}

/**
 * Canonical URL plus the full set of hreflang alternates for one page.
 * `path` is the part after the locale, without slashes ('' for the home page).
 */
export function buildAlternates(locale: string, path = ''): NonNullable<Metadata['alternates']> {
    const suffix = path ? `/${path}` : ''
    const languages: { [tag: string]: string } = {}

    for (const l of LOCALES) {
        languages[languageTag(l)] = `${SITE_URL}/${l}${suffix}`
    }
    // The bare domain picks a language for the visitor, so it is the right
    // fallback for the home page; inner pages fall back to English.
    languages['x-default'] = path ? `${SITE_URL}/en${suffix}` : SITE_URL

    return {
        canonical: `${SITE_URL}/${locale}${suffix}`,
        languages
    }
}

/** Title, description, canonical, hreflang and Open Graph tags for one page. */
export function buildPageMetadata({ locale, path = '', title, description }: {
    locale: string,
    path?: string,
    title: string,
    description: string
}): Metadata {
    const alternates = buildAlternates(locale, path)

    return {
        title,
        description,
        alternates,
        openGraph: {
            title,
            description,
            url: alternates.canonical as string,
            siteName: FIRM_NAME,
            locale: OG_LOCALES[locale],
            type: 'website',
            images: [OG_IMAGE]
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [OG_IMAGE.url]
        }
    }
}

/**
 * Structured data describing the firm and the website. Rendered once per page
 * by the locale layout; other structured data points at the firm with FIRM_ID.
 * `practiceAreas` are the practice area names in the page's language.
 */
export function buildFirmJsonLd(locale: string, practiceAreas: string[]) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'LegalService',
                '@id': FIRM_ID,
                name: FIRM_NAME,
                alternateName: FIRM_NAME_GREEK,
                url: SITE_URL,
                logo: `${SITE_URL}/logo.jpeg`,
                image: OG_IMAGE.url,
                email: FIRM_EMAIL,
                telephone: FIRM_PHONE,
                hasMap: FIRM_MAPS_URL,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Καρύστου 3 & Ιτέας',
                    addressLocality: 'Αθήνα',
                    postalCode: '11523',
                    addressCountry: 'GR'
                },
                geo: { '@type': 'GeoCoordinates', ...FIRM_GEO },
                openingHoursSpecification: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    ...FIRM_HOURS
                },
                areaServed: { '@type': 'Country', name: 'Greece' },
                knowsAbout: practiceAreas,
                employee: FIRM_LAWYERS.map((lawyer) => ({ '@id': lawyerId(lawyer.slug) }))
            },
            ...FIRM_LAWYERS.map((lawyer) => ({
                '@type': 'Person',
                '@id': lawyerId(lawyer.slug),
                name: lawyer.name,
                alternateName: lawyer.otherNames,
                jobTitle: LAWYER_TITLES[locale] ?? LAWYER_TITLES.en,
                worksFor: { '@id': FIRM_ID }
            })),
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                url: SITE_URL,
                name: FIRM_NAME,
                inLanguage: languageTag(locale),
                publisher: { '@id': FIRM_ID }
            }
        ]
    }
}

/** Serialises structured data for a <script type="application/ld+json"> tag. */
export function jsonLdScript(data: object): string {
    return JSON.stringify(data).replace(/</g, '\\u003c')
}
