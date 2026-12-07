const PROJECTS = [
  {
    name: 'WindSight',
    year: '2026',
    desc: 'A UK wind generation forecast accuracy dashboard comparing January 2026 Elexon BMRS forecasts with actual generation. Reports MAE, RMSE, and forecast bias, including accuracy by lead time.',
    stack: ['React', 'TypeScript', 'Vite', 'Recharts', 'Python', 'FastAPI', 'Pandas', 'NumPy', 'Elexon BMRS API', 'Docker Compose', 'Nginx'],
    results: [
      { label: 'Matched hours', value: '744' },
      { label: 'Mean absolute error', value: '2,142.12 MW' },
      { label: 'Forecast bias', value: '+1,851.90 MW' },
    ],
    href: 'https://wind-sight-zeta.vercel.app/',
    extraLinks: [
      { label: 'Vercel project', href: 'https://vercel.com/suyash-666-projects/wind-sight' },
      { label: 'GitHub repository', href: 'https://github.com/Suyash-666/WindSight' },
    ],
    featured: true,
  },
  {
    name: 'SYNC — AI-Powered Academic Productivity Platform',
    year: '2025',
    desc: 'Academic platform for assignments, attendance, notes, placement preparation, study assistance, analytics, and collaborative study rooms. Built with realtime synchronization, Row-Level Security, role-based access, database migrations, Groq LLM integration, and JWT authentication.',
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Socket.IO', 'Groq AI'],
    href: 'https://sync-one-beige.vercel.app/',
    extraLinks: [
      { label: 'GitHub repository', href: 'https://github.com/suyash-666/SYNC' },
      { label: 'Landing page', href: 'https://sync-one-beige.vercel.app/landing' },
    ],
  },
  {
    name: 'ConnectCall — Real-Time Video Conferencing',
    year: '2025',
    desc: 'Full-mesh WebRTC meeting platform for up to six participants, with glare-free handshakes, sub-second peer-to-peer media latency, chat, reactions, raise hand, screen sharing, AI background blur, and recording. Includes 10 PostgreSQL migrations, row-level security, and SECURITY DEFINER RPCs for multi-tenant rooms, scheduled meetings, waiting rooms, and host analytics.',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'WebRTC', 'Socket.IO', 'Supabase', 'PostgreSQL', 'TensorFlow.js'],
    href: 'https://video-calling-sable.vercel.app',
    extraLinks: [{ label: 'GitHub repository', href: 'https://github.com/Suyash-666/video-calling' }],
  },
  {
    name: 'ML Healthcare System',
    year: '2024',
    desc: 'A recommendation engine that suggests care pathways from patient symptoms. Data, model, API, and interface.',
    stack: ['Python', 'Flask', 'scikit-learn', 'Tailwind'],
    href: 'https://medical-recommendation-system-f037.onrender.com',
  },
  {
    name: 'Expense Tracker',
    year: '2024',
    desc: 'A personal finance app for categorized spending and monthly trends, with a dashboard for tracking expenses.',
    stack: ['React', 'Firebase', 'Charts', 'PWA'],
    href: 'https://suyash-666.github.io/finance-tracker/',
  },
  {
    name: 'Portfolio',
    year: '2026',
    desc: 'Portfolio website built with Vite, React, and CSS variables.',
    stack: ['Vite', 'React', 'CSS variables', 'Inter', 'Instrument Serif'],
    href: 'https://github.com/Suyash-666/Portfolio',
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
