import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../lib/gsap.js';
import { Reveal } from '../components/motion.jsx';

// To show a real screenshot, add `shot: { src: '/projects/sync.png', alt: '…' }` to a project.
const PROJECTS = [
  {
    title: 'SYNC',
    subtitle: 'AI-Powered Academic Productivity Platform',
    year: '2025',
    lead: 'Assignments, attendance, notes, placement preparation, study assistance, analytics, and collaborative study rooms in one platform.',
    specs: [
      ['Realtime', 'Real-time synchronization across study rooms and modules'],
      ['Data and access', 'Row-Level Security, role-based access control, and a database migration architecture'],
      ['AI and auth', 'Groq LLM integration with JWT authentication'],
      ['Delivery', 'Deployed to production'],
    ],
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Socket.IO', 'Groq LLM'],
    links: [
      { label: 'Live project', href: 'https://sync-one-beige.vercel.app/' },
      { label: 'Landing page', href: 'https://sync-one-beige.vercel.app/landing' },
      { label: 'GitHub', href: 'https://github.com/suyash-666/SYNC' },
    ],
  },
  {
    title: 'ConnectCall',
    subtitle: 'Real-Time Video Conferencing',
    year: '2025',
    lead: 'A full-mesh WebRTC meeting platform for up to six concurrent participants, with glare-free handshakes and sub-second P2P media latency.',
    specs: [
      ['In the room', 'Chat, reactions, raise-hand, screen sharing, AI background blur, and recording'],
      ['Data', '10 PostgreSQL migrations with RLS policies and SECURITY DEFINER RPCs'],
      ['Meetings', 'Multi-tenant rooms, scheduled meetings, host-gated waiting rooms, and host analytics'],
    ],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'WebRTC', 'Socket.IO', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'Live project', href: 'https://video-calling-sable.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Suyash-666/video-calling' },
    ],
  },
];

export default function Projects() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const panels = gsap.utils.toArray('.project');
      panels.forEach((panel) => {
        const pick = (selector) => panel.querySelectorAll(selector);
        gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 62%', once: true } })
          .from(pick('.project__title-in'), { yPercent: 115, duration: 1.2, ease: 'expo.out' })
          .from(pick('.project__meta, .project__subtitle, .project__lead'), { y: 20, opacity: 0, stagger: 0.09 }, '-=0.8')
          .from(pick('.project__specs > div'), { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.6')
          .from(pick('.project__stack li, .project__links a'), { opacity: 0, duration: 0.6, stagger: 0.04 }, '-=0.5');
      });
    });

    // Desktop: panels stack. As the next one slides over, the previous recedes.
    mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 780px)`, () => {
      const panels = gsap.utils.toArray('.project');
      panels.forEach((panel, index) => {
        const numeral = panel.querySelector('.project__numeral');
        gsap.fromTo(numeral, { yPercent: 14 }, {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        const next = panels[index + 1];
        if (!next) return;
        gsap.to(panel.querySelector('.project__inner'), {
          scale: 0.95,
          opacity: 0.12,
          y: -48,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 12%', scrub: true },
        });
      });
    });

    // Layout-changing breakpoints must re-measure triggers.
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="section section--flush" id="work" aria-labelledby="work-title" ref={root}>
      <div className="container">
        <Reveal className="heading heading--row">
          <div>
            <p className="eyebrow">03 / Selected work</p>
            <h2 className="heading__title" id="work-title">Projects and the systems behind them</h2>
          </div>
          <a href="https://github.com/Suyash-666" target="_blank" rel="noopener noreferrer" className="text-link">All repositories <span aria-hidden="true">↗</span></a>
        </Reveal>
      </div>
      <div className="projects">
        {PROJECTS.map((project, index) => (
          <article className="project spot" key={project.title} aria-labelledby={`project-${index}`}>
            <span className="project__numeral" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className="container project__inner">
              <div className="project__head">
                <p className="project__meta">{String(index + 1).padStart(2, '0')} — {project.year}</p>
                <h3 className="project__title" id={`project-${index}`}><span className="project__title-mask"><span className="project__title-in">{project.title}</span></span></h3>
                <p className="project__subtitle">{project.subtitle}</p>
                <p className="project__lead">{project.lead}</p>
              </div>
              <div className="project__detail">
                {project.shot && (
                  <figure className="project__shot"><img src={project.shot.src} alt={project.shot.alt} loading="lazy" /></figure>
                )}
                <dl className="project__specs">
                  {project.specs.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <ul className="project__stack" aria-label={`${project.title} technologies`}>
                  {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className="project__links">
                  {project.links.map((link) => (
                    <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
