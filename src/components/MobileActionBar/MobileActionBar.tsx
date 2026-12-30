import React from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Icon from '@/components/Icon/Icon'
import { FIRM_PHONE_HREF } from '@/lib/firm'

// Fixed bar at the bottom of the screen, below md only: one tap to call, one
// to reach the contact form. It replaces the floating contact button there.
// The footer leaves room for it (see Footer), and globals.css hides it while
// a form field has focus, so it never sits between the field and the keyboard.
const MobileActionBar = ({ locale }: { locale: string }) => {
    const t = useTranslations('MobileBar')

    return (
        <nav aria-label={t('label')}
            className='mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-paper/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgba(10,44,64,0.45)] backdrop-blur md:hidden'>
            <div className='mx-auto flex max-w-md gap-2.5'>
                <a href={FIRM_PHONE_HREF}
                    className='flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-navy-800 bg-white text-[17px] font-semibold text-navy-900 transition-colors duration-200 active:bg-navy-50'>
                    <Icon name='phone' className='h-[17px] w-[17px]' />
                    {t('call')}
                </a>
                <Link href={`/${locale}/communication#contact-form`}
                    className='flex h-12 flex-[1.6] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brass-500 px-3 text-[17px] font-semibold text-navy-950 transition-colors duration-200 active:bg-brass-600'>
                    <Icon name='scale' className='h-[17px] w-[17px]' />
                    {t('book')}
                </Link>
            </div>
        </nav>
    )
}

export default MobileActionBar
