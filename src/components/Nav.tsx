import type { Dispatch, SetStateAction } from 'react'
import type { View } from '../types'

type NavProps = {
  view: View
  setView: Dispatch<SetStateAction<View>>
}

export default function Nav({ view, setView}: NavProps) {
    return (
        <nav id="nav">
            <button onClick={() => setView('home')}>Home</button>
            <button onClick={() => setView('about')}>About</button>
            <button onClick={() => setView('projects')}>Projects</button>
            <button onClick={() => setView('contact')}>Contact</button>
            <span>Current view: {view}</span>
        </nav>
    )
}