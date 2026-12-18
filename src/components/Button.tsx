import type { ReactNode } from 'react'

type ButtonProps = {
    onClick: () => void
    children: ReactNode
    active?: boolean
    toggle?: boolean
}

export default function Button({ onClick, children, active = false, toggle }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            aria-current={ active && !toggle ? "page" : undefined }
            aria-pressed={toggle ? active : undefined}
            className={`pixel-box px-3 py-1 gap-4 font-silkscreen ${
                active ? 
                'bg-burn-peach' 
                : 'bg-ivory hover:bg-rosy-copper hover:text-ivory'
            }`}
        >
            {children}
        </button>
    )
}
