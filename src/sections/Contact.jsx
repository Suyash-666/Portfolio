import { Reveal } from '../components/motion.jsx';

const EMAIL = 'sp4367475@gmail.com';
const ROWS = [
  { label: 'Phone', value: '+91 92091 97245', href: 'tel:+919209197245' },
  { label: 'LinkedIn', value: 'suyash-pawar', href: 'https://www.linkedin.com/in/suyash-pawar-539741202/', external: true },
  { label: 'GitHub', value: 'Suyash-666', href: 'https://github.com/Suyash-666', external: true },
  { label: 'LeetCode', value: 'Suyash_666', href: 'https://leetcode.com/u/Suyash_666/', external: true },
  { label: 'Portfolio', value: 'portfolio-five-chi-zqnori3agr.vercel.app', href: 'https://portfolio-five-chi-zqnori3agr.vercel.app/', external: true },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">06 / Contact</p>
          <h2 className="contact__title" id="contact-title">Let&apos;s talk about the work</h2>
          <p className="contact__lede">For full-time roles, collaboration, or questions about a project, reach me by email or phone.</p>
          <a className="contact__mail" href={`mailto:${EMAIL}`}>
            <span className="contact__mail-text">{EMAIL}</span>
            <span className="contact__arrow" aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <ul className="contact__rows">
          {ROWS.map((row, index) => (
            <Reveal as="li" key={row.label} delay={index * 70}>
              <a className="contact__row" href={row.href} {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="contact__row-label">{row.label}</span>
                <span className="contact__row-value">{row.value}</span>
                <span className="contact__arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </ul>
        <footer className="footer">
          <span>© {new Date().getFullYear()} Suyash Pawar</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
