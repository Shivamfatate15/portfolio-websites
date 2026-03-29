const skillList = [
    { name: 'React JS', level: 92 },
    { name: 'Angular', level: 85 },
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'TypeScript', level: 82 },
    { name: 'HTML & CSS', level: 95 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'Redux / Context API', level: 80 },
    { name: 'Core Java', level: 75 },
    { name: 'MySQL', level: 78 },
]

export default function Skills() {
    return (
        <section className="skills" id="skill">
            <div className="skills-left" data-aos="fade-right">
                <p className="section-tag">my skill</p>
                <h2 className="section-title">I am expert in</h2>
                <p className="section-desc">
                    Skilled in React.js, Angular, TypeScript, JavaScript, Tailwind CSS, Material UI and Bootstrap.
                    Strong in Redux, Context API, REST APIs, performance optimization and responsive design.
                    Proficient in Git, Swagger, VS Code and Eclipse.
                </p>
                <br />
                <div className="cert-card" data-aos="fade-up" data-aos-delay="200">
                    <i className="fas fa-briefcase"></i>
                    Software Engineer — Maestro Intellect Pvt Ltd, Pune (May 2025 – Mar 2026)
                </div>
                <div className="cert-card" data-aos="fade-up" data-aos-delay="280">
                    <i className="fas fa-briefcase"></i>
                    Software Developer — Deeporion Technology, Pune (Jul 2024 – Apr 2025)
                </div>
                <div className="cert-card" data-aos="fade-up" data-aos-delay="350">
                    <i className="fas fa-certificate"></i>
                    Software Developer Intern — Hefshine Software Pvt Ltd, Pune (Sept 2023 – Jul 2024)
                </div>
            </div>
            <div className="skills-right">
                {skillList.map((s, i) => (
                    <div className="skill-item" key={s.name}
                        data-aos="fade-left" data-aos-delay={i * 80}>
                        <div className="skill-header">
                            <span>{s.name}</span>
                            <span>{s.level}%</span>
                        </div>
                        <div className="skill-bar">
                            <div className="skill-fill" style={{ width: `${s.level}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
