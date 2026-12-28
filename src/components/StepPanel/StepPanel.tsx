'use client'
import React, { useId, useRef, useState } from 'react'
import Icon from '@/components/Icon/Icon'

type StepPanelProps = {
    label: string
    prev: string
    next: string
    steps: { title: string; content: React.ReactNode }[]
}

// Numbered steps shown one at a time. Every step is rendered into the HTML and
// only hidden, so search engines still see the full text.
const StepPanel = ({ label, prev, next, steps }: StepPanelProps) => {
    const [active, setActive] = useState(0)
    const tabs = useRef<(HTMLButtonElement | null)[]>([])
    const id = useId()

    const onKeyDown = (e: React.KeyboardEvent) => {
        const last = steps.length - 1
        const target = {
            ArrowRight: active === last ? 0 : active + 1,
            ArrowLeft: active === 0 ? last : active - 1,
            Home: 0,
            End: last,
        }[e.key]
        if (target === undefined) return
        e.preventDefault()
        setActive(target)
        tabs.current[target]?.focus()
    }

    const navButton = 'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[17px] font-semibold transition-colors duration-200 disabled:invisible'

    return (
        <div className='overflow-hidden rounded-2xl border border-stone-200'>
            <div role='tablist' aria-label={label} onKeyDown={onKeyDown} className='grid grid-cols-4 border-b border-stone-200 bg-paper'>
                {steps.map((step, idx) => {
                    const selected = idx === active
                    return (
                        <button
                            key={step.title}
                            ref={(el) => { tabs.current[idx] = el }}
                            type='button'
                            role='tab'
                            id={`${id}-tab-${idx}`}
                            aria-controls={`${id}-panel-${idx}`}
                            aria-selected={selected}
                            aria-label={`${idx + 1}. ${step.title}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActive(idx)}
                            className={`flex items-center justify-center gap-3 border-b-2 px-2 py-4 text-left text-[17px] font-semibold leading-snug transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brass-600 lg:justify-start lg:px-6
                                ${selected ? 'border-brass-500 bg-white text-navy-900' : 'border-transparent text-ink-600 hover:text-navy-900'}`}>
                            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-bold transition-colors duration-200 ${selected ? 'bg-navy-800 text-brass-100' : 'bg-stone-200 text-ink-700'}`}>
                                {idx + 1}
                            </span>
                            <span className='hidden lg:inline'>{step.title}</span>
                        </button>
                    )
                })}
            </div>

            {steps.map((step, idx) => (
                <div
                    key={step.title}
                    role='tabpanel'
                    id={`${id}-panel-${idx}`}
                    aria-labelledby={`${id}-tab-${idx}`}
                    hidden={idx !== active}
                    className='bg-white px-5 py-7 sm:px-8 lg:min-h-[330px]'>
                    <h2 className='mb-4 text-2xl font-extrabold leading-tight text-navy-900 lg:sr-only'>{step.title}</h2>
                    {step.content}
                </div>
            ))}

            <div className='flex items-center justify-between border-t border-stone-200 bg-white px-3 py-3 sm:px-6'>
                <button type='button' disabled={active === 0} onClick={() => setActive(active - 1)}
                    className={`${navButton} text-navy-800 hover:bg-paper`}>
                    <Icon name='arrow-right' className='h-4 w-4 rotate-180' />
                    {prev}
                </button>
                <button type='button' disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}
                    className={`${navButton} bg-navy-800 text-brass-100 hover:bg-navy-900`}>
                    {next}
                    <Icon name='arrow-right' className='h-4 w-4' />
                </button>
            </div>
        </div>
    )
}

export default StepPanel
