import React from 'react'
import { getTranslations } from 'next-intl/server'
import FeaturedCarousel, { FeaturedSlide } from './FeaturedCarousel'
import { getAnnulmentContent } from '@/content/annulment'
import { getFeaturedContent } from '@/content/featured'
import { getPracticeContent } from '@/content/practice'
import { ANNULMENT_PATH, CADASTRE_PATH, CIVIL_PATH, EU_LAW_PATH } from '@/lib/routes'

// Slide for a practice page: its hero copy and its first four service groups
function practiceSlide(path: string, locale: string, btn: string): FeaturedSlide {
    const { hero, services } = getPracticeContent(path, locale)
    return {
        tab: hero.title,
        eyebrow: hero.title_b,
        title: hero.title,
        text: hero.text,
        points: services.groups.slice(0, 4).map(({ icon, title }) => ({ icon, label: title })),
        btn,
        href: `/${locale}/${path}`,
    }
}

// Home page section that introduces the annulment page and, in turn, cadastre
// law, civil law and European law. The slides change every 30 seconds.
const AnnulmentTeaser = async ({ locale }: { locale: string }) => {
    const annulment = getAnnulmentContent(locale)
    const featured = getFeaturedContent(locale)
    const areas = await getTranslations({ locale, namespace: 'Areas' })

    const slides: FeaturedSlide[] = [
        {
            tab: annulment.hero.title,
            eyebrow: annulment.teaser.eyebrow,
            title: annulment.teaser.title,
            text: annulment.teaser.text,
            points: annulment.teaser.points,
            btn: annulment.teaser.btn,
            href: `/${locale}/${ANNULMENT_PATH}`,
        },
        practiceSlide(CADASTRE_PATH, locale, featured.practiceBtn[CADASTRE_PATH]),
        {
            tab: areas('card0.title'),
            eyebrow: featured.civil.eyebrow,
            title: areas('card0.title'),
            text: featured.civil.text,
            points: featured.civil.points,
            btn: featured.civil.btn,
            href: `/${locale}/${CIVIL_PATH}`,
        },
        practiceSlide(EU_LAW_PATH, locale, featured.practiceBtn[EU_LAW_PATH]),
    ]

    return <FeaturedCarousel slides={slides} label={featured.label} pause={featured.pause} play={featured.play} />
}

export default AnnulmentTeaser
