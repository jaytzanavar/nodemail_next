'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image';
import logo from '../../../public/design/logo-mark.png';
import styles from './Header.module.css';
import { useTranslations } from "next-intl";
import ReactCountryFlag from 'react-country-flag'
import { AnimatePresence, motion } from "framer-motion";
import { useRouter, usePathname } from 'next/navigation';
import Icon from '@/components/Icon/Icon';
import { ANNULMENT_PATH, CADASTRE_PATH, EU_LAW_PATH } from '@/lib/routes';

type countryType = { [key: string]: string }

const DEFAULT_COUNTRIES: countryType = { gb: 'GB', fr: 'FR', gr: 'GR' }

// The flags are served from /public/flags, not from the library's default
// CDN, so the page makes no request to a third party for them.
const FLAGS_URL = '/flags/'


const Header = ({ locale }: { locale: string }) => {

  const [openBurger, setOpenBurger] = useState(false)
  const [countryToggle, setCountryToggle] = useState(false)
  const [currentLocale, setCurrentLocale] = useState<any>(DEFAULT_COUNTRIES[locale === 'en' ? 'gb' : locale])
  const t = useTranslations('Header')
  const navItems: { key: string; children?: string[] }[] = [
    { key: 'responsibilities' },
    { key: 'advisory', children: [ANNULMENT_PATH, EU_LAW_PATH, CADASTRE_PATH] },
    { key: 'communication', children: ['careers'] },
  ];
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (key: string) =>
    pathname === `/${locale}/${key}` || pathname?.startsWith(`/${locale}/${key}/`);


  useEffect(() => {
    document.body.classList.toggle('no-scroll', openBurger);
    return () => document.body.classList.remove('no-scroll');
  }, [openBurger]);

  // The burger menu only exists below the lg breakpoint; close it if the
  // window grows past that, and let Escape dismiss it.
  useEffect(() => {
    if (!openBurger) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => desktop.matches && setOpenBurger(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenBurger(false);
    desktop.addEventListener('change', onChange);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', onChange);
      window.removeEventListener('keydown', onKey);
    };
  }, [openBurger]);

  const selectLocale = (loc: string) => {
    const newLocale = loc === 'gb' ? 'en' : loc;
    setCurrentLocale(DEFAULT_COUNTRIES[loc]);
    setCountryToggle(prev => !prev)
    // Keep the current route, only swap the locale segment
    const segments = (pathname || `/${locale}`).split('/');
    segments[1] = newLocale;
    router.push(segments.join('/') || `/${newLocale}`);
  }

  const listVariants = {
    closed: {},
    opened: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } }
  }

  const itemListVariant = {
    closed: { y: -6, opacity: 0 },
    opened: { y: 0, opacity: 1 }
  }

  // One row style for every dropdown (page sub-menus and languages)
  const dropdownPanelClass = 'min-w-[12rem] rounded-lg border border-stone-200 bg-white py-1.5 shadow-lg'
  const dropdownItemClass = 'flex w-full items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-base transition-colors duration-150 hover:bg-paper focus-visible:bg-paper focus-visible:outline-none'

  // At rest the language button is a 44px circle holding only the round flag
  // (9px padding + 1px border each side of a 24px flag). On hover, keyboard
  // focus, or while its menu is open, the label and caret slide out and it
  // becomes a pill.
  const langPillClass = 'group inline-flex h-11 items-center rounded-full border border-stone-200 bg-paper px-[9px] text-[15px] font-semibold text-ink-700 transition-colors duration-200 hover:border-stone-300 hover:bg-white'
  const langLabelOpen = 'ml-2 max-w-[5rem] pr-1.5 opacity-100'
  const langLabelClosed = 'ml-0 max-w-0 pr-0 opacity-0 group-hover:ml-2 group-hover:max-w-[5rem] group-hover:pr-1.5 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[5rem] group-focus-visible:pr-1.5 group-focus-visible:opacity-100'

  const LangDropdown = ({ flagSize }: { flagSize: string }) => (
    <div className='relative'>
      <button type='button' aria-expanded={countryToggle} aria-label={t(currentLocale.toLocaleLowerCase())} className={langPillClass} onClick={() => setCountryToggle(prev => !prev)}>
        <ReactCountryFlag
          countryCode={currentLocale === 'en' ? 'gb' : currentLocale}
          svg
          cdnUrl={FLAGS_URL}
          style={{
            width: flagSize,
            height: flagSize,
            borderRadius: '9999px',
            objectFit: 'cover',
            flexShrink: 0
          }}
          title={t(currentLocale.toLocaleLowerCase())}
        />
        <span className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${countryToggle ? langLabelOpen : langLabelClosed}`}>
          <span className='uppercase'>
            {currentLocale === 'FR' ? 'Fr' : currentLocale === 'GR' ? 'ΕΛ' : 'En'}
          </span>
          <Icon name='chevron-down' className={`h-3 w-3 shrink-0 text-ink-500 transition-transform duration-200 ${countryToggle ? 'rotate-180' : ''}`} />
        </span>
      </button>

      <AnimatePresence>
        {countryToggle &&
          <>
            <div className='fixed inset-0 z-40' onClick={() => setCountryToggle(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className={`absolute top-full right-0 z-50 mt-2 origin-top-right ${dropdownPanelClass}`}>
              <ul className='w-full'>{
                Object.keys(DEFAULT_COUNTRIES).filter(ct => ct.toLocaleLowerCase() !== currentLocale.toLocaleLowerCase()).map(loc => (
                  <li key={loc}>
                    <button type='button' className={`${dropdownItemClass} font-medium text-ink-700`} onClick={() => selectLocale(loc)}>
                      <ReactCountryFlag
                        countryCode={loc}
                        svg
                        cdnUrl={FLAGS_URL}
                        style={{
                          width: '1.25rem',
                          height: '1.25rem',
                          borderRadius: '3px',
                          objectFit: 'cover'
                        }}
                        title={t(loc)}
                      />
                      <span>{t(loc)}</span>
                    </button>
                  </li>
                ))
              }
              </ul>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>
  )

  return (
    <header className='sticky top-0 z-50 bg-paper border-b border-stone-200 shadow-header'>
      <nav className='relative z-20 mx-auto flex h-[72px] lg:h-24 max-w-[1440px] items-center justify-between gap-3 lg:gap-4 xl:gap-6 px-4 sm:px-6 xl:px-10'>
        {/* Logo + Business Name */}
        {/* From xl the logo and the actions each take an equal share of the
            row (flex-1), which keeps the nav links centred. Between lg and xl
            the row is too narrow for that: an equal share is smaller than the
            firm name, which then ran into the first link. There the logo
            keeps its own width, the type is a step smaller, and the actions
            take what is left. */}
        <div className='flex shrink-0 xl:flex-1'>
          <Link locale={locale} href={'/' + locale} aria-label={`${t('firmLine1')} ${t('firmLine2')}`} className='flex shrink-0 items-center gap-3'>
            <Image className='h-9 lg:h-[42px] w-auto' placeholder='blur' src={logo} alt='' />
            <span className='hidden min-[480px]:flex flex-col text-[17px] lg:text-[15px] xl:text-[19px] font-bold leading-[1.25] tracking-[-0.01em] text-navy-900'>
              <span className='whitespace-nowrap'>{t('firmLine1')}</span>
              <span className='whitespace-nowrap'>{t('firmLine2')}</span>
            </span>
          </Link>
        </div>

        {/* Desktop nav, centred. Each link carries its own 12px side padding
            (a wider hover target). */}
        <ul className='hidden lg:flex items-center gap-0.5 xl:gap-1'>
          {navItems.map((item) => (
            <li key={locale + '/' + item.key} className='relative group'>
              <Link locale={locale} aria-current={isActive(item.key) ? 'page' : undefined}
                className={`relative inline-flex h-11 items-center gap-1.5 whitespace-nowrap px-2.5 xl:px-3 text-base xl:text-[17px] transition-colors duration-200 hover:text-navy-900
                  after:absolute after:bottom-1.5 after:left-2.5 after:right-2.5 xl:after:left-3 xl:after:right-3 after:h-0.5 after:origin-left after:bg-brass-500 after:transition-transform after:duration-300 after:ease-lift
                  ${isActive(item.key) ? 'font-semibold text-navy-900 after:scale-x-100' : 'font-medium text-ink-700 after:scale-x-0 hover:after:scale-x-100 group-focus-within:after:scale-x-100'}`}
                href={`/${locale}/${item.key}`}>
                {t(`${item.key}.title`)}
                {item.children && <Icon name='chevron-down' className='h-3 w-3 text-ink-500 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180' />}
              </Link>

              {/* -left-[5px] + 1px border + 16px row padding = the link's 12px
                  (from xl), so the sub-menu text lines up under its parent label */}
              {item.children &&
                <div className='invisible absolute -left-[7px] xl:-left-[5px] top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'>
                  <ul className={dropdownPanelClass}>
                    {item.children.map((child) => (
                      <li key={child}>
                        <Link locale={locale} aria-current={isActive(child) ? 'page' : undefined}
                          className={`${dropdownItemClass} ${isActive(child) ? 'font-semibold text-navy-900' : 'font-medium text-ink-700'}`}
                          href={`/${locale}/${child}`}>
                          {t(`${child}.title`)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              }
            </li>
          ))}
        </ul>

        {/* Desktop actions: language pill + CTA (same 44px height) */}
        <div className='hidden lg:flex lg:flex-1 items-center justify-end gap-2 xl:gap-3'>
          <LangDropdown flagSize='1.5rem' />
          <Link locale={locale} href={`/${locale}/communication`}
            className='inline-flex h-11 items-center whitespace-nowrap rounded-lg bg-brass-500 px-4 xl:px-5 text-base xl:text-[17px] font-semibold text-navy-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass-600'>
            {t('cta')}
          </Link>
        </div>

        {/* Mobile: language pill + burger. The burger is a 44px target; its
            negative margin puts the icon itself on the page gutter. */}
        <div className='lg:hidden flex items-center gap-1'>
          <LangDropdown flagSize='1.5rem' />
          <button
            type='button'
            aria-label='Toggle menu'
            aria-expanded={openBurger}
            aria-controls='mobile-menu'
            onClick={() => setOpenBurger(prev => !prev)}
            className='-mr-[9px] flex h-11 w-11 items-center justify-center text-navy-900 transition-colors duration-200 hover:text-brass-600'>
            <span className='relative block h-[18px] w-[26px]'>
              <span className={`${styles.menu_button_line} ${styles.top} ${openBurger ? styles.on_menu_top : ''}`}></span>
              <span className={`${styles.menu_button_line} ${styles.mid} ${openBurger ? styles.on_menu_mid : ''}`}></span>
              <span className={`${styles.menu_button_line} ${styles.botm} ${openBurger ? styles.on_menu_botm : ''}`}></span>
            </span>
          </button>
        </div>
      </nav>


      {/* Mobile menu: drops from under the header and fills the rest of the
          screen. It scrolls on its own when the list is taller than the
          viewport; the bottom padding keeps the last row clear of the edge. */}
      <AnimatePresence>
        {openBurger &&
          <motion.div
            id='mobile-menu'
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className='absolute inset-x-0 top-full z-10 h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-stone-200 bg-paper lg:hidden'>
            <motion.ul
              className='mx-auto flex max-w-[1200px] flex-col px-4 pb-16 pt-2 sm:px-6'
              variants={listVariants}
              initial="closed"
              animate="opened">
              {
                navItems.map((item) =>
                  <motion.li variants={itemListVariant} key={locale + '/' + item.key} className='border-b border-stone-200 py-3'>
                    <Link locale={locale} aria-current={isActive(item.key) ? 'page' : undefined} onClick={() => setOpenBurger(false)}
                      className={`block py-2 font-display text-2xl leading-tight ${isActive(item.key) ? 'font-semibold text-navy-900' : 'font-medium text-ink-700'} hover:text-brass-600 transition-colors duration-200`}
                      href={`/${locale}/${item.key}`}>{t(`${item.key}.title`)}</Link>
                    {item.children &&
                      <ul className='mb-1 mt-1 border-l border-stone-300 pl-4'>
                        {item.children.map((child) =>
                          <li key={child}>
                            <Link locale={locale} aria-current={isActive(child) ? 'page' : undefined} onClick={() => setOpenBurger(false)}
                              className={`block py-2.5 text-lg leading-snug ${isActive(child) ? 'font-semibold text-navy-900' : 'font-medium text-ink-600'} hover:text-brass-600 transition-colors duration-200`}
                              href={`/${locale}/${child}`}>{t(`${child}.title`)}</Link>
                          </li>
                        )}
                      </ul>
                    }
                  </motion.li>
                )
              }
              <motion.li variants={itemListVariant} className='pt-6'>
                <Link locale={locale} href={`/${locale}/communication`} onClick={() => setOpenBurger(false)}
                  className='flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brass-500 px-5 text-[17px] font-semibold text-navy-950 shadow-sm transition-colors duration-200 hover:bg-brass-600'>
                  <Icon name='scale' className='h-[17px] w-[17px]' />
                  {t('cta')}
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>}
      </AnimatePresence>
    </header>

  )
}

export default Header
