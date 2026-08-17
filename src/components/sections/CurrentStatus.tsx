function CurrentStatus() {
  return (
    <section className="current-status" >
      <div className="section-heading">
        <p className="section-label">CURRENT STATUS</p>
      </div>

      <div className="status-projects">
        <article className="status-project">
          <p className="status-number">01 / FINOTE/ፍኖት</p>

          <p className="status-description">
            Exploring &amp; validating a real-world product idea.
          </p>
        </article>

        <article className="status-project">
          <p className="status-number">02 / MEKWERAB/ምኵራብ</p>

          <p className="status-description">
            Building and improving an e-commerce and community platform.
          </p>
        </article>
      </div>

      <div className="system-details">
        <div>
          <span>MODE</span>
          <strong>BUILDING</strong>
        </div>

        <div>
          <span>LOCATION</span>
          <strong>ETHIOPIA</strong>
        </div>
      </div>
    </section>
  );
}

export default CurrentStatus;