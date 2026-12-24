import React from 'react'
import Link from 'next/link'
import Hero from '@/components/Hero/Hero'
import Icon from '@/components/Icon/Icon'
import { PropsInterface } from '@/app/common/PropsInterface'
import { getAnnulmentContent, AnnulmentContent } from '@/content/annulment'
import { buildPageMetadata, languageTag, SITE_URL } from '@/lib/seo'
import { ANNULMENT_PATH } from '@/lib/routes'
import { FIRM_EMAIL, FIRM_MAPS_URL, FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const { meta } = getAnnulmentContent(locale)
    return buildPageMetadata({ locale, path: ANNULMENT_PATH, title: meta.title, description: meta.description })
}

// Structured data mirrors what is visible on the page
function buildJsonLd(locale: string, c: AnnulmentContent) {
    const url = `${SITE_URL}/${locale}/${ANNULMENT_PATH}`
    const inLanguage = languageTag(locale)
    const firmId = `${SITE_URL}/#firm`

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'LegalService',
                '@id': firmId,
                name: 'Damouli Stefanopoulou Antonopoulou & Associates',
                url: SITE_URL,
                email: FIRM_EMAIL,
                telephone: FIRM_PHONE,
                hasMap: FIRM_MAPS_URL,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Καρύστου 3 & Ιτέας',
                    addressLocality: 'Αθήνα',
                    postalCode: '11523',
                    addressCountry: 'GR',
                },
            },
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

const Paragraphs = ({ items }: { items: string[] }) => (
    <div className='space-y-4 text-base sm:text-[17px] leading-relaxed text-ink-700'>
        {items.map((text) => <p key={text}>{text}</p>)}
    </div>
)

export default function AnnulmentPage(props: PropsInterface) {
    const { locale } = props.params
    const c = getAnnulmentContent(locale)

    return (
        <main className='bg-white'>
            <script
                type='application/ld+json'
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale, c)).replace(/</g, '\\u003c') }}
            />

            <Hero
                locale={locale}
                return_btn={c.hero.return_btn}
                heroTitle={c.hero.title}
                heroSub={c.hero.title_b}
                heroText={c.hero.text}
                linkEnabled={true}
            />

            <div className='mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16'>
                <p className='mb-8 text-sm text-ink-600'>
                    <time dateTime={c.updatedISO}>{c.updated}</time>
                </p>
                <section>
                    <H2>{c.intro.title}</H2>
                    <Paragraphs items={c.intro.paragraphs} />
                </section>
            </div>

            <section className='border-y border-stone-100 bg-paper px-4 sm:px-6 lg:px-10 py-14 sm:py-16'>
                <div className='mx-auto max-w-[1200px]'>
                    <H2>{c.cases.title}</H2>
                    <p className='mb-10 max-w-2xl text-base sm:text-[17px] leading-relaxed text-ink-700'>{c.cases.subtitle}</p>
                    <ul className='grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'>
                        {c.cases.items.map((item) => (
                            <li key={item.title} className='flex gap-4'>
                                <span className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800'>
                                    <Icon name={item.icon} className='h-5 w-5' />
                                </span>
                                <div>
                                    <h3 className='text-lg font-bold text-ink-900'>{item.title}</h3>
                                    <p className='mt-1.5 text-[15px] leading-relaxed text-ink-700'>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <div className='mx-auto flex max-w-3xl flex-col gap-14 px-4 sm:px-6 py-14 sm:py-16'>
                <section>
                    <H2>{c.deadlines.title}</H2>
                    <Paragraphs items={[c.deadlines.intro]} />
                    <table className='mt-7 w-full border-collapse text-left text-[15px] leading-relaxed'>
                        <thead>
                            <tr className='border-b-2 border-brass-500 text-navy-900'>
                                <th scope='col' className='w-2/5 py-3 pr-4 font-bold'>{c.deadlines.head[0]}</th>
                                <th scope='col' className='py-3 font-bold'>{c.deadlines.head[1]}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {c.deadlines.rows.map(([action, deadline]) => (
                                <tr key={action} className='border-b border-stone-200 align-top text-ink-700'>
                                    <th scope='row' className='py-4 pr-4 font-semibold text-ink-900'>{action}</th>
                                    <td className='py-4'>{deadline}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className='mt-5 text-[15px] leading-relaxed text-ink-700'>{c.deadlines.note}</p>
                </section>

                <section>
                    <H2>{c.court.title}</H2>
                    <Paragraphs items={c.court.paragraphs} />
                </section>

                <section>
                    <H2>{c.grounds.title}</H2>
                    <Paragraphs items={[c.grounds.intro]} />
                    <dl className='mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2'>
                        {c.grounds.items.map((item) => (
                            <div key={item.title}>
                                <dt className='text-lg font-bold text-ink-900'>{item.title}</dt>
                                <dd className='mt-1.5 text-[15px] leading-relaxed text-ink-700'>{item.text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section>
                    <H2>{c.steps.title}</H2>
                    <ol className='space-y-6'>
                        {c.steps.items.map((item, idx) => (
                            <li key={item.title} className='flex gap-4'>
                                <span aria-hidden='true' className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-brass-100'>{idx + 1}</span>
                                <div>
                                    <h3 className='pt-1 text-lg font-bold text-ink-900'>{item.title}</h3>
                                    <p className='mt-1 text-[15px] leading-relaxed text-ink-700'>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section>
                    <H2>{c.suspension.title}</H2>
                    <Paragraphs items={c.suspension.paragraphs} />
                </section>

                <section>
                    <H2>{c.documents.title}</H2>
                    <ul className='list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-700 marker:text-brass-600'>
                        {c.documents.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </section>

                <section>
                    <H2>{c.faq.title}</H2>
                    <div className='divide-y divide-stone-200 border-y border-stone-200'>
                        {c.faq.items.map((item) => (
                            <details key={item.q} className='group py-5'>
                                <summary className='flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden'>
                                    <h3>{item.q}</h3>
                                    <Icon name='chevron-down' className='mt-1 h-4 w-4 text-brass-700 transition-transform duration-200 group-open:rotate-180' />
                                </summary>
                                <p className='mt-3 text-base leading-relaxed text-ink-700'>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className='text-sm leading-relaxed text-ink-600'>
                    <h2 className='mb-2 font-bold text-ink-800'>{c.sources.title}</h2>
                    <ul className='space-y-1'>
                        {c.sources.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className='mt-5'>{c.disclaimer}</p>
                </section>
            </div>

            <section className='bg-navy-900 px-4 sm:px-6 py-14 sm:py-16 text-center'>
                <h2 className='text-2xl sm:text-3xl font-extrabold text-white'>{c.cta.title}</h2>
                <p className='mx-auto mt-4 max-w-xl text-base sm:text-[17px] leading-relaxed text-white/80'>{c.cta.text}</p>
                <div className='mt-8 flex flex-wrap items-center justify-center gap-4'>
                    <Link href={`/${locale}/communication`}
                        className='inline-flex items-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-base font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'>
                        {c.cta.btn}
                        <Icon name='arrow-right' className='h-[17px] w-[17px]' />
                    </Link>
                    <a href={FIRM_PHONE_HREF}
                        className='inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10'>
                        <Icon name='phone' className='h-[17px] w-[17px]' />
                        {FIRM_PHONE}
                    </a>
                </div>
            </section>
        </main>
    )
}
