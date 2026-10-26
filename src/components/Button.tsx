import type { ReactNode } from 'react'

type ButtonProps = {
    onClick: () => void
    children: ReactNode
    active?: boolean
}

export default function Button({ onClick, children, active = false }: ButttonProps) {
    return (
        <button
            onClick={onClick}
            aria-current={active ? 'page' : undefined}
            className={`pixel-box px-3 py-1 font-silkscreen ${
                active ? 
                'bg-burn-peach' 
                : 'bg-ivory hover:bg-rosy-copper hover:text-ivory'
            }`}
        >
            {children}
        </button>
    )
}
