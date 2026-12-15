import Button from './Button'
import type { View } from '../types'

export type HeroProps = {
  onNavigate: (view: View) => void
}

export default function Hero({ onNavigate }: HeroProps) {
    return (
        <section id="hero" className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div>
                <h1 className="font-pixel text-2xl text-burn-peach">Hi, I'm Zack <span className="animate-pulse">_</span></h1>
                <p>And this is my first and personal website. :D </p>
                <div  className="flex gap-4 mt-4">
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
                </div>
            </div>
            <picture>
                <source srcSet="/zack/zack_dancing.webp" media="(prefers-reduced-motion: no-preference)" type="image/webp" />
                <img src="/zack/zack_dancing_still.png" width={512} height={512} className="size-40 md:size-56" alt="Zack's Mii avatar" />
            </picture>
        </section>
    )
}