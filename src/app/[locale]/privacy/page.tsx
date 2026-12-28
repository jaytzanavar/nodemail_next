import React from "react";
import Hero from "@/components/Hero/Hero";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { PropsInterface } from "@/app/common/PropsInterface";

type Section = {
  title: string;
  paragraphs: string[];
};

const PrivacyPage = async (props: PropsInterface) => {
  const { locale } = props.params;
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Privacy" });

  const sections = t.raw("sections") as Section[];

  return (
    <div className="bg-white">
      <section className="w-full">
        <Hero
          locale={locale}
          return_btn={t("hero.return_btn")}
          heroTitle={t("hero.title")}
          heroSub={t("hero.title_b")}
          heroText={t("hero.text")}
          linkEnabled={true}
        />
      </section>

      <div className="w-full h-0.5 bg-stone-200"></div>

      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="mb-12 text-base text-ink-500">{t("updated")}</p>

          <div className="flex flex-col gap-12">
            {sections.map((section, idx) => (
              <div key={idx}>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 mb-4">
                  {idx + 1}. {section.title}
                </h2>
                <div className="space-y-4 text-ink-600 text-lg leading-relaxed">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
