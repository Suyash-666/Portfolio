import { Reveal } from '../components/motion.jsx';

export default function Education() {
  return (
    <section className="section section--education" id="education" aria-labelledby="education-title">
      <div className="container">
        <Reveal>
          <div className="education glass spot">
            <div>
              <p className="section__index">05 / Education</p>
              <h2 className="education__title" id="education-title">Bachelor of Engineering in Information Technology</h2>
              <p className="education__school">Alamuri Ratanmala Institute of Engineering and Technology · University of Mumbai</p>
            </div>
            <div className="education__meta"><span>Class of 2027</span><strong>7.64 CGPA</strong></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
