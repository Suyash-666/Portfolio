const STACK = [
  'TypeScript', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ',
  'WebRTC', 'Socket.IO', 'NestJS', 'Supabase', 'Express', 'Tailwind CSS',
];

/** A slow tech-stack marquee that bridges the hero film into the content. */
export default function Ticker() {
  const loop = [...STACK, ...STACK];
  return (
    <div className="ticker" aria-label="Core technologies">
      <div className="ticker__track" aria-hidden="true">
        {loop.map((name, index) => (
          <span className="ticker__item" key={`${name}-${index}`}>{name}</span>
        ))}
      </div>
      <p className="visually-hidden">{STACK.join(', ')}</p>
    </div>
  );
}
