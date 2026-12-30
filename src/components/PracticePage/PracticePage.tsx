import React from 'react'
import Link from 'next/link'
import Hero from '@/components/Hero/Hero'
import Icon from '@/components/Icon/Icon'
import BrandIcon from '@/components/Icon/BrandIcon'
import { getPracticeContent, PracticeContent } from '@/content/practice'
import { buildPageMetadata, FIRM_ID, jsonLdScript, languageTag, SITE_URL } from '@/lib/seo'
import { FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

// Shared by the practice-area pages (European law, Cadastre law and the
// /advisory/<area> pages).
// `path` is the page's slug from src/lib/routes.ts.

export function practiceMetadata(path: string, locale: string) {
    const { meta } = getPracticeContent(path, locale)
    return buildPageMetadata({ locale, path, title: meta.title, description: meta.description })
}

// Structured data mirrors what is visible on the page
function buildJsonLd(path: string, locale: string, c: PracticeContent) {
    const url = `${SITE_URL}/${locale}/${path}`

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: c.hero.title,
                description: c.meta.description,
                url,
                areaServed: { '@type': 'Country', name: 'Greece' },
                // The firm itself is described once, by the layout (see FirmJsonLd)
                provider: { '@id': FIRM_ID },
            },
            {
                '@type': 'WebPage',
                '@id': url,
                url,
                name: c.meta.title,
                description: c.meta.description,
                inLanguage: languageTag(locale),
                dateModified: c.updatedISO,
                publisher: { '@id': FIRM_ID },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { name: c.breadcrumbHome, item: `${SITE_URL}/${locale}` },
                    ...(c.parent ? [{ name: c.parent.name, item: `${SITE_URL}/${locale}/${c.parent.path}` }] : []),
                    { name: c.hero.title, item: url },
                ].map((crumb, idx) => ({ '@type': 'ListItem', position: idx + 1, ...crumb })),
            },
        ],
    }
}

const H2 = ({ children }: { children: React.ReactNode }) => (
    <h2 className='mb-5 text-2xl sm:text-3xl font-extrabold leading-tight text-navy-900'>{children}</h2>
)

const PracticePage = ({ path, locale, heroImage, heroImagePosition }: { path: string; locale: string; heroImage?: string; heroImagePosition?: string }) => {
    const c = getPracticeContent(path, locale)

    return (
        <main className='bg-white'>
            <script
                type='application/ld+json'
                dangerouslySetInnerHTML={{ __html: jsonLdScript(buildJsonLd(path, locale, c)) }}
            />

            <Hero
                locale={locale}
                return_btn={c.hero.return_btn}
                heroTitle={c.hero.title}
                heroSub={c.hero.title_b}
                heroText={c.hero.text}
                linkEnabled={true}
                returnPath={c.parent?.path}
                image={heroImage}
                imagePosition={heroImagePosition}
            />

            <section className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-16 lg:py-20'>
                <div className='max-w-3xl'>
                    <H2>{c.intro.title}</H2>
                    <div className='space-y-4 text-[19px] leading-relaxed text-ink-700'>
                        {c.intro.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                </div>
            </section>

            <section className='bg-paper py-16 lg:py-20'>
                <div className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10'>
                    <H2>{c.services.title}</H2>
                    <ul className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                        {c.services.groups.map((group) => (
                            <li key={group.title} className='rounded-xl border border-stone-200 bg-white p-6 sm:p-7'>
                                <span className='inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-800'>
                                    <BrandIcon name={group.icon} />
                                </span>
                                <h3 className='mt-4 text-xl font-bold leading-snug text-ink-900'>{group.title}</h3>
                                <ul className='mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed text-ink-700 marker:text-brass-600'>
                                    {group.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </li>
                        ))}
                    </ul>
                    <p className='mt-10 text-base text-ink-600'>{c.disclaimer}</p>
                </div>
            </section>

            <section className='bg-navy-900 px-4 sm:px-6 py-14 sm:py-16 text-center'>
                <h2 className='text-2xl sm:text-3xl font-extrabold text-white'>{c.cta.title}</h2>
                <p className='mx-auto mt-4 max-w-xl text-lg sm:text-[19px] leading-relaxed text-white/80'>{c.cta.text}</p>
                <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
                    {/* The subject of the contact form arrives filled in with this page's title */}
                    <Link href={`/${locale}/communication?subject=${encodeURIComponent(c.hero.title)}#contact-form`}
                        className='inline-flex items-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-lg font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'>
                        {c.cta.btn}
                        <Icon name='arrow-right' className='h-[17px] w-[17px]' />
                    </Link>
                    <a href={FIRM_PHONE_HREF}
                        className='inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white/10'>
                        <Icon name='phone' className='h-[17px] w-[17px]' />
                        {FIRM_PHONE}
                    </a>
                </div>
            </section>
        </main>
    )
}

export default PracticePage
