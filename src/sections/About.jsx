import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js';
import { CountUp } from '../components/motion.jsx';
import SplitWords from '../components/SplitWords.jsx';

const STATS = [
  { to: 75, suffix: '%', label: 'Faster message retrieval at Sankar Group (800 ms to 200 ms)' },
  { to: 99, suffix: '%+', label: 'Webhook and event delivery reliability with Redis and BullMQ' },
  { to: 6, suffix: '', label: 'Participants per WebRTC room in ConnectCall' },
  { to: 10, suffix: '', label: 'PostgreSQL migrations behind ConnectCall’s multi-tenant rooms' },
];
const LEAD = 'I cut WhatsApp message retrieval from 800 ms to 200 ms in a production backend.';

export default function About() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 68%', once: true } })
        .from('.w__in', { yPercent: 115, duration: 1.15, ease: 'expo.out', stagger: 0.045 })
        .from('.about__copy p', { y: 22, opacity: 0, stagger: 0.14 }, '-=0.7')
        .from('.about__stats > div', { y: 22, opacity: 0, stagger: 0.1 }, '-=0.5');
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="section" id="about" aria-labelledby="about-title" ref={root}>
      <div className="container">
        <p className="eyebrow">01 / About</p>
        <div className="about">
          <h2 className="about__lead" id="about-title"><SplitWords text={LEAD} /></h2>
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
      </div>
    </section>
  );
}
