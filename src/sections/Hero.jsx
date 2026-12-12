export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__chip hero-enter hero-enter--heading">
          <span className="dot" aria-hidden="true" /> Open to full-time roles
        </p>
        <p className="hero__eyebrow hero-enter hero-enter--heading">Suyash Pawar <span aria-hidden="true">/</span> Full Stack Developer</p>
        <h1 className="hero__title hero-enter hero-enter--heading" id="hero-title">
          Full-stack work,<br /><em>from API to interface</em>
        </h1>
        <p className="hero__lede hero-enter hero-enter--description">
          I build product features across TypeScript and Node.js services,
          PostgreSQL data, realtime workflows, and React interfaces.
        </p>
        <div className="hero__actions hero-enter hero-enter--actions">
          <a href="#work" className="button button--lg">Explore projects <span aria-hidden="true">↘</span></a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} className="hero__resume" target="_blank" rel="noopener noreferrer">View resume <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero__foot" aria-hidden="true"><span>Selected work and experience</span><span className="hero__cue">Scroll to explore <i>↓</i></span></div>
    </section>
  );
}
