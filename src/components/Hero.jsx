import { TypeAnimation } from 'react-type-animation'

export default function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-image" data-aos="zoom-in" data-aos-delay="200">
                <div className="hero-img-wrap">
                    <div className="pink"></div>
                    <div className="hero-img-circle">
                        <img
                            src="Passport.img.jpg"
                            alt="Shivam Fatate"
                            style={{ objectPosition: 'top center', objectFit: 'cover' }}
                        />
                    </div>
                </div>
                <div className="hero-badge">
                    <span>Software Developer</span> Engineer
                </div>
            </div>

            <div className="hero-content">
                <h1 data-aos="fade-up" data-aos-delay="200">
                    Hey! I am<br />
                    <span className="hero-name">Shivam Fatate</span>
                </h1>
                <div className="hero-typing" data-aos="fade-up" data-aos-delay="300">
                    <TypeAnimation
                        sequence={[
                            'Software Engineer', 2000,
                            'Frontend Developer', 2000,
                            'React.JS & Angular Developer', 2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                    />
                </div>
                <p data-aos="fade-up" data-aos-delay="400">
                    Frontend Software Engineer with 1.8+ years of experience in developing scalable and high-performance
                    web applications. Skilled in React.js, TypeScript, Angular and modern UI frameworks. Strong in
                    performance optimization, REST API integration, and responsive UI development.
                </p>
                <div className="hero-btns" data-aos="fade-up" data-aos-delay="500">
                    <button className="btn-primary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                        LEARN MORE
                    </button>
                    <button className="btn-dark" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                        HIRE ME
                    </button>
                    <a className="btn-outline-green" href="/SHIVAM  FATATE.pdf" download>
                        <i className="fas fa-download"></i> RESUME
                    </a>
                </div>
                <div className="hero-socials" data-aos="fade-up" data-aos-delay="600">
                    <a href="https://github.com/Shivamfatate15" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/shivam-fatate" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
                    <a href="https://instagram.com/itz_shivam_1512" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
                </div>
            </div>
        </section>
    )
}
