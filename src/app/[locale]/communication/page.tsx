import React from 'react'
import Forms from '@/components/Forms/Forms'
import Hero from '@/components/Hero/Hero'
import Icon from '@/components/Icon/Icon'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { PropsInterface } from '@/app/common/PropsInterface'
import { FIRM_EMAIL, FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

const CommunicationPage = async (props: PropsInterface) => {
    const { locale } = props.params
    unstable_setRequestLocale(locale)
    const com = await getTranslations({ locale, namespace: 'Communication' });

    return (
        <div className='bg-paper'>
            {/* Hero Section */}
            <section id='contact' className='w-full scroll-mt-24'>
                <Hero
                    locale={locale}
                    return_btn={com('hero.return_btn')}
                    heroTitle={com('hero.title')}
                    heroSub={com('hero.title_b')}
                    heroText={com('hero.text')}
                    linkEnabled={true}
                    image='/clients.webp'
                    imagePosition='50% 58%'
                />
            </section>

            {/* Contact Form Section */}
            <section id='contact-form' className='w-full scroll-mt-24'>
                <Forms
                    title={com('title')}
                    subtitle={com('form_section.subtitle')}
                    name={com('name')}
                    email={com('email')}
                    phone={com('phone')}
                    subject={com('subject')}
                    message={com('message')}
                    btn={com('btn')}
                    success={com('success')}
                    error={com('error')}
                    required={com('required')}
                    invalidEmail={com('invalid_email')}
                    confidential={com('confidential')}
                />
            </section>

            {/* Direct contact — phone & email of the business */}
            <section id='urgent-help' className='w-full bg-navy-900 px-4 sm:px-6 py-14 sm:py-16 text-center scroll-mt-24'>
                <h2 className='font-display text-[28px] sm:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#FBF7EF]'>
                    {com('cta_section.title')}
                </h2>
                <p className='mx-auto mt-4 max-w-xl text-lg sm:text-[19px] leading-relaxed text-white/80'>
                    {com('cta_section.text')}
                </p>

                <div className='mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4'>
                    <a href={FIRM_PHONE_HREF}
                        className='inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-lg font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'>
                        <Icon name='phone' className='h-[17px] w-[17px]' />
                        {FIRM_PHONE}
                    </a>
                    <a href={`mailto:${FIRM_EMAIL}`}
                        className='inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white/10'>
                        <Icon name='mail' className='h-[17px] w-[17px]' />
                        {FIRM_EMAIL}
                    </a>
                </div>

                <p className='mt-6 text-[17px] text-white/70'>
                    {com('cta_section.availability')}
                </p>
            </section>
        </div>
    )
}

export default CommunicationPage
