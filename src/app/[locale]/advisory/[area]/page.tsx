import React from 'react'
import { notFound } from 'next/navigation'
import PracticePage, { practiceMetadata } from '@/components/PracticePage/PracticePage'
import { hasPracticeContent } from '@/content/practice'
import { ADVISORY_PATH } from '@/lib/routes'

// Detail page of a practice-area card: /[locale]/advisory/<area>.
// The areas and their copy are in src/content/areas.ts.

type Props = { params: { locale: string; area: string } }

const pathOf = (area: string) => `${ADVISORY_PATH}/${area}`

// An unknown area never reaches this page: src/middleware.ts answers it with
// a 404 first. notFound() below is the fallback if that check is ever removed.

export function generateMetadata({ params: { locale, area } }: Props) {
    const path = pathOf(area)
    return hasPracticeContent(path) ? practiceMetadata(path, locale) : {}
}

export default function AreaPage({ params: { locale, area } }: Props) {
    const path = pathOf(area)
    if (!hasPracticeContent(path)) notFound()

    return <PracticePage path={path} locale={locale} />
}
