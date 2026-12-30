import { Hanken_Grotesk, Inter, Lato, Playfair_Display, Noto_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import './globals.css'
import Header from "@/components/Header/Header";
import UtilityBar from "@/components/UtilityBar/UtilityBar";
import Footer from "@/components/Footer/Footer";
import FloatingContact from "@/components/FloatingContact/FloatingContact";
import MobileActionBar from "@/components/MobileActionBar/MobileActionBar";
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { Suspense } from "react";
import Loading from "@/components/Loader/Loader";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { LOCALES, SITE_URL, languageTag } from "@/lib/seo";
import FirmJsonLd from "@/components/FirmJsonLd/FirmJsonLd";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";

// Latin (English, French) is set in Hanken Grotesk and Playfair Display.
// Neither has Greek glyphs, so each is paired with a Greek-capable face that
// the browser picks per character: Inter for text, Noto Serif for headings.
// adjustFontFallback is off on the Latin faces because the generated local
// fallback would otherwise catch the Greek characters before the paired face.
//
// Only three files are preloaded, the ones the hero needs on every language:
// Hanken Grotesk, and Playfair Display upright and italic. `subsets` lists
// what is preloaded, not what is available: the other subsets (latin-ext) and
// the faces marked `preload: false` still load, but only when the page uses a
// character from them, so they no longer compete with the hero image.

// Text face (Latin)
const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-sans'
})

// Text face (Greek)
const inter = Inter({
  subsets: ['greek'],
  preload: false,
  display: 'swap',
  variable: '--font-sans-greek'
})

// Heading face (Latin), via the `font-display` Tailwind utility
const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-display'
})

// Heading face (Greek). `greek-ext` carries the polytonic accents of the
// ancient Greek quote in the Philosophy section.
const notoSerif = Noto_Serif({
  subsets: ['greek', 'greek-ext'],
  style: ['normal', 'italic'],
  preload: false,
  display: 'swap',
  variable: '--font-display-greek'
})

// Figures (stats, years, counters), via the `font-numeric` Tailwind utility
const lato = Lato({
  subsets: ['latin'],
  weight: ['700', '900'],
  preload: false,
  display: 'swap',
  variable: '--font-numeric'
})


// Every page is built ahead of time, once per language, instead of being
// rendered again on each visit. For this to hold, the layout and each page
// must call unstable_setRequestLocale before using translations.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {

  const t = await getTranslations({ locale, namespace: 'Metadata' });

  // Canonical and hreflang are set per page (see buildPageMetadata), because
  // a layout cannot know which page it is wrapping.
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
    manifest: '/site.webmanifest',
    // Renders <meta name="google-site-verification" content="..."> on every
    // page. The token comes from Search Console (Ownership verification,
    // HTML tag) and is public, so it is written here directly.
    verification: { google: 'PsXFeILersYB-C80qqsz_LHCfvY-EHpQ7kuIUdt9Fno' },
  }
}


interface RootLayoutProps {
  children: React.ReactNode;
  params: {
    locale: string
  }
}

export default function RootLayout({
  children,
  params: { locale }
}: Readonly<RootLayoutProps>) {
  unstable_setRequestLocale(locale)
  const messages = useMessages()


  return (
    <html lang={languageTag(locale)}>

      <body className={`${hanken.variable} ${inter.variable} ${playfair.variable} ${notoSerif.variable} ${lato.variable} font-sans bg-paper min-h-screen overflow-x-hidden`}>
        <FirmJsonLd locale={locale} />
        <SmoothScroll />
        <Suspense fallback={<Loading />}>
          <NextIntlClientProvider locale={locale} messages={messages} >
            <UtilityBar />
            <Header locale={locale}
            />
            <FloatingContact locale={locale} />
          </NextIntlClientProvider>
          <section>
            {children}
          </section>
          <Footer />
          <MobileActionBar locale={locale} />
        </Suspense>
        <Analytics />
        <SpeedInsights />
        <script
          dangerouslySetInnerHTML={{
            __html: `requestAnimationFrame(function(){document.documentElement.classList.add('loaded');});`,
          }}
        />
      </body>

    </html>
  );
}
