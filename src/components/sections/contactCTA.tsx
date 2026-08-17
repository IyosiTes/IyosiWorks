function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="section-heading">
        <p className="section-label">CONTACT</p>
      </div>

      <div className="contact-content">
        <h2>
          HAVE A PROJECT
          <br />
          OR OPPORTUNITY?
        </h2>

        <p>
          I'm open to remote work, freelance projects,
          collaborations, and interesting software problems.
        </p>

        <a
          href="mailto:iyosiastesfaye@gmail.com"
          className="contact-email"
        >
          iyosiastesfaye@gmail.com →
        </a>
      </div>

      <div className="contact-links">
        <a
          href="https://github.com/IyosiTes"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB
        </a>

        <a
          href="https://www.linkedin.com/in/IyosiTes"
          target="_blank"
          rel="noreferrer"
        >
          LINKEDIN
        </a>

        <a
          href="https://t.me/Iyosi_tes"
          target="_blank"
          rel="noreferrer"
        >
          TELEGRAM
        </a>

        <a
          href="/cv/Eyosias_Tesfaye-CV.pdf"
          download
        >
          DOWNLOAD CV
        </a>
      </div>
    </section>
  );
}

export default ContactCTA;