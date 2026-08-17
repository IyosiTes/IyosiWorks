import { projects } from "../../data/projects";

function SelectedWork() {
  return (
    <section className="selected-work">
      <div className="section-heading">
        <p className="section-label">SELECTED WORK</p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.number}>
            <div className="project-number">
              {project.number}
            </div>

            <div className="project-content">
              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <p className="project-stack">
                {project.stack}
              </p>
            </div>

            <div className="project-action">
              <a href={project.page}>
  OPEN →
</a>
            </div>
          </article>
        ))}
      </div>

      <div className="work-footer">
        <a
          href="https://github.com/IyosiTes"
          target="_blank"
          rel="noreferrer"
        >
          VIEW ALL ON GITHUB →
        </a>
      </div>
    </section>
  );
}

export default SelectedWork;