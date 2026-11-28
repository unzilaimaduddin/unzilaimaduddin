function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-content">

        {/* Left Side */}
        <div className="home-left">
          <span className="badge">
            OPEN TO REMOTE / FREELANCE WORK
          </span>

          <h1 className="hero-name">
            Unzila
            <br />
            Imaduddin
          </h1>

          <p className="hero-desc">
            Web Developer specializing in <strong>React</strong> and modern
            JavaScript. Based in Karachi — building clean, responsive web
            applications.
          </p>

          <div className="contact-pills">
            <a href="mailto:unzilaimaduddin@gmail.com" className="pill" target="_blank" rel="noopener noreferrer">
              📧 unzilaimaduddin@gmail.com
            </a>

            <a href="tel:+923XX XXXXXXX" className="pill" target="_blank" rel="noopener noreferrer">
              📞 +92 3XX XXXXXXX
            </a>

            <a href="https://www.linkedin.com/in/unzila-imaduddin/" className="pill" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin"></i> LinkedIn
            </a>

            <a href="https://github.com/unzilaimaduddin" className="pill" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i> GitHub
            </a>
          </div>

          <a href="#projects" className="cta-button">
            View Projects ↓
          </a>
        </div>

        {/* Right Side */}
        <div className="home-right">
          <div className="developer-card">
            <div className="card-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p className="code-text">&lt; Hello World /&gt;</p>

            <h2>Web Developer</h2>

            <p>
              Creating clean, modern and responsive web applications.
            </p>

            <div className="code-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;