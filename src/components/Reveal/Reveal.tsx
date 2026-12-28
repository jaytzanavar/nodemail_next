"use client"
import React from 'react'
import { motion, MotionConfig } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

const TAGS = { div: motion.div, li: motion.li }

type RevealProps = {
    as?: keyof typeof TAGS
    // Seconds to wait after the element scrolls into view
    delay?: number
    className?: string
    children: React.ReactNode
}

// Fades and lifts its children in the first time they scroll into view.
// Lets Server Components use the same entrance as the Strategy section.
const Reveal = ({ as = 'div', delay = 0, className, children }: RevealProps) => {
    const Tag = TAGS[as] as typeof motion.div
    return (
        <MotionConfig reducedMotion='user'>
            <Tag
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay, duration: 0.6, ease: EASE }}
                className={className}
            >
                {children}
            </Tag>
        </MotionConfig>
    )
}

export default Reveal
