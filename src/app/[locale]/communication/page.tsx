import React from 'react'
import Forms from '@/components/Forms/Forms'
import Hero from '@/components/Hero/Hero'
import Icon, { IconName } from '@/components/Icon/Icon'
import { getTranslations } from 'next-intl/server'
import { PropsInterface } from '@/app/common/PropsInterface'
import { FIRM_EMAIL, FIRM_PHONE, FIRM_PHONE_HREF } from '@/lib/firm'

const CommunicationPage = async (props: PropsInterface) => {
    const { locale } = props.params
    const com = await getTranslations({ locale, namespace: 'Communication' });

    const reasons: Array<{ icon: IconName, title: string, text: string }> = [
        { icon: 'clock', title: com('info.response_title'), text: com('info.response_text') },
        { icon: 'users', title: com('info.team_title'), text: com('info.team_text') },
        { icon: 'shield', title: com('info.confidential_title'), text: com('info.confidential_text') },
    ]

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
                />
            </section>

            {/* Info Section */}
            <section id='why-contact' className='w-full bg-paper scroll-mt-24'>
                <div className='mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-16 lg:py-20'>
                    <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink-900'>
                        {com('why_choose')}
                    </h2>

                    <ul className='mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3'>
                        {reasons.map(reason => (
                            <li key={reason.title} className='flex gap-4'>
                                <span className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800'>
                                    <Icon name={reason.icon} className='h-5 w-5' />
                                </span>
                                <div>
                                    <h3 className='text-lg font-bold text-ink-900'>{reason.title}</h3>
                                    <p className='mt-1.5 text-[15px] leading-relaxed text-ink-700'>{reason.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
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
                />
            </section>

            {/* Direct contact — phone & email of the business */}
            <section id='urgent-help' className='w-full bg-navy-900 px-4 sm:px-6 py-14 sm:py-16 text-center scroll-mt-24'>
                <h2 className='font-display text-[28px] sm:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#FBF7EF]'>
                    {com('cta_section.title')}
                </h2>
                <p className='mx-auto mt-4 max-w-xl text-base sm:text-[17px] leading-relaxed text-white/80'>
                    {com('cta_section.text')}
                </p>

                <div className='mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4'>
                    <a href={FIRM_PHONE_HREF}
                        className='inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brass-500 px-6 py-3.5 text-base font-semibold text-navy-950 transition-colors duration-200 hover:bg-brass-400'>
                        <Icon name='phone' className='h-[17px] w-[17px]' />
                        {FIRM_PHONE}
                    </a>
                    <a href={`mailto:${FIRM_EMAIL}`}
                        className='inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10'>
                        <Icon name='mail' className='h-[17px] w-[17px]' />
                        {FIRM_EMAIL}
                    </a>
                </div>

                <p className='mt-6 text-[15px] text-white/70'>
                    {com('cta_section.availability')}
                </p>
            </section>
        </div>
    )
}

export default CommunicationPage
