import React from 'react'
import Link from 'next/link'
import { unstable_setRequestLocale } from 'next-intl/server'
import Hero from '@/components/Hero/Hero'
import Icon from '@/components/Icon/Icon'
import BrandIcon from '@/components/Icon/BrandIcon'
import StepPanel from '@/components/StepPanel/StepPanel'
import { PropsInterface } from '@/app/common/PropsInterface'
import { getAnnulmentContent, AnnulmentContent } from '@/content/annulment'
import { buildPageMetadata, FIRM_ID, jsonLdScript, languageTag, SITE_URL } from '@/lib/seo'
import { ANNULMENT_PATH } from '@/lib/routes'
import { FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const { meta } = getAnnulmentContent(locale)
    return buildPageMetadata({ locale, path: ANNULMENT_PATH, title: meta.title, description: meta.description })
}

// Structured data mirrors what is visible on the page
function buildJsonLd(locale: string, c: AnnulmentContent) {
    const url = `${SITE_URL}/${locale}/${ANNULMENT_PATH}`
    const inLanguage = languageTag(locale)
    // The firm itself is described once, by the layout (see FirmJsonLd)
    const firmId = FIRM_ID

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: c.teaser.title,
                description: c.meta.description,
                url,
                areaServed: { '@type': 'Country', name: 'Greece' },
                provider: { '@id': firmId },
            },
            {
                '@type': 'WebPage',
                '@id': url,
                url,
                name: c.meta.title,
                description: c.meta.description,
                inLanguage,
                dateModified: c.updatedISO,
                publisher: { '@id': firmId },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${SITE_URL}/${locale}` },
                    { '@type': 'ListItem', position: 2, name: c.hero.title, item: url },
                ],
            },
            {
                '@type': 'FAQPage',
                inLanguage,
                mainEntity: c.faq.items.map(({ q, a }) => ({
                    '@type': 'Question',
                    name: q,
                    acceptedAnswer: { '@type': 'Answer', text: a },
                })),
            },
        ],
    }
}

const H2 = ({ children }: { children: React.ReactNode }) => (
    <h2 className='mb-5 text-2xl sm:text-3xl font-extrabold leading-tight text-navy-900'>{children}</h2>
)

const BulletList = ({ items }: { items: string[] }) => (
    <ul className='list-disc space-y-2.5 pl-5 text-[19px] leading-relaxed text-ink-700 marker:text-brass-600'>
        {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
)

export default function AnnulmentPage(props: PropsInterface) {
    const { locale } = props.params
    unstable_setRequestLocale(locale)
    const c = getAnnulmentContent(locale)

    return (
        <main className='bg-white'>
            <script
                type='application/ld+json'
                dangerouslySetInnerHTML={{ __html: jsonLdScript(buildJsonLd(locale, c)) }}
            />

            <Hero
                locale={locale}
                return_btn={c.hero.return_btn}
                heroTitle={c.hero.title}
                heroSub={c.hero.title_b}
                heroText={c.hero.text}
                linkEnabled={true}
                image='/gavel_on_wood.jpg'
                imagePosition='50% 76%'
            />

            <section className='bg-paper py-16 lg:py-20'>
                <div className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10'>
                    <H2>{c.cases.title}</H2>
                    <ul className='mt-8 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3'>
                        {c.cases.items.map((item) => (
                            <li key={item.title} className='flex gap-4'>
                                <span className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800'>
                                    <BrandIcon name={item.icon} />
                                </span>
                                <div>
                                    <h3 className='text-xl font-bold text-ink-900'>{item.title}</h3>
                                    <p className='mt-1 text-lg leading-relaxed text-ink-700'>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <div className='mx-auto flex max-w-[1200px] flex-col gap-16 px-4 sm:px-6 lg:px-10 py-16 lg:py-20'>
                <StepPanel
                    label={c.steps.label}
                    prev={c.steps.prev}
                    next={c.steps.next}
                    steps={[
                        {
                            title: c.deadlines.title,
                            content: (
                                <>
                                    <table className='w-full border-collapse text-left text-lg leading-relaxed'>
                                        <thead className='sr-only'>
                                            <tr>
                                                <th scope='col'>{c.deadlines.head[0]}</th>
                                                <th scope='col'>{c.deadlines.head[1]}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {c.deadlines.rows.map(([action, deadline]) => (
                                                <tr key={action} className='border-b border-stone-200 align-top text-ink-700'>
                                                    <th scope='row' className='w-2/5 py-3 pr-4 font-semibold text-ink-900'>{action}</th>
                                                    <td className='py-3'>{deadline}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className='mt-5'>
                                        <BulletList items={c.deadlines.notes} />
                                    </div>
                                </>
                            ),
                        },
                        {
                            title: c.court.title,
                            content: (
                                <dl className='space-y-5'>
                                    {c.court.items.map((item) => (
                                        <div key={item.title}>
                                            <dt className='text-xl font-bold text-ink-900'>{item.title}</dt>
                                            <dd className='mt-1 text-lg leading-relaxed text-ink-700'>{item.text}</dd>
                                        </div>
                                    ))}
                                </dl>
                            ),
                        },
                        { title: c.grounds.title, content: <BulletList items={c.grounds.items} /> },
                        { title: c.documents.title, content: <BulletList items={c.documents.items} /> },
                    ]}
                />

                <section className='max-w-3xl'>
                    <H2>{c.faq.title}</H2>
                    <div className='divide-y divide-stone-200 border-y border-stone-200'>
                        {c.faq.items.map((item) => (
                            <details key={item.q} className='group py-5'>
                                <summary className='flex cursor-pointer list-none items-start justify-between gap-4 text-[19px] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden'>
                                    <h3>{item.q}</h3>
                                    <Icon name='chevron-down' className='mt-1 h-4 w-4 text-brass-700 transition-transform duration-200 group-open:rotate-180' />
                                </summary>
                                <p className='mt-3 text-lg leading-relaxed text-ink-700'>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <p className='text-base text-ink-600'>
                    {c.disclaimer} <time dateTime={c.updatedISO}>{c.updated}</time>
                </p>
            </div>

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
