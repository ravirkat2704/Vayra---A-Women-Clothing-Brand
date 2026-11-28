import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';

/**
 * 1. ScrollProgressHairline — 2px antique-gold scroll reading bar pinned to viewport top.
 */
export function ScrollProgressHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#54202C] via-[#B18A55] to-[#CCA978] z-[95] pointer-events-none"
      aria-hidden="true"
    />
  );
}

/**
 * 2. GoldFiligreeDivider — Animated Indian-arch & diamond SVG graphic between sections.
 */
export function GoldFiligreeDivider({
  dark = false,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  const strokeColor = dark ? '#CCA978' : '#B18A55';
  const lineBg = dark ? 'bg-[#B18A55]/25' : 'bg-[#DCCDBB]';

  return (
    <div
      className={`flex items-center justify-center gap-4 py-6 px-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-[1px] flex-1 max-w-[160px] ${lineBg}`} />
      <svg viewBox="0 0 88 28" className="h-7 w-22 shrink-0" fill="none">
        <motion.path
          d="M4 14 L24 14 M64 14 L84 14"
          stroke={strokeColor}
          strokeWidth="1"
          initial={shouldReduce ? undefined : { pathLength: 0, opacity: 0.3 }}
          whileInView={shouldReduce ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <motion.path
          d="M44 3 L55 14 L44 25 L33 14 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={shouldReduce ? undefined : { pathLength: 0 }}
          whileInView={shouldReduce ? undefined : { pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        />
        <circle cx="44" cy="14" r="2.5" fill={strokeColor} />
        <circle cx="27" cy="14" r="1.3" fill={strokeColor} />
        <circle cx="61" cy="14" r="1.3" fill={strokeColor} />
      </svg>
      <span className={`h-[1px] flex-1 max-w-[160px] ${lineBg}`} />
    </div>
  );
}

/**
 * 3. AtelierCursorAura — Soft radial warm-gold glow following desktop pointers only.
 */
export function AtelierCursorAura() {
  const shouldReduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 25 });

  useEffect(() => {
    if (shouldReduce) return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 180);
      mouseY.set(e.clientY - 180);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY, shouldReduce]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="fixed top-0 left-0 h-[360px] w-[360px] rounded-full pointer-events-none z-30 opacity-35 mix-blend-multiply"
      aria-hidden="true"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(177,138,85,0.22) 0%, rgba(200,167,160,0.08) 45%, transparent 72%)',
        }}
      />
    </motion.div>
  );
}

/**
 * 4. AtelierCurtainIntro — Plays once per browser session on first load.
 */
export function AtelierCurtainIntro() {
  const shouldReduce = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('vayra_intro_seen');
  });

  useEffect(() => {
    if (!visible) return;
    if (shouldReduce) {
      sessionStorage.setItem('vayra_intro_seen', '1');
      setVisible(false);
      return;
    }
    const t = window.setTimeout(() => {
      sessionStorage.setItem('vayra_intro_seen', '1');
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(t);
  }, [visible, shouldReduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[120] bg-[#54202C] flex flex-col items-center justify-center text-[#F7F3ED] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-2"
          >
            <div className="mx-auto h-12 w-12 flex items-center justify-center border border-[#B18A55]/70 mb-4">
              <span className="font-editorial-sc text-2xl text-[#B18A55]">V</span>
            </div>
            <p className="font-editorial-sc text-3xl sm:text-4xl tracking-[0.34em]">
              {siteConfig.brand.name}
            </p>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#DCCDBB]">
              {siteConfig.brand.tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}