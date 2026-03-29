import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Hobbies from './components/Hobbies'
import Services from './components/Services'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Pricing from './components/Pricing'
import Testimonial from './components/Testimonial'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    useEffect(() => {
        AOS.init({ duration: 900, once: false, easing: 'ease-out-quart', offset: 80 })
    }, [])

    return (
        <>
        <div>
        
            <Navbar />
            <Hero />
            <About />
            <Stats />
            <Hobbies />
            <Services />
            <Skills />
            <Portfolio />
            <Pricing />
            <Testimonial />
            <Contact />
            <Footer />
        </div>
        </>
    )
}

export default App
