"use client"
import React, { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, MotionConfig } from 'framer-motion'
import Icon from '@/components/Icon/Icon'

export type WallReview = {
    author: string
    authorUrl: string
    photoUrl: string
    rating: number
    text: string
    // Already formatted for the page's language, e.g. "Φεβρουάριος 2025"
    date?: string
}

type ReviewsWallProps = {
    title: string
    // Overall score, already formatted for the page's language ("4,6")
    ratingText?: string
    rating?: number
    ratingLabel?: string
    basedOn?: string
    allLabel: string
    allHref: string
    moreLabel: string
    lessLabel: string
    // "User rating" — read out with each review's stars
    starsLabel: string
    // Phones show a few reviews and bring in the rest while scrolling
    loadMoreLabel: string
    // "Showing {shown} of {total}"
    shownLabel: string
    reviews: WallReview[]
}

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]
// Reviews longer than this start folded
const LONG_TEXT = 420
// On a phone: how many reviews show at first, and how many each scroll step adds
const FIRST_BATCH = 2
const BATCH = 2
// Long enough for the hint to be seen before the next reviews come in
const LOAD_DELAY = 650

const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: (delay: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.6, ease: EASE }
    })
}

const Stars = ({ rating, label, className }: { rating: number, label: string, className: string }) => {
    const row = [...Array(5)].map((_, i) => <Icon key={i} name='star' className={`shrink-0 ${className}`} />)
    return (
        <span role='img' aria-label={label} className='relative inline-flex'>
            <span className='flex gap-0.5 text-stone-300'>{row}</span>
            <span className='absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-brass-500'
                style={{ width: `${Math.max(0, Math.min(5, rating)) * 20}%` }}>
                {row}
            </span>
        </span>
    )
}

const ReviewCard = ({ review, featured, moreLabel, lessLabel, starsLabel }:
    { review: WallReview, featured?: boolean, moreLabel: string, lessLabel: string, starsLabel: string }) => {
    const [open, setOpen] = useState(false)
    const textId = useId()
    const long = review.text.length > LONG_TEXT

    return (
        <figure className={`flex flex-col rounded-2xl border border-stone-100 bg-white shadow-md ${featured ? 'p-7 sm:p-10' : 'p-6 sm:p-7'}`}>
            <Stars rating={review.rating} label={`${starsLabel}: ${review.rating}/5`} className='h-[18px] w-[18px]' />
            <blockquote className='mt-5'>
                <p id={textId}
                    className={`whitespace-pre-line break-words text-ink-900 ${featured
                        ? 'font-display text-[21px] leading-[1.55] sm:text-2xl sm:leading-[1.55]'
                        : 'text-lg leading-relaxed'} ${long && !open ? 'line-clamp-[7]' : ''}`}>
                    {review.text}
                </p>
            </blockquote>
            {long &&
                <button type='button' aria-expanded={open} aria-controls={textId}
                    onClick={() => setOpen(!open)}
                    className='mt-4 inline-flex items-center gap-1.5 self-start rounded text-base font-semibold text-navy-800 underline-offset-4 transition-colors hover:text-brass-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-500'>
                    {open ? lessLabel : moreLabel}
                    <Icon name='chevron-down' className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>}
            <figcaption className='mt-7 flex items-center gap-3.5'>
                <Image referrerPolicy='no-referrer' src={review.photoUrl} unoptimized alt=''
                    width={44} height={44} className='h-11 w-11 flex-shrink-0 rounded-full object-cover' />
                <div className='min-w-0'>
                    <a href={review.authorUrl} target='_blank' rel='noopener noreferrer'
                        className='block truncate text-[17px] font-bold text-navy-900 transition-colors hover:text-brass-700'>
                        {review.author}
                    </a>
                    {review.date && <div className='text-[15px] text-ink-600'>{review.date}</div>}
                </div>
            </figcaption>
        </figure>
    )
}

const ReviewsWall = ({ title, ratingText, rating, ratingLabel, basedOn, allLabel, allHref, moreLabel, lessLabel, starsLabel, loadMoreLabel, shownLabel, reviews }: ReviewsWallProps) => {
    const [shown, setShown] = useState(FIRST_BATCH)
    const [loading, setLoading] = useState(false)
    const hintRef = useRef<HTMLButtonElement>(null)
    const total = reviews.length
    const hasMore = shown < total

    // The hint sits under the last visible review; reaching it loads the next ones.
    // It is hidden from the large layout, where it never comes into view.
    useEffect(() => {
        const hint = hintRef.current
        if (!hint || !hasMore) return
        let timer: ReturnType<typeof setTimeout> | undefined
        const observer = new IntersectionObserver(([entry]) => {
            clearTimeout(timer)
            setLoading(entry.isIntersecting)
            if (entry.isIntersecting) {
                timer = setTimeout(() => {
                    setLoading(false)
                    setShown(n => n + BATCH)
                }, LOAD_DELAY)
            }
        }, { rootMargin: '0px 0px -8% 0px' })
        observer.observe(hint)
        return () => {
            clearTimeout(timer)
            observer.disconnect()
        }
    }, [hasMore, shown])

    if (total === 0) return null

    // The longest review leads when it is a real account, the rest follow newest first
    const longest = reviews.reduce((a, b) => (b.text.length > a.text.length ? b : a))
    const featured = longest.text.length > LONG_TEXT ? longest : null
    const rest = reviews.filter(r => r !== featured)
    const labels = { moreLabel, lessLabel, starsLabel }
    // The featured review takes the first place
    const lead = featured ? 1 : 0
    const shownText = shownLabel
        .replace('{shown}', String(Math.min(shown, total)))
        .replace('{total}', String(total))

    return (
        <MotionConfig reducedMotion='user'>
            <section id='reviews' aria-labelledby='reviews-title' className='w-full scroll-mt-24 bg-paper-2'>
                <div className='mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.7fr] lg:gap-16 lg:px-10 lg:py-24'>

                    {/* The score, staying in view beside the reviews */}
                    <motion.div
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.4 }}
                        className='lg:sticky lg:top-28 lg:self-start'
                    >
                        <motion.h2 id='reviews-title' variants={reveal} custom={0}
                            className='font-display text-[36px] font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-[44px]'>
                            {title}
                        </motion.h2>
                        {ratingText && rating !== undefined &&
                            <motion.div variants={reveal} custom={0.1} className='mt-8 flex items-end gap-4 lg:block'>
                                <div aria-hidden='true'
                                    className='font-numeric text-[88px] font-extrabold leading-[0.85] tabular-nums text-navy-800 sm:text-[112px]'>
                                    {ratingText}
                                </div>
                                <div className='pb-1 lg:mt-5 lg:pb-0'>
                                    <Stars rating={rating} label={ratingLabel ?? ratingText} className='h-6 w-6' />
                                </div>
                            </motion.div>}
                        {basedOn &&
                            <motion.p variants={reveal} custom={0.18} className='mt-4 text-lg leading-relaxed text-ink-700'>
                                {basedOn}
                            </motion.p>}
                        <motion.a variants={reveal} custom={0.26}
                            href={allHref} target='_blank' rel='noopener noreferrer'
                            className='group/all mt-6 inline-flex items-center gap-2.5 rounded-lg border border-navy-800 px-5 py-3 text-lg font-semibold text-navy-800 transition-colors duration-200 hover:bg-navy-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500'>
                            {allLabel}
                            <Icon name='arrow-right' className='h-[18px] w-[18px] transition-transform duration-300 group-hover/all:translate-x-1' />
                        </motion.a>
                    </motion.div>

                    <div>
                        {featured &&
                            <motion.div initial='hidden' whileInView='visible' variants={reveal}
                                viewport={{ once: true, amount: 0.2 }} className='mb-5'>
                                <ReviewCard review={featured} featured {...labels} />
                            </motion.div>}
                        <ul className='columns-1 gap-5 sm:columns-2'>
                            {rest.map((review, idx) => (
                                // Reviews past the loaded count stay in the page but off the phone layout
                                <motion.li key={review.authorUrl}
                                    initial='hidden' whileInView='visible' variants={reveal}
                                    custom={idx + lead < FIRST_BATCH ? idx * 0.1 : ((idx + lead - FIRST_BATCH) % BATCH) * 0.1}
                                    viewport={{ once: true, amount: 0.15 }}
                                    className={`mb-5 break-inside-avoid ${idx + lead >= shown ? 'max-lg:hidden' : ''}`}>
                                    <ReviewCard review={review} {...labels} />
                                </motion.li>
                            ))}
                        </ul>
                        {total > FIRST_BATCH &&
                            <div className='flex flex-col items-center gap-3 pt-1 lg:hidden'>
                                {hasMore &&
                                    <button ref={hintRef} type='button'
                                        onClick={() => { setLoading(false); setShown(n => n + BATCH) }}
                                        className='inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-stone-100 bg-white px-5 py-2.5 text-base font-semibold text-navy-800 shadow-md transition-colors hover:text-brass-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500'>
                                        {loading
                                            ? <span aria-hidden='true' className='h-4 w-4 rounded-full border-2 border-stone-300 border-t-brass-500 motion-safe:animate-spin' />
                                            : <Icon name='chevron-down' className='h-4 w-4 text-brass-500 motion-safe:animate-bounce' />}
                                        {loadMoreLabel}
                                    </button>}
                                <p aria-live='polite' className='text-[15px] tabular-nums text-ink-600'>{shownText}</p>
                            </div>}
                    </div>
                </div>
            </section>
        </MotionConfig>
    )
}

export default ReviewsWall
