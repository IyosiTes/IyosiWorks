import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="about-preview">
      <div className="section-heading">
        <p className="section-label">ABOUT</p>
      </div>

      <div className="about-content">
        <div className="about-label">
          <span>01 / APPROACH</span>
        </div>

        <div>
          <p className="about-lead">
            I like building practical software from the problem
            outward — understanding what needs to work before
            deciding how to build it.
          </p>

          <p className="about-text">
            My focus is backend engineering, APIs, databases,
            and full-stack product development. I enjoy taking
            an idea from an early concept through system design,
            implementation, testing, and deployment.
          </p>

          <Link to="/about" className="about-link">
            MORE ABOUT ME →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;