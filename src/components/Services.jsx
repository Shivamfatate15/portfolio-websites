const services = [
    { icon: 'fab fa-angular', title: 'Angular', desc: 'Building scalable and structured frontend applications using Angular framework with TypeScript and component-based architecture.' },
    { icon: 'fab fa-react', title: 'React JS', desc: 'Creating fast, dynamic and interactive frontend web applications using React JS with hooks and state management.' },
    { icon: 'fab fa-js', title: 'JavaScript', desc: 'Developing interactive and dynamic web experiences with modern JavaScript (ES6+) including async/await and REST API integration.' },
    { icon: 'fas fa-code', title: 'TypeScript', desc: 'Writing type-safe and maintainable code using TypeScript for large-scale frontend and backend applications.' },
    { icon: 'fab fa-html5', title: 'HTML & CSS', desc: 'Writing clean, semantic HTML and modern CSS to build responsive and visually appealing web pages.' },
    { icon: 'fas fa-wind', title: 'Tailwind CSS', desc: 'Building modern, utility-first responsive UI designs rapidly using Tailwind CSS and Material UI.' },
    { icon: 'fas fa-layer-group', title: 'Redux / Context API', desc: 'Managing complex application state efficiently using Redux and Context API in large-scale React applications.' },
    { icon: 'fas fa-database', title: 'MySQL', desc: 'Designing and managing relational databases with optimized queries, joins and structured data models using MySQL.' },
]

export default function Services() {
    return (
        <section className="services" id="services">
            <p className="section-tag" data-aos="fade-up">Services</p>
            <h2 className="section-title" data-aos="fade-up" data-aos-delay="100">What do I offer</h2>
            <p className="section-desc" data-aos="fade-up" data-aos-delay="150">
                I specialize in building modern, responsive web applications with clean code and great user experience.
            </p>
            <div className="services-grid">
                {services.map((s, i) => (
                    <div className="service-card" key={s.title}
                        data-aos="fade-up" data-aos-delay={i * 80}>
                        <div className="service-icon">
                            <i className={s.icon}></i>
                        </div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
