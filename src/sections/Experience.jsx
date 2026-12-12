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
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal className="section__heading-row">
          <div>
            <p className="section__index">02 / Experience</p>
            <h2 className="section__title" id="experience-title">Building features in active products</h2>
          </div>
          <p className="section__intro">Internships in communication software and recruitment workflows</p>
        </Reveal>
        <div className="experience-list">
          {ROLES.map((role, index) => (
            <Reveal key={role.company} delay={index * 120}>
              <article className="experience glass spot">
                <div className="experience__company">
                  <span className="pill">{role.period}</span>
                  <h3>{role.company}</h3>
                  <p>{role.product}</p>
                </div>
                <div className="experience__detail">
                  <h4>{role.role}</h4>
                  <p className="experience__summary">{role.summary}</p>
                  <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
