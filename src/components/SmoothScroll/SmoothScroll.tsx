"use client"
import { useEffect } from 'react';
import Lenis from 'lenis';

// Eases wheel scrolling across the whole site. Touch scrolling stays native,
// and visitors who ask for reduced motion keep the browser's own scrolling.
const SmoothScroll: React.FC = () => {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({
            lerp: 0.09,
            wheelMultiplier: 1,
            autoRaf: true,
            // In-page links (#contact, #practice-areas) glide to their section
            anchors: true,
            // While the mobile menu locks the page, leave the wheel alone
            prevent: () => document.body.classList.contains('no-scroll'),
        });

        return () => lenis.destroy();
    }, []);

    return null;
};

export default SmoothScroll;
