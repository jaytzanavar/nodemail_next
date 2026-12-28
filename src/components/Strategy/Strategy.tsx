"use client"
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, MotionConfig, animate, useInView, useReducedMotion } from "framer-motion"
import Icon from '@/components/Icon/Icon'
import BrandIcon, { BrandIconName } from '@/components/Icon/BrandIcon'

type Pillar = {
    title: string;
    description: string;
}

type StrategyProps = {
    title: string;
    subtitle: string;
    pillars: Pillar[];
    ctaTitle: string;
    ctaText: string;
    // Optional button under the closing statement
    ctaLabel?: string;
    ctaHref?: string;
    // Rendered between the pillars and the closing statement
    children?: React.ReactNode;
}

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]
const PILLAR_ICONS: BrandIconName[] = ['scales', 'contracts', 'civil']
const RING_RADIUS = 54

const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.6, ease: EASE }
    })
}

const Strategy = ({ title, subtitle, pillars, ctaTitle, ctaText, ctaLabel, ctaHref, children }: StrategyProps) => {
    const reduceMotion = useReducedMotion()

    // A percentage in the closing title ("98%") is drawn as an animated ring;
    // the rest of the title becomes its heading.
    const percentMatch = ctaTitle.match(/(\d+)\s?%/)
    const percent = percentMatch ? Number(percentMatch[1]) : null
    const closingTitle = percentMatch
        ? ctaTitle.replace(percentMatch[0], '').replace(/^[\s,–—-]+|[\s,–—-]+$/g, '')
        : ctaTitle

    const ringRef = useRef(null)
    const ringInView = useInView(ringRef, { once: true, amount: 0.6 })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (percent === null || !ringInView) return
        if (reduceMotion) {
            setCount(percent)
            return
        }
        const controls = animate(0, percent, {
            duration: 1.8,
            ease: EASE,
            onUpdate: (value) => setCount(Math.round(value))
        })
        return () => controls.stop()
    }, [percent, ringInView, reduceMotion])

    return (
        <MotionConfig reducedMotion='user'>
            <div className='w-full overflow-x-clip bg-paper'>
                <div className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-16 lg:py-24'>
                    <motion.div
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.4 }}
                        className='grid grid-cols-1 gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16'
                    >
                        <motion.h2 variants={reveal} custom={0}
                            className='font-display text-[36px] sm:text-[44px] lg:text-[54px] font-extrabold leading-[1.05] tracking-tight text-ink-900'>
                            {title}
                        </motion.h2>
                        <motion.p variants={reveal} custom={0.12}
                            className='max-w-xl text-[19px] sm:text-xl leading-relaxed text-ink-700'>
                            {subtitle}
                        </motion.p>
                    </motion.div>

                    {/* Pillars */}
                    <motion.ol
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.2 }}
                        className='mt-12 lg:mt-16 grid grid-cols-1 gap-5 md:grid-cols-3'
                    >
                        {pillars.map((pillar, idx) => (
                            <motion.li
                                key={pillar.title}
                                variants={reveal}
                                custom={idx * 0.14}
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.3, ease: EASE }}
                                className='group relative flex flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white p-7 lg:p-8 transition-shadow duration-300 hover:shadow-card'
                            >
                                <motion.span
                                    aria-hidden='true'
                                    variants={{
                                        hidden: { scaleX: 0 },
                                        visible: { scaleX: 1, transition: { delay: 0.3 + idx * 0.14, duration: 0.8, ease: EASE } }
                                    }}
                                    className='absolute inset-x-0 top-0 h-[3px] origin-left bg-brass-rule'
                                />
                                <div className='flex items-start justify-between'>
                                    <span className='inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brass-100'>
                                        <BrandIcon name={PILLAR_ICONS[idx % PILLAR_ICONS.length]} className='h-11 w-11' />
                                    </span>
                                    <span aria-hidden='true'
                                        className='font-numeric text-[64px] font-extrabold leading-none text-brass-500/25 transition-colors duration-300 group-hover:text-brass-500/60'>
                                        {String(idx + 1).padStart(2, '0')}
                                    </span>
                                </div>
                                <h3 className='mt-7 font-display text-[26px] font-bold leading-tight text-ink-900'>
                                    {pillar.title}
                                </h3>
                                <p className='mt-3 text-lg leading-relaxed text-ink-700'>
                                    {pillar.description}
                                </p>
                            </motion.li>
                        ))}
                    </motion.ol>
                </div>

                {children}

                {/* Closing statement */}
                <div className='w-full bg-navy-900 px-4 sm:px-6 lg:px-10 py-16 lg:py-24'>
                    <motion.div
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.35 }}
                        className={`mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:gap-20 ${percent !== null ? 'md:grid-cols-[auto_1fr]' : ''}`}
                    >
                        {percent !== null &&
                            <motion.div ref={ringRef} variants={reveal} custom={0}
                                className='relative mx-auto h-[220px] w-[220px] sm:h-[260px] sm:w-[260px] md:mx-0'>
                                <svg viewBox='0 0 120 120' className='h-full w-full -rotate-90' aria-hidden='true'>
                                    <circle cx='60' cy='60' r={RING_RADIUS} fill='none' strokeWidth='5' className='stroke-white/10' />
                                    <motion.circle cx='60' cy='60' r={RING_RADIUS} fill='none' strokeWidth='5' strokeLinecap='round'
                                        className='stroke-brass-400'
                                        variants={{
                                            hidden: { pathLength: 0 },
                                            visible: { pathLength: percent / 100, transition: { duration: 1.8, ease: EASE } }
                                        }}
                                    />
                                </svg>
                                <div className='absolute inset-0 flex items-center justify-center font-numeric tabular-nums text-[64px] sm:text-[76px] font-extrabold leading-none text-brass-400'>
                                    <span aria-hidden='true'>{count}%</span>
                                    <span className='sr-only'>{percent}%</span>
                                </div>
                            </motion.div>}
                        <div>
                            <motion.h3 variants={reveal} custom={0.1}
                                className='font-display text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.08] tracking-tight text-[#FBF7EF]'>
                                {closingTitle}
                            </motion.h3>
                            <motion.p variants={reveal} custom={0.2}
                                className='mt-5 max-w-2xl text-[19px] sm:text-xl leading-relaxed text-[#EAF1F5]/80'>
                                {ctaText}
                            </motion.p>
                            {ctaLabel && ctaHref &&
                                <motion.div variants={reveal} custom={0.3}>
                                    <Link href={ctaHref}
                                        className='group/cta mt-8 inline-flex items-center gap-2.5 rounded-lg bg-brass-500 px-6 py-3.5 text-lg font-semibold text-navy-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass-400'>
                                        {ctaLabel}
                                        <Icon name='arrow-right' className='h-[18px] w-[18px] transition-transform duration-300 group-hover/cta:translate-x-1' />
                                    </Link>
                                </motion.div>}
                        </div>
                    </motion.div>
                </div>
            </div>
        </MotionConfig>
    )
}

export default Strategy
