import Button from './Button'
import type { View } from '../types'

export type HeroProps = {
  onNavigate: (view: View) => void
}

export default function Hero({ onNavigate }: HeroProps) {
    return (
        <section id="hero">
            <h1 className="font-pixel text-2xl text-burn-peach">Hi, I'm Zack <span className="animate-pulse">_</span></h1>
            <p>And this is my first and personal website. :D </p>
            <Button 
                    onClick={() => onNavigate('projects')}
                >
                    See projects
                </Button>
                <Button
                    onClick={() => onNavigate('contact')}
                >
                    See contact
                </Button>
        </section>
    )
}