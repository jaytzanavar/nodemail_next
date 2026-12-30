import React from 'react'
import Link from 'next/link';
import Icon from '@/components/Icon/Icon';
import Reveal from '@/components/Reveal/Reveal';
import BrandIcon, { BrandIconName } from '@/components/Icon/BrandIcon';
import { ANNULMENT_PATH, CADASTRE_PATH, CIVIL_PATH, CONTRACT_PATH, CORPORATE_PATH, EMPLOYMENT_PATH } from '@/lib/routes';

// `problem` is one plain line in the client's own words ("Dismissed, unpaid,
// or in a dispute at work?"); `text` says what the firm does about it.
type AreaCard = { title: string, problem?: string, text: string }

interface AreasProps {
    locale: string
    title: string
    // Row headings, one per entry of GROUPS
    groups: string[]
    card0: AreaCard
    card1: AreaCard
    card2: AreaCard
    card3: AreaCard
    card4: AreaCard
    card5: AreaCard
    eyebrow?: string
    ctaHref?: string
}

// Civil, Administrative, Contract, Employment, Corporate Transactions, Real Estate
const CARD_ICONS: BrandIconName[] = ['civil', 'administrative', 'contracts', 'employment', 'transactions', 'real-estate']

// The page each card opens. Administrative and real-estate law lead to the
// annulment and cadastre pages; the rest to their page under /advisory.
// A card without an entry here falls back to `ctaHref`.
const CARD_PAGES: { [idx: number]: string } = {
    0: CIVIL_PATH,
    1: ANNULMENT_PATH,
    2: CONTRACT_PATH,
    3: EMPLOYMENT_PATH,
    4: CORPORATE_PATH,
    5: CADASTRE_PATH,
}

// Card indexes per row: private law (civil, contract, real estate),
// then state, work and business (administrative, employment, corporate)
const GROUPS = [[0, 2, 5], [1, 3, 4]]

const Areas = ({ locale, title, groups, card0, card1, card2, card3, card4, card5, eyebrow, ctaHref = '#contact' }: AreasProps) => {

    const cards = [card0, card1, card2, card3, card4, card5]

    const areaCard = (idx: number, position: number) => {
        const card = cards[idx]
        const page = CARD_PAGES[idx]
        // Only the title is the link's text; its `after` layer stretches over the
        // card, so the whole card stays clickable.
        const linkClass = 'after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-brass-500'
        const className = `group relative flex h-full items-start gap-5 overflow-hidden rounded-2xl border border-stone-100 bg-white p-6 transition-all duration-300 ease-lift hover:-translate-y-1.5 hover:border-brass-200 hover:shadow-card md:flex-col
            before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:origin-left before:scale-x-0 before:bg-brass-rule before:transition-transform before:duration-500 before:ease-lift hover:before:scale-x-100`
        const body = (
            <>
                <span className='inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-brass-100'>
                    <BrandIcon name={CARD_ICONS[idx]} className='h-10 w-10' />
                </span>
                <span className='flex flex-1 flex-col md:w-full'>
                    <span className='flex items-start justify-between gap-3'>
                        <h4 className='font-display text-[21px] font-bold leading-snug text-ink-900'>
                            {page
                                ? <Link href={`/${locale}/${page}`} className={linkClass}>{card.title}</Link>
                                : <a href={ctaHref} className={linkClass}>{card.title}</a>}
                        </h4>
                        <Icon name='arrow-right' className='mt-1.5 h-[17px] w-[17px] text-brass-600 transition-transform duration-300 group-hover:translate-x-1' />
                    </span>
                    {card.problem &&
                        <p className='mt-2 text-[17px] font-semibold leading-snug text-navy-800'>{card.problem}</p>}
                    <p className='mt-2 text-[16px] leading-relaxed text-ink-700'>{card.text}</p>
                </span>
            </>
        )
        return (
            <Reveal as='li' key={card.title} delay={position * 0.12}>
                <div className={className}>{body}</div>
            </Reveal>
        )
    }

    return (
        <div className='w-full border-y border-stone-100 bg-white px-4 sm:px-6 lg:px-10 py-16 lg:py-24'>
            <div className='mx-auto max-w-[1200px]'>
                <Reveal className='mx-auto mb-12 max-w-2xl text-center'>
                    {eyebrow &&
                        <div className='mb-4 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-brass-700'>
                            <span className='h-0.5 w-[30px] bg-brass-500'></span>
                            {eyebrow}
                        </div>}
                    <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900'>{title}</h2>
                </Reveal>
                <div className='space-y-10 lg:space-y-12'>
                    {GROUPS.map((group, g) => (
                        <div key={groups[g]}>
                            <Reveal className='mb-5 flex items-center gap-4'>
                                <h3 className='text-[17px] font-bold text-brass-700'>{groups[g]}</h3>
                                <span className='h-px flex-1 bg-stone-200'></span>
                            </Reveal>
                            <ul className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                                {group.map((idx, position) => areaCard(idx, position))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Areas;
