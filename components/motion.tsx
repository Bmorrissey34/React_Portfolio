'use client';

import { createContext, useContext, useState, type PointerEvent, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';

const MotionContext = createContext({ reducedMotion: false, systemReducedMotion: false, paused: false, toggleMotion: () => {} });

export function MotionProvider({ children }: { children: ReactNode }) {
  const systemReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const reducedMotion = Boolean(systemReducedMotion) || paused;
  return (
    <MotionContext.Provider value={{ reducedMotion, systemReducedMotion: Boolean(systemReducedMotion), paused, toggleMotion: () => setPaused((value) => !value) }}>
      <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
        <LazyMotion features={domAnimation} strict>
          <div className="motion-root" data-motion={reducedMotion ? 'reduced' : 'full'}>{children}</div>
        </LazyMotion>
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export function usePortfolioMotion() { return useContext(MotionContext); }

// Content stays visible in server HTML; keyframes begin only when it enters view.
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { reducedMotion } = usePortfolioMotion();
  return (
    <m.div className={className} initial={false}
      animate={reducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reducedMotion ? undefined : { opacity: [0, 1], y: [24, 0] }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}

export function InteractiveCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { reducedMotion } = usePortfolioMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const lightOpacity = useMotionValue(0);
  const rotateX = useSpring(0, { stiffness: 180, damping: 28 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 28 });
  const background = useMotionTemplate`radial-gradient(460px circle at ${pointerX}px ${pointerY}px, rgb(103 232 249 / 0.1), transparent 75%)`;
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerX.set(x); pointerY.set(y); lightOpacity.set(1);
    rotateX.set((0.5 - y / rect.height) * 2);
    rotateY.set((x / rect.width - 0.5) * 2);
  }
  function resetPointer() { rotateX.set(0); rotateY.set(0); lightOpacity.set(0); }
  return (
    <m.article className={`interactive-card group relative h-full ${className}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}
      style={{ rotateX: reducedMotion ? 0 : rotateX, rotateY: reducedMotion ? 0 : rotateY, transformPerspective: 1200 }}>
      {children}
      <m.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background, opacity: reducedMotion ? 0 : lightOpacity }} />
    </m.article>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const { reducedMotion } = usePortfolioMotion();
  return reducedMotion ? null : <m.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}
