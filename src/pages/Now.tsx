function Now() {
  return (
    <main className="now-page">
      <header className="page-header">
        <p className="section-label">SYSTEM / NOW</p>

        <h1>WHAT I'M WORKING ON</h1>

        <p>
          A snapshot of the products, engineering skills,
          and opportunities I'm currently focused on.
        </p>
      </header>

      <section className="now-section">
        <div className="now-label">
          <p className="section-label">01 / PRODUCT</p>
        </div>

        <div className="now-content">
          <h2>FINOTE</h2>

          <p>
            Exploring and validating a platform designed to
            help drivers find real-time fuel availability and
            station information.
          </p>

          <span>RESEARCH · VALIDATION · PRODUCT DEVELOPMENT</span>
        </div>
      </section>

      <section className="now-section">
        <div className="now-label">
          <p className="section-label">02 / ENGINEERING</p>
        </div>

        <div className="now-content">
          <h2>BACKEND ENGINEERING</h2>

          <p>
            Deepening my practical knowledge of Django,
            REST APIs, PostgreSQL, database performance,
            deployment, and backend architecture.
          </p>

          <span>
            PYTHON · DJANGO · POSTGRESQL · REST APIs · DEPLOYMENT
          </span>
        </div>
      </section>

      <section className="now-section">
        <div className="now-label">
          <p className="section-label">03 / OPPORTUNITY</p>
        </div>

        <div className="now-content">
          <h2>YOUR OPEN ROLE</h2>

          <p>
            Looking for opportunities where I can contribute
            to real software projects while continuing to
            grow as a backend-focused full-stack developer.
          </p>

          <span>REMOTE · FREELANCE · SOFTWARE DEVELOPMENT</span>
        </div>
      </section>
    </main>
  );
}

export default Now;