"use client"
import { useRouter } from 'next/navigation';
import React from 'react'
import { usePathname } from 'next/navigation'

// Primary action: flat brass fill with navy text, matching the header and hero CTAs.
const Button = ({ type, label = '', disabled = false, size = 'md', link }: { type: "button" | "submit" | "reset" | undefined, label: any | string, disabled: boolean, size: string, link: string | null }) => {
    const router = useRouter();
    const path = usePathname()

    const handleClick = () => {
        router.push(`${path}/${link}`)
    }

    const sizeClass = size === 'xl'
        ? 'min-h-[56px] min-w-[10rem] px-8 text-lg'
        : size === 'lg'
            ? 'min-h-[48px] px-6 text-[17px]'
            : 'min-h-[44px] px-5 text-base'

    const buttonClass = `inline-flex items-center justify-center gap-2 rounded-lg bg-brass-500 font-semibold text-navy-950
      transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass-600 active:translate-y-0
      disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-brass-500
      ${sizeClass}`

    return type === "submit" ? (
      <button disabled={disabled} type={type} className={buttonClass}>
        {label}
      </button>
    ) : (
      <button disabled={disabled} type={type} onClick={handleClick} className={buttonClass}>
        {label}
      </button>
    )
}

export default Button
