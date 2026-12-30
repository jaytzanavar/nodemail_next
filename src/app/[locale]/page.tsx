

import Content from "@/components/Content/Content";
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { PropsInterface } from "../common/PropsInterface";
import dynamic from "next/dynamic";
import { buildPageMetadata } from "@/lib/seo";
import AnnulmentTeaser from "@/components/AnnulmentTeaser/AnnulmentTeaser";
import Philosophy from "@/components/Philosophy/Philosophy";
import FirstMeeting from "@/components/FirstMeeting/FirstMeeting";
import { getGoogleReviews } from "@/lib/reviews";

// The page is built ahead of time; it is rebuilt at most once an hour so the
// Google rating in the hero stays current.
export const revalidate = 3600


export async function generateMetadata({ params: { locale } }: any) {

  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return buildPageMetadata({
    locale,
    title: t('title'),
    description: t('description')
  });

}





export default async function Home(props: PropsInterface) {
  const { locale } = props.params
  unstable_setRequestLocale(locale)

  const exp = await getTranslations({ locale, namespace: 'Experience' });
  const ar = await getTranslations({ locale, namespace: 'Areas' });
  const com = await getTranslations({ locale, namespace: 'Communication' });

  // The hero's rating is the figure of the Google listing, never a typed one
  const google = await getGoogleReviews()
  // The site's Greek locale is "gr"; Intl knows it as "el"
  const rating = google.rating !== undefined
    ? new Intl.NumberFormat(locale === 'gr' ? 'el' : locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(google.rating)
    : undefined

  const DynamicSubcontent = dynamic(() => import('../../components/SubContent/Subcontent'), {
    loading: () => <p>Loading...</p>,
  })

  const DynamicAreas = dynamic(() => import('../../components/Areas/Areas'), {
    loading: () => <p>Loading...</p>,
  })

  const DynamicExperience = dynamic(() => import('../../components/Experience/Experience'), {
    loading: () => <p>Loading...</p>,
  })

  const DynamicForms = dynamic(() => import('../../components/Forms/Forms'), {
    loading: () => <p>Loading...</p>,
  })


  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between">

      {/* ── Sector 1: Hero — full-screen intro with call to action ── */}
      <section id="hero" className="w-full scroll-mt-24">
        <Content rating={rating} ratingCount={google.total} />
      </section>

      {/* ── Sector 2: About — firm presentation and specialisation pills ── */}
      <section id="about" className="w-full scroll-mt-24">
        <DynamicSubcontent />
      </section>

      {/* ── Sector 3: Experience — animated stats over background image ── */}
      <section id="experience" className="w-full scroll-mt-24">
        <DynamicExperience title={exp('title')} subtitle={exp('subtitle')} est={exp('est')} business_partners={exp('business_partners')} trusting_clients={exp('trusting_clients')} alt_img={exp('alt_img')} />
      </section>

      {/* ── Our philosophy — brass quote band linking to the responsibilities page ── */}
      <section id="philosophy" className="w-full scroll-mt-24">
        <Philosophy locale={locale} />
      </section>

      {/* ── Sector 4: Practice areas — two labelled rows of three cards ── */}
      <section id="practice-areas" className="w-full scroll-mt-24">
        <DynamicAreas locale={locale} title={ar('title')} groups={[ar('group0'), ar('group1')]} card0={{ title: ar('card0.title'), problem: ar('card0.problem'), text: ar('card0.text') }} card1={{ title: ar('card1.title'), problem: ar('card1.problem'), text: ar('card1.text') }} card2={{ title: ar('card2.title'), problem: ar('card2.problem'), text: ar('card2.text') }} card3={{ title: ar('card3.title'), problem: ar('card3.problem'), text: ar('card3.text') }} card4={{ title: ar('card4.title'), problem: ar('card4.problem'), text: ar('card4.text') }} card5={{ title: ar('card5.title'), problem: ar('card5.problem'), text: ar('card5.text') }} />
      </section>

      {/* ── Sector 5: Featured practices — carousel of annulment, cadastre, civil and EU law ── */}
      <section id="annulment" className="w-full scroll-mt-24">
        <AnnulmentTeaser locale={locale} />
      </section>

      {/* ── First meeting — the four steps from first contact to decision ── */}
      <section id="first-meeting" className="w-full scroll-mt-24">
        <FirstMeeting />
      </section>

      {/* ── Sector 6: Contact — lead form posting to /api/mail ── */}
      <section id="contact" className="w-full scroll-mt-24">
        <DynamicForms title={com('title')} subtitle={com('home_subtitle')} name={com('name')} email={com('email')} phone={com('phone')} subject={com('subject')} message={com('message')} btn={com('btn')} success={com('success')} error={com('error')} required={com('required')} invalidEmail={com('invalid_email')} confidential={com('confidential')} />
      </section>

    </main>
  );
}







