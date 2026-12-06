import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import {
  About,
  Contact,
  Experience,
  Projects,
  Skills,
} from './components/PortfolioSections'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
