import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <p className="hero-intro">HELLO.</p>

      <h1>
        I'M EYOSIAS TESFAYE.
      </h1>

      <p className="hero-title">
        BACKEND-FOCUSED
        <br />
        FULL-STACK DEVELOPER
        <br />
        &amp; PRODUCT BUILDER.
      </p>

      <p className="hero-description">
        I build practical software products with
        <br className="hero-description-break" />
        Python, Django, PostgreSQL, TypeScript and React.
      </p>

      <div className="hero-actions">
        <Link to="/work" className="hero-action hero-action-primary">
          VIEW WORK →
        </Link>

        <a
          href="/public/cv/Eyosias_Tesfaye-CV.pdf"
          className="hero-action hero-action-secondary"
          download
        >
          DOWNLOAD CV ↓
        </a>
      </div>
    </section>
  );
}

export default Hero;