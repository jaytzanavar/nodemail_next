import React from 'react'
import { useTranslations } from 'next-intl';
import bg_img from '../../../public/design/img-columns.jpg'
import Image from 'next/image';
import Icon from '@/components/Icon/Icon';
import { ParallaxBackdrop } from '@/components/Parallax/Parallax';
import { FIRM_MAPS_URL, FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm';


// `rating` is the firm's score on Google, already formatted for the page's
// language ("4,6"), and `ratingCount` the number of ratings behind it. Both
// come from the Google listing itself (see src/lib/reviews.ts); without them
// the rating is simply left out.
export default function Content({ rating, ratingCount }: { rating?: string, ratingCount?: number }) {

    const t = useTranslations('Content');

    // "Reputation. Respect. Result." → one word per line, last one accented
    const promptLines = t('prompt').split('.').map(p => p.trim()).filter(Boolean);

    const stats = [
        { n: t('stats.s1_n'), l: t('stats.s1_l') },
        { n: t('stats.s2_n'), l: t('stats.s2_l') },
        { n: t('stats.s3_n'), l: t('stats.s3_l') },
    ]

    return (
        <div className='relative isolate w-full overflow-hidden bg-navy-950'>
            {/* The columns fall behind the text as the hero scrolls away */}
            <ParallaxBackdrop className='-z-20' distance={160}>
                <Image quality={60} sizes="100vw" placeholder='blur' priority fetchPriority="high" className="h-full w-full object-cover opacity-50" alt={t('alt_img')} src={bg_img} fill />
            </ParallaxBackdrop>

            {/* Scrim: darkest on the left where the text sits */}
            <div className='absolute inset-0 -z-10 bg-hero-scrim'></div>

            <div className='mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 py-20 md:py-[110px]'>
                <div className='max-w-[760px]'>
                    {/* The page's H1 is the small line that says what the firm is and
                        where, because that is what people search for. The slogan
                        below keeps its size but is a plain paragraph. */}
                    <h1 className='mb-6 flex items-center gap-3 text-[16px] sm:text-[17px] font-bold uppercase tracking-eyebrow text-brass-400'>
                        <span className='h-0.5 w-[34px] shrink-0 bg-brass-500'></span>
                        {t('h1')}
                    </h1>

                    <p className='font-display text-[44px] sm:text-[60px] lg:text-[90px] font-extrabold leading-[1.02] tracking-[-0.025em] text-[#FBF7EF]'>
                        {promptLines.map((line, i) => (
                            <span key={line} className={`block ${i === promptLines.length - 1 ? 'italic text-brass-400' : ''}`}>{line}.</span>
                        ))}
                    </p>

                    <p className='mt-6 max-w-[620px] text-[21px] sm:text-2xl leading-relaxed text-[#EAF1F5]/80'>
                        {t('hero')}
                    </p>

                    <div className='mt-9 flex flex-wrap gap-3.5'>
                        <a href='#contact'
                            className='inline-flex items-center gap-2 rounded-lg bg-brass-500 px-7 py-4 text-xl font-semibold text-navy-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass-600 hover:shadow-[0_10px_24px_-12px_rgba(176,141,91,0.8)]'>
                            <Icon name='scale' className='h-[17px] w-[17px]' />
                            {t('button-c')}
                        </a>
                        <a href='#practice-areas'
                            className='inline-flex items-center gap-2 rounded-lg border border-white/35 px-7 py-4 text-xl font-semibold text-[#EAF1F5] transition-colors duration-200 hover:border-white/60 hover:bg-white/10'>
                            {t('button-areas')}
                            <Icon name='arrow-down' className='h-[17px] w-[17px]' />
                        </a>
                    </div>

                    {/* Beside the main action: the Google rating and a number to call */}
                    <div className='mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[17px] text-[#EAF1F5]/85'>
                        {rating && ratingCount &&
                            <a href={FIRM_MAPS_URL} target='_blank' rel='noopener noreferrer'
                                className='inline-flex items-center gap-2 transition-colors duration-200 hover:text-white'>
                                <Icon name='star' className='h-[18px] w-[18px] text-brass-400' />
                                <span><strong className='font-numeric font-bold text-brass-100'>{rating}</strong> {t('rating', { count: ratingCount })}</span>
                            </a>}
                        <a href={FIRM_PHONE_HREF}
                            className='inline-flex items-center gap-2 transition-colors duration-200 hover:text-white'>
                            <Icon name='phone' className='h-[17px] w-[17px] text-brass-400' />
                            <span>{t('call')} <strong className='whitespace-nowrap font-semibold text-brass-100'>{FIRM_PHONE}</strong></span>
                        </a>
                    </div>

                    <div className='mt-12 flex flex-wrap gap-10 border-t border-white/15 pt-8'>
                        {stats.map(stat => (
                            <div key={stat.l}>
                                <div className='font-numeric text-[40px] sm:text-[44px] font-bold leading-none text-brass-100'>{stat.n}</div>
                                <div className='mt-2.5 text-[17px] tracking-wide text-[#EAF1F5]/75'>{stat.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
