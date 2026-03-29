import { useState, useEffect } from 'react'

const links = ['Home', 'About Us', 'Services', 'Skill', 'Work', 'Pricing', 'Testimonial']

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('Home')
    const [dark, setDark] = useState(true)

    useEffect(() => {
        const saved = localStorage.getItem('darkMode')
        const isDark = saved === null ? true : saved === 'true'
        setDark(isDark)
        document.body.classList.toggle('dark', isDark)
    }, [])

    const toggleDark = () => {
        const next = !dark
        setDark(next)
        document.body.classList.toggle('dark', next)
        localStorage.setItem('darkMode', next)
    }

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'services', 'skill', 'work', 'pricing', 'testimonial']
            for (const id of sections) {
                const el = document.getElementById(id)
                if (el) {
                    const rect = el.getBoundingClientRect()
                    if (rect.top <= 80 && rect.bottom >= 80) {
                        setActive(id.charAt(0).toUpperCase() + id.slice(1))
                        break
                    }
                }
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollTo = (name) => {
        const id = name.toLowerCase().replace(' us', '').replace(' ', '')
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        setActive(name)
        setOpen(false)
    }

    return (
        <nav className="navbar">
            <div className="nav-logo-wrap">
                <div className="nav-logo">Shivam<span>Fatate</span></div>
                <button className="dark-toggle" onClick={toggleDark} title="Toggle Dark Mode">
                    {dark ? '☀️' : '🌙'}
                </button>
            </div>
            <ul className={`nav-links ${open ? 'open' : ''}`}>
                {links.map(l => (
                    <li key={l}>
                        <a
                            href={`#${l.toLowerCase().replace(' us', '').replace(' ', '')}`}
                            className={active === l ? 'active' : ''}
                            onClick={(e) => { e.preventDefault(); scrollTo(l) }}
                        >
                            {l}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="nav-right">
                <button className="nav-btn" onClick={() => scrollTo('Contact')}>LETS TALK</button>
                <div className="hamburger" onClick={() => setOpen(!open)}>
                    <span /><span /><span />
                </div>
            </div>
        </nav>
    )
}
