"use client"
import React, { useEffect, useRef } from 'react'
import { motion, useInView, useAnimation, useReducedMotion } from "framer-motion"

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
}

const Strategy = ({ title, subtitle, pillars, ctaTitle, ctaText }: StrategyProps) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    const mainControls = useAnimation();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (isInView)
            mainControls.start("visible")
    }, [isInView, mainControls])

    return (
        <div className='w-full bg-paper'>
            <div className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-16 lg:py-24'>
                <div className='max-w-2xl'>
                    <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900'>
                        {title}
                    </h2>
                    <p className='mt-5 text-[17px] leading-relaxed text-ink-700'>
                        {subtitle}
                    </p>
                </div>

                {/* Pillars */}
                <motion.ol
                    ref={ref}
                    initial={reduceMotion ? "visible" : "hidden"}
                    animate={mainControls}
                    className='mt-12 grid grid-cols-1 gap-5 md:grid-cols-3'
                >
                    {pillars.map((pillar, idx) => (
                        <motion.li
                            key={pillar.title}
                            variants={{
                                hidden: { opacity: 0, y: 24 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { delay: idx * 0.08, duration: 0.45 }
                                }
                            }}
                            className='rounded-2xl bg-white p-7'
                        >
                            <h3 className='font-display text-[22px] font-bold text-ink-900'>
                                {pillar.title}
                            </h3>
                            <p className='mt-2.5 text-base leading-relaxed text-ink-700'>
                                {pillar.description}
                            </p>
                        </motion.li>
                    ))}
                </motion.ol>
            </div>

            {/* Closing statement */}
            <div className='w-full bg-paper-2 px-4 sm:px-6 lg:px-10 py-14 lg:py-16'>
                <div className='mx-auto grid max-w-[1200px] grid-cols-1 gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16'>
                    <h3 className='font-display text-[28px] sm:text-[34px] font-extrabold leading-[1.15] tracking-tight text-navy-900'>
                        {ctaTitle}
                    </h3>
                    <p className='max-w-xl text-[17px] leading-relaxed text-ink-700'>
                        {ctaText}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Strategy
