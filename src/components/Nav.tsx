import type { View } from '../types'

type NavProps = {
  view: View
  onNavigate: (view: View) => void
}

const items: View[] = ['home', 'about', 'projects', 'contact']

export default function Nav({ view, onNavigate }: NavProps) {
    return (
        <nav id="nav">
            {items.map((item) => (
                <button key={item} onClick={() => onNavigate(item)} className={view === item ? 'active' : ''}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
            ))}
            <span>Current view: {view}</span>
        </nav>
    )
}