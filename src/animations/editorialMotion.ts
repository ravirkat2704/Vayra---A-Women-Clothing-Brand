import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Variants } from 'framer-motion';

let registered = false;

export function ensureGsapRegistered() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export const VAYRA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: VAYRA_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  },
};

export const drawerBackdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.28 } },
  exit: { opacity: 0, transition: { duration: 0.22 } },
};

export const drawerPanelVariants: Variants = {
  initial: { x: '100%' },
  animate: {
    x: 0,
    transition: { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
  },
};

export const staggerGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: VAYRA_EASE },
  },
};