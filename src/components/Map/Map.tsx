'use client'
import dynamic from 'next/dynamic'

// Leaflet touches `window` at import time, so the map can only load in the
// browser. This wrapper exists because `ssr: false` is not allowed directly
// in server components like Footer.
const LeafletMap = dynamic(() => import('./LeafletMap'), {
    ssr: false,
    // A spinner, not words: this text would show in English on every language
    loading: () => (
        <span
            aria-hidden
            className='block h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white/60'
        />
    )
})

export default LeafletMap
