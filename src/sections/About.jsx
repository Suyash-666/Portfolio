import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js';
import SplitWords from '../components/SplitWords.jsx';

const LEAD = 'I build things for the web, from backend to frontend.';

export default function About() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 68%', once: true } })
        .from('.w__in', { yPercent: 115, duration: 1.15, ease: 'expo.out', stagger: 0.045 })
        .from('.about__copy p', { y: 22, opacity: 0, stagger: 0.14 }, '-=0.7');
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="section" id="about" aria-labelledby="about-title" ref={root}>
      <div className="container">
        <p className="eyebrow">01 / About</p>
        <div className="about">
          <h2 className="about__lead" id="about-title"><SplitWords text={LEAD} /></h2>
          <div className="about__copy">
            <p>
              I&apos;m Suyash, a full-stack developer and final-year IT student.
              I&apos;ve worked on communication features at Sankar Group and
              recruitment workflows at CommuSync.
            </p>
            <p>
              Outside work, I enjoy building my own applications and exploring
              things like real-time communication, web technologies and AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
