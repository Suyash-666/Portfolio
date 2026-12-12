const GROUPS = [
  { label: 'Languages', items: 'JavaScript (ES6+), TypeScript, Python, C++, SQL' },
  { label: 'Frontend', items: 'React.js, Next.js, HTML5, CSS3, Tailwind CSS' },
  { label: 'Backend', items: 'Node.js, Express.js, REST APIs, JWT Authentication, Socket.IO, Redis, BullMQ' },
  { label: 'Databases', items: 'PostgreSQL, MySQL, MongoDB, Prisma ORM, Supabase, Firebase' },
  { label: 'Tools and CS fundamentals', items: 'Git, GitHub, Postman, Linux, DSA, OOP, DBMS, Operating Systems, Computer Networks' },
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
          <p className="section__intro">Languages, frameworks, and infrastructure I use day to day, grouped by how they fit into the work.</p>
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
