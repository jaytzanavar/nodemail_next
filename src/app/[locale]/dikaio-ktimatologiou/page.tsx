import React from 'react'
import { unstable_setRequestLocale } from 'next-intl/server'
import PracticePage, { practiceMetadata } from '@/components/PracticePage/PracticePage'
import { PropsInterface } from '@/app/common/PropsInterface'
import { CADASTRE_PATH } from '@/lib/routes'

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    return practiceMetadata(CADASTRE_PATH, locale)
}

export default function CadastrePage(props: PropsInterface) {
    unstable_setRequestLocale(props.params.locale)
    return <PracticePage path={CADASTRE_PATH} locale={props.params.locale} heroImage='/ktimatologio.jpg' heroImagePosition='60% 40%' />
}
