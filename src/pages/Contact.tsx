function Contact() {
  return (
    <main className="contact-page">
      <header className="page-header">
        <p className="section-label">SYSTEM / CONTACT</p>

        <h1>LET'S BUILD SOMETHING.</h1>

        <p>
          Open to remote software development,
          freelance, and product-building opportunities.
        </p>
      </header>

      <section className="contact-section">
        <div>
          <p className="section-label">PRIMARY CONTACT</p>
        </div>

        <div className="contact-main">
          <a
            className="contact-email"
            href="mailto:iyosiastesfaye@gmail.com"
          >
            iyosiastesfaye@gmail.com
          </a>

          <p>
            Email is the best way to reach me about work,
            collaboration, or software projects.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div>
          <p className="section-label">ELSEWHERE</p>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/IyosiTes"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB →
          </a>

          <a
            href="https://www.linkedin.com/in/IyosiTes"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN →
          </a>

          <a
            href="https://t.me/Iyosi_tes"
            target="_blank"
            rel="noreferrer"
          >
            TELEGRAM →
          </a>
        <a href="tel:+251964172402">
  +251 964 172 402 →
</a>
        </div>
      </section>

      <section className="contact-final">
        <p className="section-label">READY WHEN YOU ARE.</p>

        <a href="mailto:iyosiastesfaye@gmail.com">
          SEND AN EMAIL →
        </a>
      </section>
    </main>
  );
}

export default Contact;