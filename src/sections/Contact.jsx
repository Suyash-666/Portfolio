import ThemeToggle from '../components/ThemeToggle.jsx';

const LINKS = [
  { label: 'sp4367475@gmail.com', href: 'mailto:sp4367475@gmail.com' },
  { label: '+91 92091 97245', href: 'tel:+919209197245' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suyash-pawar-539741202/' },
  { label: 'GitHub', href: 'https://github.com/Suyash-666' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Suyash_666/' },
  { label: 'Portfolio', href: 'https://portfolio-five-chi-zqnori3agr.vercel.app/' },
];

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__layout">
          <div>
            <div className="section__index">06 / Contact</div>
            <h2 className="contact__title" id="contact-title">Let&apos;s talk about the work</h2>
            <p className="contact__lede">For full-time roles, collaboration, or questions about a project, reach me by email or phone.</p>
          </div>
          <div>
            <div className="contact__links">
              {LINKS.slice(0, 2).map((link) => (
                <a className="contact__link" href={link.href} key={link.label}>{link.label}</a>
              ))}
            </div>
            <nav className="contact__socials" aria-label="Social links">
              {LINKS.slice(2).map((link) => (
                <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <footer className="container">
        <div className="footer">
          <span>© {new Date().getFullYear()} Suyash Pawar</span>
          <div className="footer__links"><a href="#top">Back to top ↑</a><ThemeToggle /></div>
        </div>
      </footer>
    </section>
  );
}
