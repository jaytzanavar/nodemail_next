import React from 'react'
import Image from 'next/image'
import Icon, { IconName } from './Icon'

// Full-colour isometric illustrations from /public/icons. Used for topical
// (practice-area) icons; UI glyphs such as arrows, phone and mail stay on <Icon>.
const BASE = '/icons/damouli_law_firm_icons_svg_png/svg'

const BRAND_ICONS = {
    scales: '01_logo_scales_laurel',
    civil: '02_droit_civil',
    administrative: '03_droit_administratif',
    contracts: '04_droit_contrats',
    'real-estate': '05_droit_immobilier',
    defence: '06_defense_assurance',
    employment: '07_droit_travail',
    transactions: '08_transactions_pro',
    people: '09_users',
    education: '10_education',
    location: '11_location',
} as const

export type BrandIconName = keyof typeof BRAND_ICONS

// Generic glyph → closest illustration. Glyphs without an entry have no
// illustration yet and fall back to the line icon.
const GENERIC_TO_BRAND: Partial<Record<IconName, BrandIconName>> = {
    scale: 'scales',
    gavel: 'civil',
    landmark: 'administrative',
    file: 'contracts',
    building: 'real-estate',
    shield: 'defence',
    briefcase: 'employment',
    users: 'people',
    graduation: 'education',
    pin: 'location',
}

interface BrandIconProps {
    name: BrandIconName | IconName
    /** Size of the illustration. */
    className?: string
    /** Size of the line icon used when no illustration exists. */
    fallbackClassName?: string
}

const BrandIcon = ({ name, className = 'h-9 w-9', fallbackClassName = 'h-5 w-5' }: BrandIconProps) => {
    const brand = name in BRAND_ICONS ? (name as BrandIconName) : GENERIC_TO_BRAND[name as IconName]
    if (!brand) return <Icon name={name as IconName} className={fallbackClassName} />
    return (
        <Image
            src={`${BASE}/${BRAND_ICONS[brand]}.svg`}
            alt=''
            aria-hidden='true'
            width={256}
            height={256}
            unoptimized
            className={`shrink-0 ${className}`}
        />
    )
}

export default BrandIcon
