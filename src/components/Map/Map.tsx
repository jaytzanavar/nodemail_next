'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

// Leaflet touches `window` at import time, so the map can only load in the
// browser. This wrapper exists because `ssr: false` is not allowed directly
// in server components like Footer.
const LeafletMap = dynamic(() => import('./LeafletMap'), {
    ssr: false,
    // A spinner, not words: this text would show in English on every language
    loading: () => <Spinner />
})

function Spinner() {
    return (
        <span className='flex h-full w-full items-center justify-center'>
            <span
                aria-hidden
                className='block h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white/60'
            />
        </span>
    )
}

// The map sits in the footer, so most visitors never reach it. Neither the
// Leaflet code nor the OpenStreetMap tiles are requested until the map is
// about to scroll into view. Until then the visitor's browser makes no
// connection to OpenStreetMap (the privacy page says so; keep the two in step).
const Map = () => {
    const ref = useRef<HTMLDivElement>(null)
    const [near, setNear] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const observer = new IntersectionObserver((entries) => {
            if (entries.some(entry => entry.isIntersecting)) {
                setNear(true)
                observer.disconnect()
            }
        }, { rootMargin: '300px' })
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={ref} className='h-full w-full'>
            {near ? <LeafletMap /> : <Spinner />}
        </div>
    )
}

export default Map
