import React from 'react'
import { unstable_setRequestLocale } from 'next-intl/server'
import PracticePage, { practiceMetadata } from '@/components/PracticePage/PracticePage'
import { PropsInterface } from '@/app/common/PropsInterface'
import { EU_LAW_PATH } from '@/lib/routes'

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    return practiceMetadata(EU_LAW_PATH, locale)
}

export default function EuLawPage(props: PropsInterface) {
    unstable_setRequestLocale(props.params.locale)
    return <PracticePage path={EU_LAW_PATH} locale={props.params.locale} heroImage='/european_law.jpg' />
}
