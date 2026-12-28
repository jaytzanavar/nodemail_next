import React from 'react'
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import library_img from '../../../public/design/img-library.jpg';
import SpecialtyPills from './SpecialtyPills';
import { ParallaxDrift, ParallaxPicture } from '@/components/Parallax/Parallax';


const Subcontent = () => {
    const t = useTranslations('SubContent');

    // The five areas the firm specialises in
    const pills = [t('pill1'), t('pill2'), t('pill3'), t('pill4'), t('pill5')]

    return (
        <div className='w-full bg-paper px-4 sm:px-6 lg:px-10 py-16 lg:py-24'>
            <div className='mx-auto max-w-[1200px]'>
                <div className='grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16'>
                    <div className='relative'>
                        {/* The picture lags its frame; the badge floats ahead of both */}
                        <ParallaxPicture className='aspect-[4/3] w-full rounded-2xl shadow-card'>
                            <Image placeholder='blur' src={library_img} alt={t('alt_img')} sizes='(max-width: 1024px) 100vw, 50vw'
                                fill className='object-cover' />
                        </ParallaxPicture>
                        <ParallaxDrift className='absolute -bottom-4 right-3 lg:-right-4 rounded-xl bg-navy-800 px-6 py-5 text-brass-100 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)]'>
                            <div className='font-numeric text-[32px] font-bold leading-none'>{t('badge_n')}</div>
                            <div className='mt-2 text-[14px] uppercase tracking-[0.14em] text-brass-400'>{t('badge_l')}</div>
                        </ParallaxDrift>
                    </div>
                    <div>
                        <div className='mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-brass-700'>
                            <span className='h-0.5 w-[30px] bg-brass-500'></span>
                            {t('eyebrow')}
                        </div>
                        <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900'>{t('title')}</h2>
                        <p className='mt-5 text-[19px] leading-relaxed text-ink-700'>{t('lead')}</p>
                        <SpecialtyPills pills={pills} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Subcontent
