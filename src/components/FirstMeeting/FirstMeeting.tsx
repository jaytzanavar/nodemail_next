import React from 'react'
import { useTranslations } from 'next-intl'
import Icon from '@/components/Icon/Icon'
import Reveal from '@/components/Reveal/Reveal'
import { FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

type Step = { title: string, text: string }

// "Your first meeting in four steps": what happens between the first call
// and the decision to instruct the firm. The copy is in the FirstMeeting
// namespace of the message files.
const FirstMeeting = () => {
    const t = useTranslations('FirstMeeting')
    const c = useTranslations('Content')
    const steps = t.raw('steps') as Step[]

    return (
        <div className='w-full bg-paper px-4 sm:px-6 lg:px-10 pt-16 lg:pt-24 pb-2 lg:pb-4'>
            <div className='mx-auto max-w-[1200px]'>
                <Reveal className='mx-auto mb-12 max-w-2xl text-center'>
                    <div className='mb-4 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-brass-700'>
                        <span className='h-0.5 w-[30px] bg-brass-500'></span>
                        {t('eyebrow')}
                    </div>
                    <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900'>{t('title')}</h2>
                    <p className='mt-4 text-[19px] leading-relaxed text-ink-700'>{t('subtitle')}</p>
                </Reveal>

                <ol className='grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4'>
                    {steps.map((step, idx) => (
                        <Reveal as='li' key={step.title} delay={idx * 0.1} className='relative flex gap-4 lg:flex-col lg:gap-0'>
                            {/* Rule joining each number to the next one (desktop) */}
                            {idx < steps.length - 1 &&
                                <span aria-hidden className='absolute left-12 right-[-1.5rem] top-6 hidden h-px bg-stone-300 lg:block'></span>}
                            <span className='relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-800 font-numeric text-xl font-bold text-brass-100'>
                                {idx + 1}
                            </span>
                            <div className='lg:mt-5 lg:pr-4'>
                                <h3 className='font-display text-[21px] font-bold leading-snug text-ink-900'>{step.title}</h3>
                                <p className='mt-2 text-[17px] leading-relaxed text-ink-700'>{step.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ol>

                <Reveal className='mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-4'>
                    <a href='#contact'
                        className='inline-flex items-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-lg font-semibold text-navy-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass-600'>
                        <Icon name='scale' className='h-[17px] w-[17px]' />
                        {c('button-c')}
                    </a>
                    <a href={FIRM_PHONE_HREF}
                        className='inline-flex items-center gap-2 text-lg font-semibold text-navy-800 underline-offset-4 transition-colors duration-200 hover:text-navy-900 hover:underline'>
                        <Icon name='phone' className='h-[17px] w-[17px]' />
                        {FIRM_PHONE}
                    </a>
                </Reveal>
            </div>
        </div>
    )
}

export default FirstMeeting
