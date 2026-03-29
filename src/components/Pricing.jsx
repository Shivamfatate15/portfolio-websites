const plans = [
    {
        name: 'starter', price: '10', featured: false,
        features: ['Creative Web Enabled', 'Vibrant Color Usage', 'Eye Catching Design', 'Extreme Typography', 'Exceptional Design'],
    },
    {
        name: 'regular', price: '49', featured: true, badge: 'Popular',
        features: ['Creative Web Enabled', 'Vibrant Color Usage', 'Eye Catching Design', 'Extreme Typography', 'Exceptional Design'],
    },
    {
        name: 'Advance', price: '99', featured: false,
        features: ['Creative Web Enabled', 'Vibrant Color Usage', 'Eye Catching Design', 'Extreme Typography', 'Exceptional Design'],
    },
]

export default function Pricing() {
    return (
        <section className="pricing" id="pricing">
            <p className="section-tag" data-aos="fade-up">Pricing table</p>
            <h2 className="section-title" data-aos="fade-up" data-aos-delay="100">we offer great affordable prices</h2>
            <p className="section-desc" data-aos="fade-up" data-aos-delay="150">
                Professionally evolve web-enabled resources and error-free user experience.
            </p>
            <div className="pricing-grid">
                {plans.map((p, i) => (
                    <div className={`pricing-card ${p.featured ? 'featured' : ''}`} key={p.name}
                        data-aos="fade-up" data-aos-delay={i * 130}>
                        {p.badge && <div className="pricing-badge">{p.badge}</div>}
                        <div className="pricing-plan">{p.name}</div>
                        <div className="pricing-price"><sup>$</sup>{p.price}<sub>/month</sub></div>
                        <ul className="pricing-features">
                            {p.features.map(f => (
                                <li key={f}><i className="fas fa-check"></i>{f}</li>
                            ))}
                        </ul>
                        <button className="pricing-btn" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Purchase Now</button>
                    </div>
                ))}
            </div>
        </section>
    )
}
