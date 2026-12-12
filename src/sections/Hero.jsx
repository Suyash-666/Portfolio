export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__chip enter" style={{ '--i': 0 }}>
          <span className="dot" aria-hidden="true" /> Open to full-time roles
        </p>
        <p className="hero__eyebrow enter" style={{ '--i': 1 }}>Suyash Pawar <span aria-hidden="true">/</span> Full Stack Developer</p>
        <h1 className="hero__title" id="hero-title">
          <span className="line"><span className="line__in" style={{ '--i': 2 }}>Full-stack work,</span></span>
          <span className="line"><em className="line__in" style={{ '--i': 3 }}>from API to interface</em></span>
        </h1>
        <p className="hero__lede enter" style={{ '--i': 5 }}>
          I build product features across TypeScript and Node.js services,
          PostgreSQL data, realtime workflows, and React interfaces.
        </p>
        <div className="hero__actions enter" style={{ '--i': 6 }}>
          <a href="#work" className="button button--lg">Explore projects <span aria-hidden="true">↘</span></a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} className="hero__resume" target="_blank" rel="noopener noreferrer">View resume <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero__foot" aria-hidden="true"><span>Selected work and experience</span><span>Scroll to explore ↓</span></div>
    </section>
  );
}
