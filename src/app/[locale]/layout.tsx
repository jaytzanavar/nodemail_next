import { Commissioner, Noto_Serif_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import './globals.css'
import Header from "@/components/Header/Header";
import UtilityBar from "@/components/UtilityBar/UtilityBar";
import Footer from "@/components/Footer/Footer";
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { Suspense } from "react";
import Loading from "@/components/Loader/Loader";
import { getTranslations } from "next-intl/server";
import { SITE_URL, languageTag } from "@/lib/seo";

// Both faces cover Latin (incl. French accents) and Greek, so every locale
// is set in the same typefaces.

// Text face
const sans = Commissioner({
  subsets: ['latin', 'latin-ext', 'greek'],
  display: 'swap',
  variable: '--font-sans'
})

// Display serif for headings, via the `font-display` Tailwind utility
const display = Noto_Serif_Display({
  subsets: ['latin', 'latin-ext', 'greek'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display'
})


export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {

  const t = await getTranslations({ locale, namespace: 'Metadata' });

  // Canonical and hreflang are set per page (see buildPageMetadata), because
  // a layout cannot know which page it is wrapping.
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    icons: { icon: '/favicon.ico' },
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
  const messages = useMessages()


  return (
    <html lang={languageTag(locale)}>

      <body className={`${sans.className} ${sans.variable} ${display.variable} font-sans bg-paper min-h-screen overflow-x-hidden`}>
        <Suspense fallback={<Loading />}>
          <NextIntlClientProvider locale={locale} messages={messages} >
            <UtilityBar />
            <Header locale={locale}
            />
          </NextIntlClientProvider>
          <section>
            {children}
          </section>
          <Footer />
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
