import React from 'react'
import Hero from '@/components/Hero/Hero'
import Areas from '@/components/Areas/Areas'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { PropsInterface } from '@/app/common/PropsInterface'



export default async function AdvisoryPage(props: PropsInterface) {



    const { locale } = props.params
    unstable_setRequestLocale(locale)
    const ar = await getTranslations({ locale, namespace: 'Areas' });
    const adv = await getTranslations({ locale, namespace: 'Advisory' });

    const heroSub = adv('hero.title_b')
    const heroText = adv('hero.text')
    const return_btn = adv('hero.return_btn')



    return (
        <main>
            <Hero locale={locale} return_btn={return_btn} heroTitle={adv('hero.title')} heroSub={heroSub} heroText={heroText} linkEnabled={true} />

            <Areas locale={locale} title={ar('title')} groups={[ar('group0'), ar('group1')]} card0={{ title: ar('card0.title'), problem: ar('card0.problem'), text: ar('card0.text') }} card1={{ title: ar('card1.title'), problem: ar('card1.problem'), text: ar('card1.text') }} card2={{ title: ar('card2.title'), problem: ar('card2.problem'), text: ar('card2.text') }} card3={{ title: ar('card3.title'), problem: ar('card3.problem'), text: ar('card3.text') }} card4={{ title: ar('card4.title'), problem: ar('card4.problem'), text: ar('card4.text') }} card5={{ title: ar('card5.title'), problem: ar('card5.problem'), text: ar('card5.text') }} />

        </main>
    )
}

