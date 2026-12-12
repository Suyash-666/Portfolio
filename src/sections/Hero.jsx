export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__avail enter" style={{ '--i': 0 }}>Open to full-time roles</p>
        <h1 className="hero__title" id="hero-title">
          <span className="line"><span className="line__in" style={{ '--i': 1 }}>Full-stack work,</span></span>
          <span className="line"><em className="line__in" style={{ '--i': 2 }}>from API to interface</em></span>
        </h1>
        <p className="hero__lede enter" style={{ '--i': 4 }}>
          I build web applications, from backend services to the interfaces people use.
        </p>
        <div className="hero__actions enter" style={{ '--i': 5 }}>
          <a href="#work" className="button button--lg">Explore projects <span aria-hidden="true">↘</span></a>
        </div>
      </div>
    </section>
  );
}
