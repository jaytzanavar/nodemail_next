import React from 'react'
import Hero from '@/components/Hero/Hero'
import Strategy from '@/components/Strategy/Strategy'
import ReviewsWall, { WallReview } from '@/components/ReviewsWall/ReviewsWall'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { PropsInterface } from '@/app/common/PropsInterface'
import { getGoogleReviews } from '@/lib/reviews'
import { FIRM_MAPS_URL } from '@/lib/firm'

// The page is built ahead of time; it is rebuilt at most once an hour so the
// Google reviews stay current.
export const revalidate = 3600

const ResponsibilitiesPage = async (props: PropsInterface) => {
    const { locale } = props.params
    unstable_setRequestLocale(locale)
    const res = await getTranslations({ locale, namespace: 'Responsibilities' })
    const content = await getTranslations({ locale, namespace: 'Content' })
    const rev = await getTranslations({ locale, namespace: 'Reviews' })
    const google = await getGoogleReviews()

    const pillars = res.raw('strategy.pillars') as { title: string; description: string }[]

    // The site's Greek locale is "gr"; Intl knows it as "el"
    const intlLocale = locale === 'gr' ? 'el' : locale
    const monthYear = new Intl.DateTimeFormat(intlLocale, { month: 'long', year: 'numeric' })
    const ratingText = google.rating !== undefined
        ? new Intl.NumberFormat(intlLocale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(google.rating)
        : undefined

    const reviews: WallReview[] = [...google.reviews]
        .sort((a, b) => (b.time ?? 0) - (a.time ?? 0))
        .map(r => ({
            author: r.author_name,
            authorUrl: r.author_url,
            photoUrl: r.profile_photo_url,
            rating: r.rating,
            text: r.text,
            date: r.time ? monthYear.format(new Date(r.time * 1000)) : undefined,
        }))

    return (
        <div className='bg-white'>
            <Hero
                locale={locale}
                return_btn={res('hero.return_btn')}
                heroTitle={res('hero.title')}
                heroSub={res('hero.title_b')}
                heroText={res('hero.text')}
                linkEnabled={true}
                image='/themis.jpg'
                imagePosition='50% 36%'
            />
            <Strategy
                title={res('strategy.title')}
                subtitle={res('strategy.subtitle')}
                pillars={pillars}
                ctaTitle={res('strategy.cta_title')}
                ctaText={res('strategy.cta_text')}
                ctaLabel={content('button-c')}
                ctaHref={`/${locale}/communication`}
            >
                <ReviewsWall
                    title={rev('title')}
                    rating={google.rating}
                    ratingText={ratingText}
                    ratingLabel={ratingText && rev('rating_label', { rating: ratingText })}
                    basedOn={google.total ? rev('based_on', { count: google.total }) : undefined}
                    allLabel={rev('all')}
                    allHref={FIRM_MAPS_URL}
                    moreLabel={rev('more')}
                    lessLabel={rev('less')}
                    starsLabel={rev('userR')}
                    loadMoreLabel={rev('load_more')}
                    shownLabel={rev.raw('shown')}
                    reviews={reviews}
                />
            </Strategy>
        </div>
    )
}

export default ResponsibilitiesPage
