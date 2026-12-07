export default function About() {
  return (
    <section className="section section--about" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div>
          <p className="section__index">01 / About</p>
          <h2 className="section__title" id="about-title">A developer working across the whole product</h2>
        </div>
        <div className="about__copy">
          <p>
            I&apos;m Suyash Pawar, a full-stack developer working across backend
            services, data, and frontend workflows. Recent work has included
            communication systems, recruitment software, and academic tools.
          </p>
          <p>
            I care about the details that make software dependable: clear data
            boundaries, resilient asynchronous work, and interfaces that make
            complex tasks easier to follow.
          </p>
        </div>
      </div>
    </section>
  );
}
