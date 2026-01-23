import React from 'react'
import NavBar from './Components/NavBar'
import Hero from './Components/Hero'
import About from './Components/About'
import Technology from './Components/Technology'
import Exprience from './Components/Exprience'
import Project from './Components/Project'
import Contact from './Components/Contact'
import GalaxyLoader from './Components/GalaxyLoader'
import StarBackground from './Components/StarBackground'
import PhoneNavigation from './Components/PhoneNavigation'
import CustomCursor from './Components/CustomCursor'
import { SoundProvider } from './Components/SoundContext'
import SoundToggle from './Components/SoundToggle'

const App = () => {
  const [loading, setLoading] = React.useState(true);

  return (
    <SoundProvider>
      {loading && <GalaxyLoader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="flex h-screen bg-neutral-950 text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900 animate-fade-in-up overflow-hidden">

          {/* Custom Cursor (Desktop Only) */}
          <div className="hidden lg:block">
            <CustomCursor />
          </div>

          {/* Sound Toggle Button (Fixed Position) */}
          <SoundToggle />

          {/* Background Layer */}
          <div className="fixed top-0 left-0 w-full h-full -z-50 bg-neutral-950">
            <StarBackground />
          </div>

          {/* Left Pane - Phone Navigation (Hidden on Mobile) */}
          <div className="hidden xl:flex w-[400px] h-full flex-col justify-center items-center relative z-10 border-r border-neutral-800/50 bg-black/20 backdrop-blur-sm">
            <PhoneNavigation />
          </div>

          {/* Right Pane - Scrollable Main Content */}
          <div className="flex-1 h-full overflow-y-auto overflow-x-hidden relative z-0 scroll-smooth">
            <div className="container mx-auto px-8 py-8 lg:px-16">
              {/* NavBar remains for generic social links/logo, useful on mobile especially */}
              <NavBar />

              {/* Sections with IDs for Phone Navigation */}
              <section id="hero"><Hero /></section>
              <section id="about"><About /></section>
              <section id="technologies"><Technology /></section>
              <section id="experience"><Exprience /></section>
              <section id="projects"><Project /></section>
              <section id="contact"><Contact /></section>
            </div>
          </div>

        </div>
      )}
    </SoundProvider>
  )
}

export default App
