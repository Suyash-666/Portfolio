import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Registered once; every section imports from here so there is a single GSAP instance.
gsap.registerPlugin(ScrollTrigger, useGSAP);
// Mobile browser chrome showing/hiding must not trigger a full refresh mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export { gsap, ScrollTrigger, useGSAP };
