import { useEffect, useRef, useState } from 'react';

function motionPreference() {
  return typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Hero() {
  const videoRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(motionPreference);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setMotionAllowed(!preference.matches);
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (motionAllowed) videoRef.current?.play().catch(() => {});
    else videoRef.current?.pause();
  }, [motionAllowed]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        ref={videoRef}
        className="hero__video"
        src="https://designerstephen.github.io/public-assets/videos/serene-art-hero.mp4"
        autoPlay={motionAllowed}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__eyebrow hero-enter hero-enter--heading">Suyash Pawar <span aria-hidden="true">/</span> Full Stack Developer</p>
        <h1 className="hero__title hero-enter hero-enter--heading" id="hero-title">
          Full-stack work,<br /><em>from API to interface</em>
        </h1>
        <p className="hero__lede hero-enter hero-enter--description">
          I build product features across TypeScript and Node.js services,
          PostgreSQL data, realtime workflows, and React interfaces.
        </p>
        <div className="hero__actions hero-enter hero-enter--actions">
          <a href="#work" className="button button--dark">Explore projects <span aria-hidden="true">↘</span></a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} className="hero__resume" target="_blank" rel="noopener noreferrer">View resume <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero__foot" aria-hidden="true"><span>Selected work and experience</span><span>Scroll to explore ↓</span></div>
    </section>
  );
}
