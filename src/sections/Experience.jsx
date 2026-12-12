import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../lib/gsap.js';
import { Reveal } from '../components/motion.jsx';

const ROLES = [
  {
    period: 'Sep 2026 — now',
    company: 'Sankar Group',
    product: 'Surefy · Delhi',
    role: 'Full Stack Developer Intern',
    summary: 'Full-stack communication and workflow features across a TypeScript/Node.js backend and web application.',
    details: [
      'Integrated WhatsApp Flows, Orders, and Meta API webhooks; reduced message retrieval latency by 75% (800 ms to 200 ms) using Redis caching and indexed queries.',
      'Built WhatsApp Calling with Meta Calling APIs and WebRTC, covering webhook-driven initiation, acceptance, termination, and realtime communication.',
      'Implemented Redis and BullMQ delayed jobs and retries for 99%+ reliable webhook and event delivery.',
      'Developed developer APIs and Flow Template functionality with Swagger/OpenAPI, secure integrations, and WhatsApp configuration workflows.',
    ],
  },
  {
    period: 'Jun — Sep 2026',
    company: 'CommuSync',
    product: 'QualiFire · Noida',
    role: 'Full Stack Developer Intern',
    summary: 'Full-stack features for candidate management, applications, interviews, recruiter workflows, and notifications.',
    details: [
      'Built candidate workflows with Node.js, TypeScript, PostgreSQL, and Prisma; reduced recruiter resume scan latency by 35% (1,000 ms to 650 ms) with indexed queries.',
      'Built interview scheduling with timezone-aware workflows, realtime transcription, structured feedback, and AI-assisted candidate evaluation.',
      'Engineered Redis/BullMQ jobs for interview reminders and webhooks, with delayed retries and delivery safeguards.',
      'Developed a recruiter dashboard and Kanban pipeline using Next.js, React, Tailwind CSS, and React Query; implemented JWT authentication, rate limiting, HMAC-signed webhooks, and service health monitoring.',
    ],
  },
];

export default function Experience() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // The rail draws itself as the reader moves down the career.
      gsap.fromTo('.timeline__fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 62%', end: 'bottom 62%', scrub: 0.4 },
      });
      gsap.utils.toArray('.timeline__item').forEach((item) => {
        const pick = (selector) => item.querySelectorAll(selector);
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          onEnter: () => item.classList.add('is-active'),
          onLeaveBack: () => item.classList.remove('is-active'),
        });
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 74%', once: true } })
          .from(pick('.timeline__company-in'), { yPercent: 115, duration: 1.1, ease: 'expo.out' })
          .from(pick('.timeline__period, .timeline__product, .timeline__role, .timeline__summary'), { y: 18, opacity: 0, stagger: 0.08 }, '-=0.8')
          .from(pick('.timeline__list li'), { y: 16, opacity: 0, duration: 0.7, stagger: 0.09 }, '-=0.5');
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="section" id="experience" aria-labelledby="experience-title" ref={root}>
      <div className="container">
        <Reveal className="heading">
          <p className="eyebrow">02 / Experience</p>
          <h2 className="heading__title" id="experience-title">Building features in active products</h2>
        </Reveal>
        <ol className="timeline">
          <li className="timeline__rail" aria-hidden="true"><span className="timeline__fill" /></li>
          {ROLES.map((role) => (
            <li className="timeline__item" key={role.company}>
              <span className="timeline__node" aria-hidden="true" />
              <p className="timeline__period">{role.period}</p>
              <div className="timeline__body">
                <h3 className="timeline__company"><span className="timeline__company-mask"><span className="timeline__company-in">{role.company}</span></span></h3>
                <p className="timeline__product">{role.product}</p>
                <p className="timeline__role">{role.role}</p>
                <p className="timeline__summary">{role.summary}</p>
                <ul className="timeline__list">{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
