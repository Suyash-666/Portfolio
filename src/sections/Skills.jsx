const GROUPS = [
  { label: 'Languages', items: 'JavaScript (ES6+), TypeScript, Python, C++ (systems), SQL' },
  { label: 'Frontend', items: 'React.js (Hooks, Suspense, RSC), Next.js, HTML5, CSS3, Tailwind CSS, Figma (UI, prototyping)' },
  { label: 'Backend', items: 'Node.js, Express.js, Fastify, REST APIs, JWT Authentication, Socket.IO, Redis, BullMQ' },
  { label: 'Data and storage', items: 'PostgreSQL (schema, RLS, RPCs), MySQL, MongoDB Atlas (aggregations), Prisma ORM, Supabase (Auth, Realtime, RLS), Firebase (Auth, Firestore)' },
  { label: 'Tools and infrastructure', items: 'Git, GitHub, Postman, Linux (Bash, servers), Docker (Compose, images), AWS (EC2, S3, Lambda)' },
  { label: 'Machine learning', items: 'Flask, Pandas, scikit-learn, Groq AI (Llama 3.3, streaming)' },
  { label: 'Computer science', items: 'DSA, OOP, DBMS, Operating Systems, Computer Networks' },
];

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section__heading-row">
          <div>
            <div className="section__index">04 / Technical skills</div>
            <h2 className="section__title" id="skills-title">Tools used in recent work</h2>
          </div>
          <p className="section__intro">Skills from my resume and the existing portfolio, grouped by how they fit into the work.</p>
        </div>
        <div className="skills">
          {GROUPS.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3 className="skill__group-label">{group.label}</h3>
              <p className="skill__items">{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
