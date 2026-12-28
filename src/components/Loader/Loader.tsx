import Image from 'next/image';
import { useTranslations } from 'next-intl';
import logo from '../../../public/design/logo-mark.png';

export default function Loading() {
    const t = useTranslations('Header');

    return (
        <div role="status" className="fixed inset-0 bg-paper z-[10000] flex items-center justify-center px-6">
            <div className="flex flex-col items-center gap-7">
                {/* Ring spinning around the logo */}
                <div className="relative flex h-28 w-28 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[3px] border-stone-200"></div>
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-brass-500 motion-safe:animate-spin"></div>
                    <Image src={logo} alt="" priority sizes="56px"className="h-14 w-14 object-contain" />
                </div>

                {/* Firm name */}
                <p className="flex flex-col text-center text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-navy-900">
                    <span>{t('firmLine1')}</span>
                    <span>{t('firmLine2')}</span>
                </p>
                <span className="sr-only">Loading…</span>
            </div>
        </div>
    );
}
