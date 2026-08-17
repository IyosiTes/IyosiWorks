function MekwerabProject() {
  return (
    <div className="project-page">
      <section className="project-hero">
        <p className="section-label">PROJECT / 01</p>

        <h1>MEKWERAB</h1>

        <p className="project-subtitle">
          E-commerce and community platform for Ethiopian Orthodox
          church products, services, and community interaction.
        </p>

        <div className="project-meta">
          <span>FULL-STACK WEB APPLICATION</span>
          <span>DJANGO / REACT / POSTGRESQL</span>
        </div>
      </section>

      <section className="project-overview">
        <p className="section-label">OVERVIEW</p>

        <p className="project-lead">
          Mekwerab is a full-stack web platform combining
          e-commerce functionality with a community space.
        </p>
      </section>

      <section className="project-section">
  <div className="project-section-label">
    <p className="section-label">THE PROBLEM</p>
  </div>

  <div className="project-section-content">
    <p className="project-lead">
      Religious goods and community interaction can be
      fragmented across physical stores, social platforms,
      and informal communication.
    </p>

    <p className="project-body">
      Mekwerab was built as an attempt to bring product
      discovery, purchasing, and community interaction
      into one web platform designed for Ethiopian Orthodox
      users.
    </p>
  </div>
</section>

<section className="project-section">
  <div className="project-section-label">
    <p className="section-label">WHAT I BUILT</p>
  </div>

  <div className="project-section-content">
    <p className="project-lead">
      A full-stack platform combining e-commerce
      functionality with an anonymous community space.
    </p>

    <div className="project-features">
      <div>
        <span>01</span>
        <p>Product browsing and search</p>
      </div>

      <div>
        <span>02</span>
        <p>Cart, checkout, and order tracking</p>
      </div>

      <div>
        <span>03</span>
        <p>JWT authentication and user profiles</p>
      </div>

      <div>
        <span>04</span>
        <p>Community posts, comments, replies, and voting</p>
      </div>

      <div>
        <span>05</span>
        <p>Notifications and frontend API integration</p>
      </div>
    </div>
  </div>
</section>
<section className="project-section">
  <div className="project-section-label">
    <p className="section-label">ARCHITECTURE</p>
  </div>

  <div className="project-section-content">
    <p className="project-lead">
      Mekwerab is structured as a separate frontend and
      backend application connected through a REST API.
    </p>

    <div className="architecture-flow">
      <div className="architecture-node">
        <span>01</span>
        <strong>REACT + TYPESCRIPT</strong>
        <p>
          User interface and client-side application logic.
        </p>
      </div>

      <div className="architecture-arrow">↓</div>

      <div className="architecture-node">
        <span>02</span>
        <strong>DJANGO REST FRAMEWORK</strong>
        <p>
          REST API, authentication, business logic, and
          application services.
        </p>
      </div>

      <div className="architecture-arrow">↓</div>

      <div className="architecture-node">
        <span>03</span>
        <strong>POSTGRESQL</strong>
        <p>
          Persistent relational data storage for users,
          products, orders, and community data.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="project-section">
  <div className="project-section-label">
    <p className="section-label">ENGINEERING</p>
  </div>

  <div className="project-section-content">
    <div className="engineering-list">
      <div>
        <span>AUTHENTICATION</span>
        <p>
          JWT-based authentication using Django REST Framework
          and Simple JWT.
        </p>
      </div>

      <div>
        <span>API DESIGN</span>
        <p>
          RESTful API endpoints connecting the React frontend
          with backend application logic.
        </p>
      </div>

      <div>
        <span>DATABASE</span>
        <p>
          PostgreSQL relational database with structured
          application models and query optimization.
        </p>
      </div>

      <div>
        <span>FRONTEND INTEGRATION</span>
        <p>
          React and TypeScript frontend consuming the backend
          API for application workflows.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="project-section">
  <div className="project-section-label">
    <p className="section-label">TESTING &amp; PERFORMANCE</p>
  </div>

  <div className="project-section-content">
    <p className="project-lead">
      I tested the backend through the API layer and
      investigated database query behavior to keep
      application requests efficient.
    </p>

    <div className="engineering-list">
      <div>
        <span>API TESTING</span>

        <p>
          Used Postman to test API endpoints, authentication
          flows, request data, and response behavior.
        </p>
      </div>

      <div>
        <span>QUERY COUNT</span>

        <p>
          Used query-count testing to identify unnecessary
          database queries during API operations.
        </p>
      </div>

      <div>
        <span>OPTIMIZATION</span>

        <p>
          Investigated database access patterns and improved
          queries where unnecessary database work was identified.
        </p>
      </div>

      <div>
        <span>DEBUGGING</span>

        <p>
          Debugged backend and frontend integration issues
          during development and deployment.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="project-evidence">
  <div>
    <span>01</span>
    <strong>POSTMAN</strong>
    <p>
      API requests and authentication flows tested during
      backend development.
    </p>
  </div>

  <div>
    <span>02</span>
    <strong>QUERY COUNT</strong>
    <p>
      Database queries inspected to identify unnecessary
      query execution(N+1).
    </p>
  </div>

  <div>
    <span>03</span>
    <strong>GITHUB</strong>
    <p>
      Backend implementation and project history available
      for technical review.
    </p>
  </div>
</section>
<section className="project-section project-closing">
  <div className="project-section-label">
    <p className="section-label">PROJECT LINKS</p>
  </div>

  <div className="project-section-content">
    <p className="project-lead">
      Explore the implementation, frontend, and deployed
      application.
    </p>

    <div className="project-links">
      <a
        href="https://github.com/IyosiTes/Mek"
        target="_blank"
        rel="noreferrer"
      >
        <span>BACKEND</span>
        <strong>GITHUB →</strong>
      </a>

      <a
        href="https://github.com/IyosiTes/Mek-Front"
        target="_blank"
        rel="noreferrer"
      >
        <span>FRONTEND</span>
        <strong>GITHUB →</strong>
      </a>

      <a
        href="https://mekwerab.vercel.app/community"
        target="_blank"
        rel="noreferrer"
      >
        <span>DEPLOYED APPLICATION</span>
        <strong>VISIT MEKWERAB →</strong>
      </a>
    </div>
  </div>
</section>
<section className="project-final">
  <p className="section-label">END OF PROJECT / 01</p>

  <a href="/work">
    ← BACK TO SELECTED WORK
  </a>
</section>
    </div>
  );
}

export default MekwerabProject;