import { useState, useEffect } from 'react'
import { CartProvider } from './context/CartContext'
import CartDrawer from './components/CartDrawer'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Catalog from './components/Catalog'
import About from './components/About'
import FaceAnalyzer from './components/FaceAnalyzer'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )

    document.querySelectorAll('section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <CartProvider>
      <CartDrawer />
      <Navbar activeSection={activeSection} />
      <Hero />
      <Services />
      <Catalog />
      <FaceAnalyzer />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </CartProvider>
  )
}

export default App
