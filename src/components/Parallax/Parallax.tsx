"use client"
import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// Scroll-linked depth. Three pieces, all transform-only and all still for
// visitors who ask for reduced motion:
//   ParallaxBackdrop: a full-bleed background that falls behind its section
//   ParallaxPicture:  a picture that travels more slowly than its frame
//   ParallaxDrift:    a small element that travels a little faster than the page

interface BackdropProps {
    children: React.ReactNode
    className?: string
    // How far the backdrop lags, in px, by the time its section has left the screen
    distance?: number
}

// Fills its (relative) parent. As the parent scrolls away the backdrop moves
// down inside it, so it appears to sit further back than the content.
export const ParallaxBackdrop = ({ children, className = '', distance = 160 }: BackdropProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [0, distance])

    return (
        <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
            <motion.div className='absolute inset-0 will-change-transform' style={reduce ? undefined : { y }}>
                {children}
            </motion.div>
        </div>
    )
}

interface PictureProps {
    children: React.ReactNode
    // Classes for the frame: its size or aspect ratio, corners and shadow
    className?: string
    // How much further the frame travels than the picture, in px
    depth?: number
}

// The frame clips a picture that is `depth` taller than itself; the picture
// slides through that slack while the frame crosses the screen. The child
// should fill the frame (next/image with `fill`).
export const ParallaxPicture = ({ children, className = '', depth = 96 }: PictureProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [-depth / 2, depth / 2])

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            <motion.div
                className='absolute inset-x-0 will-change-transform'
                style={{ top: -depth / 2, bottom: -depth / 2, ...(reduce ? {} : { y }) }}>
                {children}
            </motion.div>
        </div>
    )
}

interface DriftProps {
    children: React.ReactNode
    className?: string
    // Total travel in px while the element crosses the screen
    distance?: number
}

// Rises against the scroll, so it reads as floating in front of what is behind it
export const ParallaxDrift = ({ children, className = '', distance = 56 }: DriftProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2])

    return (
        <motion.div ref={ref} className={`will-change-transform ${className}`} style={reduce ? undefined : { y }}>
            {children}
        </motion.div>
    )
}
