const stackGroups = [
  {
    number: "01",
    title: "BACKEND",
    technologies:
      "Python · Django · Django REST Framework · Node.js · REST APIs",
    description:
      "Building backend services, APIs, authentication flows, and application logic.",
  },
  {
    number: "02",
    title: "DATABASES",
    technologies: "PostgreSQL · SQL",
    description:
      "Working with relational data, database design, queries, and performance investigation.",
  },
  {
    number: "03",
    title: "FRONTEND",
    technologies:
      "TypeScript · React · JavaScript · HTML · CSS · Tailwind CSS · Vite",
    description:
      "Building responsive interfaces and integrating them with backend APIs.",
  },
  {
    number: "04",
    title: "ENGINEERING TOOLS",
    technologies:
      "Git · GitHub · Postman · Bash · Query-count testing",
    description:
      "Testing APIs, investigating database queries, managing code, and working with development tooling.",
  },
  {
    number: "05",
    title: "OTHER",
    technologies: "C++ · Information Retrieval · NLP",
    description:
      "Additional experience from systems programming and search-related projects.",
  },
];

function Stack() {
  return (
    <main className="stack-page">
      <header className="page-header">
        <p className="section-label">SYSTEM / STACK</p>

        <h1>TECHNICAL FOCUS</h1>

        <p>
          Tools and technologies I use to build, test,
          and deploy practical software products.
        </p>
      </header>

      <section className="stack-list">
        {stackGroups.map((group) => (
          <article className="stack-item" key={group.number}>
            <span className="stack-number">
              {group.number}
            </span>

            <div>
              <h2>{group.title}</h2>

              <p className="stack-technologies">
                {group.technologies}
              </p>

              <p className="stack-description">
                {group.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Stack;