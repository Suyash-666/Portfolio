import { Reveal } from '../components/motion.jsx';

const PRIMARY = [
  { label: 'sp4367475@gmail.com', href: 'mailto:sp4367475@gmail.com' },
  { label: '+91 92091 97245', href: 'tel:+919209197245' },
];
const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suyash-pawar-539741202/' },
  { label: 'GitHub', href: 'https://github.com/Suyash-666' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Suyash_666/' },
  { label: 'Portfolio', href: 'https://portfolio-five-chi-zqnori3agr.vercel.app/' },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className="contact__panel glass spot">
            <p className="section__index">06 / Contact</p>
            <h2 className="contact__title" id="contact-title">Let&apos;s talk about the work</h2>
            <p className="contact__lede">For full-time roles, collaboration, or questions about a project, reach me by email or phone.</p>
            <div className="contact__links">
              {PRIMARY.map((link, index) => (
                <a className={index === 0 ? 'button button--lg' : 'button button--lg button--ghost'} href={link.href} key={link.label}>{link.label}</a>
              ))}
            </div>
            <nav className="contact__socials" aria-label="Social links">
              {SOCIALS.map((link) => (
                <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
              ))}
            </nav>
          </div>
        </Reveal>
        <footer className="footer">
          <span>© {new Date().getFullYear()} Suyash Pawar</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
