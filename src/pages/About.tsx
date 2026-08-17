function About() {
  return (
    <main className="about-page">
      <header className="page-header">
        <p className="section-label">PROFILE / ABOUT</p>

        <h1>EYOSIAS TESFAYE</h1>

        <p>
          Backend-focused Full-Stack Developer & Product Builder
          focused on building practical software products.
        </p>
      </header>

      <section className="about-section">
        <div className="about-label">
          <p className="section-label">BACKGROUND</p>
        </div>

        <div className="about-content">
          <p className="about-lead">
            I build software across the backend, frontend,
            database, and product layers.
          </p>

          <p>
            My main focus is backend engineering with Python,
            Django, REST APIs, PostgreSQL, and Node.js, while
            also building interfaces with React and TypeScript.
          </p>

          <p>
            I enjoy taking an idea from an early problem or
            observation through system design, implementation,
            testing, and deployment.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-label">
          <p className="section-label">HOW I WORK</p>
        </div>

        <div className="about-content">
          <div className="about-list">
            <div>
              <span>01</span>
              <strong>START WITH THE PROBLEM</strong>
            </div>

            <div>
              <span>02</span>
              <strong>DESIGN THE SYSTEM</strong>
            </div>

            <div>
              <span>03</span>
              <strong>BUILD &amp; TEST</strong>
            </div>

            <div>
              <span>04</span>
              <strong>MEASURE &amp; IMPROVE</strong>
            </div>

            <div>
              <span>05</span>
              <strong>SHIP</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-label">
          <p className="section-label">DIRECTION</p>
        </div>

        <div className="about-content">
          <p className="about-lead">
            I want to build software products that solve
            real problems and can grow beyond the first
            version.
          </p>

          <p>
            I'm particularly interested in backend systems,
            product development, infrastructure, and the
            intersection between technology and real-world
            businesses.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;