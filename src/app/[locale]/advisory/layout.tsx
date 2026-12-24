import React from 'react'
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const t = await getTranslations({ locale, namespace: 'Metadata.pages.advisory' });

    return buildPageMetadata({
        locale,
        path: 'advisory',
        title: t('title'),
        description: t('description')
    });
}

const AdvisoryLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main>{children}</main>
    )
}

export default AdvisoryLayout
