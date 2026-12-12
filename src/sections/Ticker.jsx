const STACK = [
  'TypeScript', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ',
  'WebRTC', 'Socket.IO', 'NestJS', 'Supabase', 'Express', 'Tailwind CSS',
];

// Two identical halves, each long enough to span wide screens, so translating
// the track by exactly -50% loops with no visible seam.
const HALF = [...STACK, ...STACK];

/** A slow tech-stack marquee that bridges the hero film into the content. */
export default function Ticker() {
  return (
    <div className="ticker" aria-label="Core technologies">
      <div className="ticker__track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker__half" key={copy}>
            {HALF.map((name, index) => (
              <span className="ticker__item" key={`${name}-${index}`}>{name}</span>
            ))}
          </div>
        ))}
      </div>
      <p className="visually-hidden">{STACK.join(', ')}</p>
    </div>
  );
}
