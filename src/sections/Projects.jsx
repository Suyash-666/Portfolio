const PROJECTS = [
  {
    name: 'SYNC — AI-Powered Academic Productivity Platform',
    year: '2025',
    desc: 'AI-powered academic productivity platform combining assignments, attendance, notes, placement preparation, study assistance, analytics, and collaborative study rooms. Engineered real-time synchronization, Row-Level Security, role-based access control, and database migration architecture, integrating Groq LLM and JWT authentication with production deployment.',
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Socket.IO', 'Groq LLM'],
    href: 'https://sync-one-beige.vercel.app/',
    extraLinks: [
      { label: 'GitHub repository', href: 'https://github.com/suyash-666/SYNC' },
      { label: 'Landing page', href: 'https://sync-one-beige.vercel.app/landing' },
    ],
  },
  {
    name: 'ConnectCall — Real-Time Video Conferencing',
    year: '2025',
    desc: 'Full-mesh WebRTC meeting platform supporting up to six concurrent participants, with glare-free handshakes, sub-second P2P media latency, chat, reactions, raise-hand, and screen sharing. Designed 10 PostgreSQL migrations with RLS policies and SECURITY DEFINER RPCs for multi-tenant rooms, scheduled meetings, host-gated waiting rooms, and host analytics; added AI background blur and recording.',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'WebRTC', 'Socket.IO', 'Supabase', 'PostgreSQL'],
    href: 'https://video-calling-sable.vercel.app',
    extraLinks: [{ label: 'GitHub repository', href: 'https://github.com/Suyash-666/video-calling' }],
  },
];

function ProjectLinks({ project }) {
  const links = [
    { label: project.liveLabel ?? 'Live project', href: project.href },
    ...(project.extraLinks ?? []),
  ];
  return (
    <div className="project__links">
      {links.map((link) => (
        <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}<span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section section--projects" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section__heading-row">
          <div>
            <p className="section__index">03 / Selected work</p>
            <h2 className="section__title" id="work-title">Projects and the systems behind them</h2>
          </div>
          <a href="https://github.com/Suyash-666" target="_blank" rel="noopener noreferrer" className="text-link">All repositories <span aria-hidden="true">↗</span></a>
        </div>
        <div className="project-list">
          {PROJECTS.map((project, index) => (
            <article className={`project${project.featured ? ' project--featured' : index % 2 === 0 ? ' project--reverse' : ''}`} key={project.name}>
              <div className="project__number">{String(index + 1).padStart(2, '0')}</div>
              <div className="project__main">
                <h3>{project.name}</h3>
                {project.desc && <p className="project__desc">{project.desc}</p>}
                {project.results && (
                  <dl className="project__results">
                    {project.results.map((result) => (
                      <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>
                    ))}
                  </dl>
                )}
                <ProjectLinks project={project} />
              </div>
              <div className="project__meta">
                {project.year && <span className="project__year">{project.year}</span>}
                {project.stack.length > 0 && (
                  <ul className="project__stack" aria-label={`${project.name} technologies`}>
                    {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
