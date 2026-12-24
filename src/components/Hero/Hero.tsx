import React from 'react'
import Link from 'next/link'
import Icon from '@/components/Icon/Icon'

// Inner-page hero: navy band with the page title on the left and its
// introduction on the right. Shares its colours with the home hero.
const Hero = ({ locale, heroTitle, heroSub, return_btn, heroText, linkEnabled = true }: { locale: string, heroTitle: string, heroSub: string, return_btn: string, heroText: string, linkEnabled: boolean }) => {

    const paragraphs = heroText.split('\n').map(p => p.trim()).filter(Boolean)

    return (
        <div className='w-full bg-navy-900'>
            <div className='mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:py-20'>
                <div>
                    {linkEnabled &&
                        <Link href={`/${locale}`}
                            className='inline-flex items-center gap-2 text-base font-medium text-brass-300 transition-colors duration-200 hover:text-brass-200'>
                            <Icon name='arrow-right' className='h-4 w-4 rotate-180' />
                            {return_btn}
                        </Link>}
                    <h1 className={linkEnabled ? 'mt-6' : ''}>
                        <span className='block text-balance font-display text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.08] tracking-tight text-[#FBF7EF]'>{heroTitle}</span>
                        {heroSub &&
                            <span className='mt-3 block text-xl sm:text-xl font-medium leading-snug text-brass-200'>{heroSub}</span>}
                    </h1>
                </div>
                <div className='max-w-xl space-y-4 text-[19px] sm:text-xl leading-relaxed text-[#EAF1F5]/80'>
                    {paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
                </div>
            </div>
        </div>
    )
}

export default Hero
