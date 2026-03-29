const projects = [
    {
        icon: 'fas fa-shopping-cart',
        title: 'E-Commerce Web Application',
        category: 'React.js · HTML · CSS · Redux · Context API · REST API',
        period: 'May 2025 – Mar 2026',
        desc: 'Developed and maintained a responsive e-commerce platform using React.js. Integrated REST APIs using Axios and Fetch, managed state with Redux and Context API. Improved performance using lazy loading and memoization techniques.',
    },
    {
        icon: 'fas fa-utensils',
        title: 'Food Restaurant Web Application',
        category: 'React.js · TypeScript · Tailwind CSS',
        period: 'Jul 2024 – Apr 2025',
        desc: 'Built a food restaurant web app using React.js, TypeScript and Tailwind CSS. Implemented dynamic menu and ordering functionality with fully responsive UI for better user interaction.',
    },
    {
        icon: 'fas fa-user-circle',
        title: 'Personal Portfolio Website',
        category: 'React.js · Vite · CSS · HTML · JavaScript · Node.js ',
        period: 'Mar 2026 – Present',
        desc: 'Designed and developed a personal portfolio website using React.js and Vite for fast build performance. Features smooth animations, responsive design, contact form with API integration and dynamic project showcase.',
    },
]

export default function Portfolio() {
    return (
        <section className="portfolio" id="work">
            <p className="section-tag" data-aos="fade-up">Portfolio</p>
            <h2 className="section-title" data-aos="fade-up" data-aos-delay="100">My Projects</h2>
            <p className="section-desc" style={{ margin: '0 auto' }} data-aos="fade-up" data-aos-delay="150">
                Here are some of the projects I have built using React.js, Next.js, TypeScript and more.
            </p>
            <div className="portfolio-grid">
                {projects.map((p, i) => (
                    <div className="portfolio-card" key={p.title}
                        data-aos="fade-up" data-aos-delay={i * 180}>
                        <div className="portfolio-card-inner">
                            <i className={p.icon}></i>
                            <h3>{p.title}</h3>
                            <p style={{ fontSize: '0.75rem', color: '#2bbfa4', margin: '0.3rem 0 0.8rem', fontWeight: 600 }}>{p.period}</p>
                            <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: '1.7' }}>{p.desc}</p>
                            <p style={{ fontSize: '0.78rem', color: '#8a9bb0', marginTop: '1rem', fontStyle: 'italic' }}>
                                🛠 {p.category}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
