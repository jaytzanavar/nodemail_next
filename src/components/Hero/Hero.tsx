import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/Icon/Icon'

// Inner-page hero: navy band with the page title on the left and its
// introduction on the right. Shares its colours with the home hero.
// `image` (a path under /public) is optional: it sits behind the text, tinted
// with the same navy so the band still reads as part of the site.
// `imagePosition` picks which part of the photo the band crops to.
// The back link goes to the home page, or to `returnPath` (a path after the
// locale) when the page sits under another one.
const Hero = ({ locale, heroTitle, heroSub, return_btn, heroText, linkEnabled = true, image, imagePosition = '70% 55%', returnPath }: { locale: string, heroTitle: string, heroSub: string, return_btn: string, heroText: string, linkEnabled: boolean, image?: string, imagePosition?: string, returnPath?: string }) => {

    const paragraphs = heroText.split('\n').map(p => p.trim()).filter(Boolean)

    return (
        <div className='relative isolate w-full overflow-hidden bg-navy-900'>
            {image &&
                <>
                    <Image src={image} alt='' fill priority sizes='100vw'
                        className='-z-20 object-cover' style={{ objectPosition: imagePosition }} />
                    {/* Navy wash: heavier on the left under the title, and at the
                        bottom where the band meets the white page */}
                    <div aria-hidden className='absolute inset-0 -z-10 bg-navy-900/70' />
                    <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-900/60 to-navy-900/30' />
                    <div aria-hidden className='absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/70 to-transparent' />
                </>}
            <div className='mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:py-20'>
                <div>
                    {linkEnabled &&
                        <Link href={returnPath ? `/${locale}/${returnPath}` : `/${locale}`}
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
