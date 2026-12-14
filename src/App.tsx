import { useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import DevicePlayer from './components/DevicePlayer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import type { View } from './types'
import Window from './components/Window'

function App() {
  const [view, setView] = useState<View>("home")
  
  return (
    <>
      <div className="scanlines h-dvh overflow-hidden flex flex-col">
      <Nav view={view} onNavigate={setView} />
      
      <main className="flex-1 min-h-0 overflow-y-auto">
        {view === "home" && (
          <Window title="home.md">
            <Hero onNavigate={setView} />
          </Window>
        )}
        {view === "about" && (
          <Window title="about.md">
            <About />
          </Window>
        )}
        {view === "projects" && (
          <Window title="projects.md">
            <Projects />
          </Window>
        )}
        {view === "contact" && (
          <Window title="contact.md">
            <Contact />
          </Window>
        )}
      </main>

      <DevicePlayer />
      </div>
    </>
  )
}

export default App
