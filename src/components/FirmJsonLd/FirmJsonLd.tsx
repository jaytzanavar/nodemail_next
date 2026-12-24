import React from 'react'
import { useTranslations } from 'next-intl'
import { buildFirmJsonLd, jsonLdScript } from '@/lib/seo'

// The practice area cards shown on the home page (Areas.card0 … card6)
const AREA_CARDS = [0, 1, 2, 3, 4, 5, 6]

/** Firm and website structured data, rendered on every page by the layout. */
const FirmJsonLd = ({ locale }: { locale: string }) => {
    const t = useTranslations('Areas')
    const practiceAreas = AREA_CARDS.map((i) => t(`card${i}.title`))

    return (
        <script
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: jsonLdScript(buildFirmJsonLd(locale, practiceAreas)) }}
        />
    )
}

export default FirmJsonLd
