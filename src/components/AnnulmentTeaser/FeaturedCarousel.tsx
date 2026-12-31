'use client'
import React, { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import Icon, { IconName } from '@/components/Icon/Icon'

export type FeaturedSlide = {
    tab: string
    eyebrow: string
    title: string
    text: string
    points: { icon: IconName; label: string }[]
    btn: string
    href: string
}

type FeaturedCarouselProps = {
    slides: FeaturedSlide[]
    label: string
    pause: string
    play: string
}

// The timer is the CSS animation of the active tab's bar: when it ends, the next
// slide shows. Pausing the animation therefore pauses the timer where it stands.
// The duration lives in the `animate-[…30s…]` class below.
//
// Every slide is rendered into the HTML and only hidden, so search engines still
// see the full text. The slides share one grid cell, which keeps the section as
// tall as its tallest slide and stops the page from jumping.
const FeaturedCarousel = ({ slides, label, pause, play }: FeaturedCarouselProps) => {
    const [active, setActive] = useState(0)
    const [paused, setPaused] = useState(false)
    // No automatic rotation for visitors who ask for reduced motion
    const [reducedMotion, setReducedMotion] = useState(false)
    const tabs = useRef<(HTMLButtonElement | null)[]>([])
    const id = useId()

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)')
        const update = () => setReducedMotion(query.matches)
        update()
        query.addEventListener('change', update)
        return () => query.removeEventListener('change', update)
    }, [])

    const onKeyDown = (e: React.KeyboardEvent) => {
        const last = slides.length - 1
        const target = {
            ArrowRight: active === last ? 0 : active + 1,
            ArrowLeft: active === 0 ? last : active - 1,
            Home: 0,
            End: last,
        }[e.key]
        if (target === undefined) return
        e.preventDefault()
        setActive(target)
        tabs.current[target]?.focus()
    }

    return (
        // A navy panel set into the page's paper surface, so the sections
        // before and after it read as one continuous page
        <div data-paused={paused} className='group/carousel w-full bg-paper px-4 sm:px-6 lg:px-10'>
            <div className='mx-auto max-w-[1200px] rounded-3xl bg-navy-900 px-5 py-10 shadow-card sm:px-10 sm:py-14 lg:px-14 lg:py-16'>
                <div className='grid'>
                    {slides.map((slide, idx) => {
                        const selected = idx === active
                        const button = 'mt-8 inline-flex items-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-[17px] font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'
                        const buttonBody = <>{slide.btn}<Icon name='arrow-right' className='h-[17px] w-[17px]' /></>
                        return (
                            <div
                                key={slide.tab}
                                role='tabpanel'
                                id={`${id}-panel-${idx}`}
                                aria-labelledby={`${id}-tab-${idx}`}
                                className={`col-start-1 row-start-1 grid grid-cols-1 items-center gap-10 transition-[opacity,visibility] duration-500 ease-standard motion-reduce:transition-none lg:grid-cols-[1.2fr_0.8fr] lg:gap-16
                                    ${selected ? 'opacity-100' : 'invisible opacity-0'}`}>
                                <div>
                                    <p className='mb-4 text-base font-semibold text-brass-300'>{slide.eyebrow}</p>
                                    <h2 className='font-display text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[1.15] tracking-tight text-white'>{slide.title}</h2>
                                    <p className='mt-5 max-w-xl text-[18px] leading-relaxed text-white/80'>{slide.text}</p>
                                    {slide.href.startsWith('#')
                                        ? <a href={slide.href} className={button}>{buttonBody}</a>
                                        : <Link href={slide.href} className={button}>{buttonBody}</Link>}
                                </div>
                                <ul className='divide-y divide-white/15 border-y border-white/15'>
                                    {slide.points.map(({ icon, label: point }) => (
                                        <li key={point} className='flex items-center gap-4 py-4 text-[19px] font-medium text-white'>
                                            <Icon name={icon} className='h-5 w-5 text-brass-300' />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )
                    })}
                </div>

                <div className='mt-12 flex items-end gap-4 lg:mt-14'>
                    <div role='tablist' aria-label={label} onKeyDown={onKeyDown} className='grid flex-1 grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4'>
                        {slides.map((slide, idx) => {
                            const selected = idx === active
                            return (
                                <button
                                    key={slide.tab}
                                    ref={(el) => { tabs.current[idx] = el }}
                                    type='button'
                                    role='tab'
                                    id={`${id}-tab-${idx}`}
                                    aria-controls={`${id}-panel-${idx}`}
                                    aria-selected={selected}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActive(idx)}
                                    className={`text-left text-[16px] font-semibold leading-snug transition-colors duration-200 ${selected ? 'text-white' : 'text-white/60 hover:text-white'}`}>
                                    <span className='mb-3 block h-[3px] overflow-hidden rounded-full bg-white/15'>
                                        {selected &&
                                            <span
                                                key={active}
                                                onAnimationEnd={() => setActive((active + 1) % slides.length)}
                                                className={`block h-full origin-left bg-brass-400
                                                    ${reducedMotion ? '' : 'animate-[carousel-progress_30s_linear_forwards] group-data-[paused=true]/carousel:[animation-play-state:paused] [@media(hover:hover)]:group-hover/carousel:[animation-play-state:paused]'}`}>
                                            </span>}
                                    </span>
                                    {slide.tab}
                                </button>
                            )
                        })}
                    </div>
                    {!reducedMotion &&
                        <button type='button' onClick={() => setPaused(!paused)} aria-label={paused ? play : pause} title={paused ? play : pause}
                            className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:border-brass-300 hover:text-brass-300'>
                            <Icon name={paused ? 'play' : 'pause'} className='h-4 w-4' />
                        </button>}
                </div>
            </div>
        </div>
    )
}

export default FeaturedCarousel
