import { projects } from "../data/projects";

function Work() {
  return (
    <main className="work-page">
      <header className="page-header">
        <p className="section-label">DIRECTORY / WORK</p>

        <h1>SELECTED WORK</h1>

        <p>
          A selection of software projects built across
          backend engineering, full-stack development,
          and systems experimentation.
        </p>
      </header>

      <section className="work-list">
        {projects.map((project) => (
          <article className="work-item" key={project.number}>
            <span className="work-number">{project.number}</span>

            <div className="work-info">
              <h2>{project.name}</h2>

              <p>{project.description}</p>

              <span className="work-stack">
                {project.stack}
              </span>
            </div>

            <a href={project.page}>
              OPEN →
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Work;