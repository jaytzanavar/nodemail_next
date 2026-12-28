'use client'
import React, { useEffect, useRef, useState } from 'react'

// The firm's areas of specialisation. The pills rise in one after another
// when the list scrolls into view, and fill with navy on hover.
const SpecialtyPills = ({ pills }: { pills: string[] }) => {
    const ref = useRef<HTMLUListElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (!('IntersectionObserver' in window)) {
            setVisible(true)
            return
        }
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                setVisible(true)
                observer.disconnect()
            }
        }, { threshold: 0.3 })
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <ul ref={ref} className='mt-7 flex flex-wrap gap-3'>
            {pills.map((pill, i) => (
                <li key={pill}
                    style={{ transitionDelay: visible ? `${i * 110}ms` : '0ms' }}
                    className={`transition-all duration-700 ease-lift motion-reduce:transition-none ${visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100'}`}>
                    <span className='group relative inline-flex cursor-default items-center gap-2.5 overflow-hidden rounded-full border border-navy-200 bg-white px-4 py-2 text-[16px] font-semibold text-navy-800 shadow-sm transition-all duration-300 ease-lift hover:-translate-y-0.5 hover:border-navy-800 hover:text-brass-100 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
                        {/* Navy fill that sweeps in from the left on hover */}
                        <span aria-hidden='true' className='absolute inset-0 origin-left scale-x-0 rounded-full bg-navy-800 transition-transform duration-500 ease-lift group-hover:scale-x-100 motion-reduce:transition-none'></span>
                        <span aria-hidden='true' className='relative h-1.5 w-1.5 rounded-full bg-brass-500 transition-transform duration-300 group-hover:scale-150 motion-reduce:transition-none'></span>
                        <span className='relative'>{pill}</span>
                    </span>
                </li>
            ))}
        </ul>
    )
}

export default SpecialtyPills
