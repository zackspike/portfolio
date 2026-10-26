import About from './components/About'
import Contact from './components/Contact'
import DevicePlayer from './components/DevicePlayer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'

function App() {

  return (
    <>
      <div className="scanlines">
      <Nav />
      <Hero />
      <About />
      <Projects />
      <DevicePlayer />
      <Contact />
      </div>
    </>
  )
}

export default App
