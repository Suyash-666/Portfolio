import { Reveal } from '../components/motion.jsx';

const GROUPS = [
  { label: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++', 'SQL'] },
  { label: 'Frontend', items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Socket.IO', 'Redis', 'BullMQ'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'Supabase', 'Firebase'] },
  { label: 'Tools and CS fundamentals', items: ['Git', 'GitHub', 'Postman', 'Linux', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
];

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="heading">
          <p className="eyebrow">04 / Technical skills</p>
          <h2 className="heading__title" id="skills-title">Tools used in recent work</h2>
        </Reveal>
        <ul className="skills">
          {GROUPS.map((group, index) => (
            <Reveal as="li" key={group.label} delay={index * 90} className="skills__row spot">
              <span className="skills__no" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="skills__label">{group.label}</h3>
              <ul className="skills__items">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
