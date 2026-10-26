import type { ReactNode } from "react"

type WindowProps = {
    title: string
    children: ReactNode
}

export default function Window({ title, children }: WindowProps) {
    return (
        <div className="pixel-box bg-ivory m-4">
            <div className="bg-khaki-beige border-b-3 border-shadow-gray px-3 py-1 font-silkscreen">{title}</div>
            <div className="p-4">{children}</div>
        </div>
    )
}