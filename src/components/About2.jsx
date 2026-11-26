function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-text">
          <span className="section-tag">// ABOUT ME</span>
          <h2>Who I Am</h2>
          <p>
            I'm a <strong>self-taught web developer</strong> based in Karachi, Pakistan,
            with hands-on experience building interactive web applications using
            HTML, CSS, JavaScript and React.
          </p>
          <p>
            My journey started with the fundamentals of HTML and CSS, then moved
            into JavaScript, and now I'm building projects in React — from games
            and calculators to utility apps with real API integrations.
          </p>
          <p>
            I'm passionate about writing clean code and constantly learning new
            technologies, currently working towards freelancing and building a
            career in web development.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-box">
            <h3>7+</h3>
            <p>Projects Built</p>
          </div>
          <div className="stat-box">
            <h3>4</h3>
            <p>Technologies</p>
          </div>
          <div className="stat-box">
            <h3>100%</h3>
            <p>Self-Taught</p>
          </div>
          <div>
            <div className="stat-box">
              <h3>6</h3>
              <p>Months Learning</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About