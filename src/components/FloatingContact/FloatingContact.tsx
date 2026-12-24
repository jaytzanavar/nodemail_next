'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '@/components/Icon/Icon'
import { FIRM_EMAIL, FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

// The utility bar with the phone and email scrolls away with the page.
// Past this point it is out of view, so the floating button takes over.
const SHOW_AFTER_PX = 80

const rowClass = 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-[17px] font-semibold text-ink-900 transition-colors duration-150 hover:bg-paper'
const chipClass = 'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-800'

const FloatingContact = ({ locale }: { locale: string }) => {
    const t = useTranslations('FloatingContact')
    const [visible, setVisible] = useState(false)
    const [open, setOpen] = useState(false)
    const reduceMotion = useReducedMotion()
    const rootRef = useRef<HTMLDivElement>(null)
    // What last pressed the button: a mouse already opened it by hovering,
    // so its click must not close it again; touch and keyboard toggle.
    const lastPointer = useRef<string>('key')

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!visible) setOpen(false)
    }, [visible])

    useEffect(() => {
        if (!open) return
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('pointerdown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [open])

    return (
        <AnimatePresence>
            {visible &&
                <motion.div
                    ref={rootRef}
                    className='fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6'
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.6 }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.6 }}
                    transition={reduceMotion ? { duration: 0.15 } : { type: 'spring', stiffness: 380, damping: 24 }}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(true) }}
                    onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpen(false) }}
                >
                    <AnimatePresence>
                        {open &&
                            // The bottom padding bridges the gap to the button so the
                            // pointer can travel from one to the other without closing it
                            <motion.div
                                id='floating-contact-panel'
                                className='absolute bottom-full right-0 origin-bottom-right pb-3'
                                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
                                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
                                transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
                            >
                                <div className='w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl border border-stone-200 bg-white p-2 shadow-xl'>
                                    <p className='px-3 pb-1 pt-2 text-[15px] font-semibold text-ink-500'>{t('title')}</p>
                                    <a href={FIRM_PHONE_HREF} className={rowClass}>
                                        <span className={chipClass}><Icon name='phone' className='h-4 w-4' /></span>
                                        {FIRM_PHONE}
                                    </a>
                                    <a href={`mailto:${FIRM_EMAIL}`} className={rowClass}>
                                        <span className={chipClass}><Icon name='mail' className='h-4 w-4' /></span>
                                        <span className='min-w-0 break-words'>{FIRM_EMAIL}</span>
                                    </a>
                                    <Link locale={locale} href={`/${locale}/communication#contact-form`} onClick={() => setOpen(false)}
                                        className='mt-2 flex items-center justify-center gap-2 rounded-lg bg-brass-500 px-4 py-3 text-[17px] font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-600'>
                                        {t('message')}
                                        <Icon name='arrow-right' className='h-4 w-4' />
                                    </Link>
                                </div>
                            </motion.div>
                        }
                    </AnimatePresence>

                    <button
                        type='button'
                        aria-label={t('label')}
                        aria-expanded={open}
                        aria-controls='floating-contact-panel'
                        onPointerDown={(e) => { lastPointer.current = e.pointerType }}
                        onKeyDown={() => { lastPointer.current = 'key' }}
                        onClick={() => setOpen(prev => lastPointer.current === 'mouse' ? true : !prev)}
                        className='relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-brass-300 shadow-lg transition-colors duration-200 hover:bg-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500'>
                        {/* One ring that expands and fades as the button arrives */}
                        {!reduceMotion &&
                            <motion.span
                                aria-hidden='true'
                                className='absolute inset-0 rounded-full border-2 border-brass-400'
                                initial={{ opacity: 0.7, scale: 1 }}
                                animate={{ opacity: 0, scale: 1.7 }}
                                transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
                            />}
                        <Icon name='info' className='h-[22px] w-[22px]' />
                    </button>
                </motion.div>
            }
        </AnimatePresence>
    )
}

export default FloatingContact
