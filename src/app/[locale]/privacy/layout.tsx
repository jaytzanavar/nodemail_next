import React from 'react'
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const t = await getTranslations({ locale, namespace: 'Metadata.pages.privacy' });

    return buildPageMetadata({
        locale,
        path: 'privacy',
        title: t('title'),
        description: t('description')
    });
}

const PrivacyLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main>{children}</main>
    )
}

export default PrivacyLayout
