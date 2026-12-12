import { CountUp, Reveal } from '../components/motion.jsx';

const STATS = [
  { to: 75, suffix: '%', label: 'Faster message retrieval at Sankar Group (800 ms to 200 ms)' },
  { to: 99, suffix: '%+', label: 'Webhook and event delivery reliability with Redis and BullMQ' },
  { to: 6, suffix: '', label: 'Participants per WebRTC room in ConnectCall' },
  { to: 10, suffix: '', label: 'PostgreSQL migrations behind ConnectCall’s multi-tenant rooms' },
];

export default function About() {
  return (
    <section className="section section--about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="glass spot about-panel">
          <div className="about-layout">
            <div>
              <p className="section__index">01 / About</p>
              <h2 className="about__lead" id="about-title">
                I cut WhatsApp message retrieval from 800 ms to 200 ms in a production backend.
              </h2>
            </div>
            <div className="about__copy">
              <p>
                I&apos;m Suyash Pawar, a full-stack developer and final-year IT student.
                At Sankar Group I build WhatsApp Flows, Calling, and webhook pipelines
                for Surefy; at CommuSync I built recruiter workflows and interview
                scheduling for QualiFire.
              </p>
              <p>
                Outside work I build real-time systems of my own, such as a six-person
                WebRTC video platform and an AI-assisted academic app, with clear data
                boundaries, row-level security, and resilient background jobs.
              </p>
            </div>
          </div>
          <dl className="about__stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd><CountUp to={stat.to} suffix={stat.suffix} /></dd>
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
