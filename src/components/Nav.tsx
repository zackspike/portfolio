import Button from './Button'
import type { View } from '../types'

type NavProps = {
  view: View
  onNavigate: (view: View) => void
}

const items: View[] = ['home', 'about', 'projects', 'contact']

export default function Nav({ view, onNavigate }: NavProps) {
    return (
        <nav id="nav" className="flex gap-2 p-2 border-b-3 border-shadow-gray bg-khaki-beige">
            {items.map((item) => (
                <Button
                    key={item}
                    onClick={() => onNavigate(item)}
                    active={view === item}
                >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                </Button>
            ))}
        </nav>
    )
}