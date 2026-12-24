import React from 'react'
import Link from 'next/link'
import Icon from '@/components/Icon/Icon'
import { getAnnulmentContent } from '@/content/annulment'
import { ANNULMENT_PATH } from '@/lib/routes'

// Home page section that introduces, and links to, the annulment page
const AnnulmentTeaser = ({ locale }: { locale: string }) => {
    const { teaser } = getAnnulmentContent(locale)

    return (
        <div className='w-full bg-navy-900 px-4 sm:px-6 lg:px-10 py-16 lg:py-20'>
            <div className='mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16'>
                <div>
                    <p className='mb-4 text-base font-semibold text-brass-300'>{teaser.eyebrow}</p>
                    <h2 className='font-display text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.15] tracking-tight text-white'>{teaser.title}</h2>
                    <p className='mt-5 max-w-xl text-[18px] leading-relaxed text-white/80'>{teaser.text}</p>
                    <Link href={`/${locale}/${ANNULMENT_PATH}`}
                        className='mt-8 inline-flex items-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-[17px] font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'>
                        {teaser.btn}
                        <Icon name='arrow-right' className='h-[17px] w-[17px]' />
                    </Link>
                </div>
                <ul className='divide-y divide-white/15 border-y border-white/15'>
                    {teaser.points.map(({ icon, label }) => (
                        <li key={label} className='flex items-center gap-4 py-4 text-[19px] font-medium text-white'>
                            <Icon name={icon} className='h-5 w-5 text-brass-300' />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default AnnulmentTeaser
