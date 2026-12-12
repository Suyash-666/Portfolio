import { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = 'https://designerstephen.github.io/public-assets/videos/serene-art-hero.mp4';

function motionAllowedNow() {
  return typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * One fixed film layer behind the whole page. The same video keeps playing as the
 * visitor scrolls; a veil darkens with scroll (--p) so content stays readable.
 * If the video cannot load, the animated aurora underneath takes over.
 */
export default function Backdrop() {
  const videoRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(motionAllowedNow);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionAllowed(!preference.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (motionAllowed) videoRef.current?.play().catch(() => {});
    else videoRef.current?.pause();
  }, [motionAllowed]);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__aurora" />
      <video
        ref={videoRef}
        className="backdrop__video"
        src={VIDEO_SRC}
        autoPlay={motionAllowed}
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
      />
      <div className="backdrop__veil" />
    </div>
  );
}
