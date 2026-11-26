function Contact() {
    return (
        <div className="contact-section" id="contact">

            <div className="contact-inner">
                <p className="section-tag">// LET'S CONNECT</p>

                <h2 className="contact-heading">
                    Let's Build Something
                </h2>

                <p className="contact-desc">
                    Actively looking for freelance and remote opportunities.
                    Let's build something great together.
                </p>

                <div className="contact-buttons">
                    <a
                        href="mailto:unzilaimaduddin@gmail.com"
                        className="email-btn"
                    >
                        📧 Email Me
                    </a>

                    <a href="https://www.linkedin.com/in/unzila-imaduddin/" className="outline-btn" target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>

                    <a href="https://github.com/unzilaimaduddin" className="outline-btn" target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                </div>
            </div>

            <footer className="site-footer">
                <p>© 2026 Unzila Imaduddin — unzilaimaduddin@gmail.com</p>
                <p>Karachi, Pakistan · Available for Remote Work</p>
            </footer>

        </div>
    );
}

export default Contact;