import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import PageLoader from './Components/PageLoader'
import Navigation from './Components/Navigation'
import Hero from './Components/Hero'
import Intro from './Components/Intro'
import FeaturedWork from './Components/FeaturedWork'
import Capabilities from './Components/Capabilities'
import About from './Components/About'
import Process from './Components/Process'
import Recognition from './Components/Recognition'
import ContactCTA from './Components/ContactCTA'
import Footer from './Components/Footer'

const App = () => {
  const [loading, setLoading] = useState(true)

  const handleLoadComplete = useCallback(() => {
    setLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <AnimatePresence>
        {loading && <PageLoader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!loading && (
        <div className="animate-fade-in-up">
          <Navigation />
          <main>
            <Hero />
            <Intro />
            <FeaturedWork />
            <Capabilities />
            <About />
            <Process />
            <Recognition />
            <ContactCTA />
          </main>
          <Footer />
        </div>
      )}
    </div>
  )
}

export default App