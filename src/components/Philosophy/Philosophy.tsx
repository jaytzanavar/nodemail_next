import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Icon from '@/components/Icon/Icon'

// Brass card under the Experience section: the firm's philosophy in one
// quote, linking to the responsibilities ("Our approach") page. The card sits
// across the seam between that navy section and the paper one below it: the
// wrapper is navy on its top half and paper on its bottom half, so the two
// sections are joined by the card and not cut by a third band.
const Philosophy = ({ locale }: { locale: string }) => {
    const t = useTranslations('Philosophy')

    return (
        <div className='w-full bg-[linear-gradient(to_bottom,#0A2C40_50%,#FAF7F1_50%)] px-4 sm:px-6 lg:px-10 text-navy-950'>
            <div className='mx-auto flex max-w-[1200px] flex-col gap-7 rounded-2xl bg-gradient-to-r from-brass-500 via-brass-400 to-brass-300 px-6 py-9 shadow-card sm:px-10 md:flex-row md:items-center md:justify-between md:gap-12 lg:px-12 lg:py-11'>
                <figure className='flex gap-4 sm:gap-5'>
                    <Icon name='quote' className='mt-1 h-8 w-8 shrink-0 text-navy-900/40' />
                    <div>
                        <div className='mb-2 text-sm font-bold uppercase tracking-[0.2em] text-navy-900'>{t('eyebrow')}</div>
                        <blockquote lang='grc' className='font-display text-[24px] sm:text-[28px] lg:text-[32px] font-bold italic leading-snug'>
                            «{t('quote')}»
                        </blockquote>
                        <p className='mt-2 text-[18px] leading-relaxed text-navy-950'>{t('translation')}</p>
                        <figcaption className='mt-1 text-[16px] font-semibold text-navy-900'>— {t('source')}</figcaption>
                    </div>
                </figure>
                <Link href={`/${locale}/responsibilities`}
                    className='group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-navy-900 px-6 py-3.5 text-[17px] font-semibold text-brass-100 transition-colors duration-200 hover:bg-navy-950 md:self-center'>
                    {t('btn')}
                    <Icon name='arrow-right' className='h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none' />
                </Link>
            </div>
        </div>
    )
}

export default Philosophy
