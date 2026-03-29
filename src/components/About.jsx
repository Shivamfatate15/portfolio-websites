export default function About() {
    return (
        <section className="about" id="about">
            <div className="about-left" data-aos="fade-right" data-aos-delay="100">
                <div className="about-img-wrap">
                    <div className="about-img-frame">
                        <img
                            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=500&fit=crop"
                            alt="Coding Laptop"
                            style={{ objectPosition: 'center' }}
                        />
                    </div>
                    <div className="about-img-accent"></div>
                </div>
            </div>
            <div className="about-right" data-aos="fade-left" data-aos-delay="200">
                <p className="section-tag">About me</p>
                <h2 className="section-title">I am a Passionate Software Developer</h2>
                <p className="section-desc">
                    I'm Shivam Fatate, a Frontend Software Engineer with 1.8+ years of experience building scalable
                    and high-performance web applications. Skilled in React.js, TypeScript, Angular, Tailwind CSS and
                    modern UI frameworks. Strong in performance optimization, REST API integration, and responsive UI
                    development. Experienced in Agile environments and cross-team collaboration.
                </p>
                <div className="about-features">
                    <div className="feature-card" data-aos="flip-left" data-aos-delay="300">
                        <i className="fas fa-briefcase"></i>
                        <h4>Experience</h4>
                        <p>Software Engineer at Maestro Intellect Pvt Ltd, Pune (May 2025 – Mar 2026).</p>
                    </div>
                    <div className="feature-card" data-aos="flip-left" data-aos-delay="450">
                        <i className="fas fa-graduation-cap"></i>
                        <h4>Education</h4>
                        <p>B.Tech from Dr. Babasaheb Ambedkar Technological University, Aurangabad (2023) — 70.6%</p>
                    </div>
                </div>
                <button className="btn-primary" data-aos="fade-up" data-aos-delay="550"
                    onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                    HIRE ME
                </button>
            </div>
        </section>
    )
}
