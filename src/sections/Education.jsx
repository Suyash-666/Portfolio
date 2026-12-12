import { Reveal } from '../components/motion.jsx';

export default function Education() {
  return (
    <section className="section section--tight" id="education" aria-labelledby="education-title">
      <div className="container">
        <Reveal className="education">
          <p className="eyebrow">05 / Education</p>
          <div className="education__body">
            <h2 className="education__title" id="education-title">Bachelor of Engineering in Information Technology</h2>
            <p className="education__school">Alamuri Ratanmala Institute of Engineering and Technology · University of Mumbai</p>
          </div>
          <p className="education__meta"><span>Class of 2027</span><strong>7.64 CGPA</strong></p>
        </Reveal>
      </div>
    </section>
  );
}
