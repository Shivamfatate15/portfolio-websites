export default function Testimonial() {
    return (
        <section className="testimonial" id="testimonial">
            <p className="section-tag" data-aos="fade-up">Testimonial</p>
            <h2 className="section-title" data-aos="fade-up" data-aos-delay="100">what our clients say</h2>
            <div className="testimonial-card" data-aos="zoom-in" data-aos-delay="200">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">
                    "I've been working as a web developer for the past two years &amp; have experience in multiple
                    frameworks. I'm passionate about creating high quality products and beautiful user interfaces,
                    giving my users the best experience they could possibly expect."
                </p>
                <div className="testimonial-author">
                    <div className="author-avatar">A</div>
                    <div className="author-info">
                        <h4>Ashley Newman</h4>
                        <p>Founder at Creatt Studios</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
