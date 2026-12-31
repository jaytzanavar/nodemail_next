
'use client'
import React, { useEffect, useRef, useState } from 'react'
import CountUp from "react-countup";
import themis_img from "../../../public/design/img-themis.jpg";
import Image from 'next/image';
import { ParallaxPicture } from '@/components/Parallax/Parallax';



const Experience = ({ title, subtitle, est, business_partners, trusting_clients, alt_img }: { title: string, subtitle: string, est: string, business_partners: string, trusting_clients: string, alt_img: string }) => {

    const ref = useRef<null | HTMLDivElement>(null)
    const [intersecting, setIntersecting] = useState(false)

    useEffect(() => {
        let observerRefValue: null | HTMLDivElement | Element = null;
        if (ref.current) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    setIntersecting(true)
                } else {
                    setIntersecting(false)
                }

                if (entries[0].intersectionRatio > 0)
                    observer.unobserve(ref.current as Element)
            }, {
                threshold: 0.5
            })

            observer.observe(ref.current)
            observerRefValue = ref.current

            return () => {
                if (observerRefValue) {
                    observer.unobserve(observerRefValue)
                }
            }

        }

    }, [])

    const stats = [
        // A year is a date, not a quantity: it is shown as is, never counted up
        { end: 2010, suffix: '', label: est, counts: false },
        // The win rate is in the hero, just above; it is not repeated here
        { end: 10, suffix: '+', label: business_partners, counts: true },
        { end: 1200, suffix: '+', label: trusting_clients, counts: true },
    ]

    return (
        <div className='w-full bg-navy-900 px-4 sm:px-6 lg:px-10 pt-16 lg:pt-24 pb-12 lg:pb-16 text-[#EAF1F5]'>
            <div className='mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16'>
                <div>
                    <h2 className='font-display text-[34px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-[#FBF7EF]'>
                        {title}
                    </h2>
                    <p className='mt-5 max-w-2xl text-[19px] sm:text-xl leading-relaxed text-[#EAF1F5]/85'>
                        {subtitle}
                    </p>

                    <div ref={ref} className='mt-11 grid grid-cols-2 gap-8 sm:grid-cols-3'>
                        {stats.map(stat => (
                            <div key={stat.label}>
                                <div className='font-numeric tabular-nums text-[40px] lg:text-[48px] font-bold leading-none text-brass-400'>
                                    {!stat.counts ? stat.end : intersecting ? <CountUp duration={1.5} end={stat.end} separator=',' /> : 0}{stat.suffix}
                                </div>
                                <div className='mt-3 text-lg font-bold leading-snug text-[#EAF1F5]'>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <ParallaxPicture className='aspect-[3/4] w-full max-h-[560px] rounded-2xl shadow-card-dark'>
                        <Image placeholder='blur' src={themis_img} alt={alt_img} sizes='(max-width: 1024px) 100vw, 40vw'
                            fill className='object-cover' />
                    </ParallaxPicture>
                </div>
            </div>
        </div>
    )
}

export default Experience
