import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Headphones,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';

const FLOATING_NODES = [
  {
    id: 'electronics',
    Icon: Headphones,
    label: 'Audio & Tech',
    position: 'top-3 left-2 sm:top-6 sm:left-4',
    floatY: [-5, 5, -5],
    duration: 5.4,
    delay: 0,
  },
  {
    id: 'ai-budget',
    Icon: Sparkles,
    label: 'AI Match • USD',
    position: 'top-6 right-2 sm:top-10 sm:right-3',
    floatY: [6, -6, 6],
    duration: 6.2,
    delay: 0.4,
  },
  {
    id: 'fashion',
    Icon: ShoppingBag,
    label: 'Curated Retail',
    position: 'bottom-8 left-3 sm:bottom-12 sm:left-5',
    floatY: [5, -5, 5],
    duration: 6.6,
    delay: 0.8,
  },
  {
    id: 'compare',
    Icon: SlidersHorizontal,
    label: 'Spec Compare',
    position: 'bottom-4 right-3 sm:bottom-8 sm:right-5',
    floatY: [-6, 6, -6],
    duration: 5.8,
    delay: 0.2,
  },
];

const ORBIT_PARTICLES = [
  { id: 'p1', size: 'h-2 w-2', pos: 'top-14 left-1/4', delay: 0, duration: 7 },
  { id: 'p2', size: 'h-1.5 w-1.5', pos: 'top-1/3 right-10', delay: 1.2, duration: 8 },
  { id: 'p3', size: 'h-2 w-2', pos: 'bottom-16 left-1/3', delay: 0.7, duration: 7.5 },
  { id: 'p4', size: 'h-1.5 w-1.5', pos: 'bottom-1/4 right-1/4', delay: 1.8, duration: 6.5 },
];

export default function HeroIllustration() {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false
  );

  const canParallax = hasFinePointer && !prefersReducedMotion;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = (e) => setHasFinePointer(e.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handlePointerMove = (e) => {
    if (!canParallax) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center select-none lg:max-w-[520px]"
      style={{ perspective: 1100 }}
    >
      {/* Soft radial light behind illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(174,179,188,0.22) 0%, rgba(245,245,245,0.45) 45%, rgba(255,255,255,0) 72%)',
        }}
      />

      {/* Faint silver orbital circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full border border-silver/25"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 48, repeat: Infinity, ease: 'linear' }
        }
        className="pointer-events-none absolute inset-12 rounded-full border border-dashed border-silver/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-22 rounded-full border border-silver/20"
      />

      {/* Subtle floating silver particles (desktop/tablet) */}
      {ORBIT_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [-6, 6, -6],
                  opacity: [0.35, 0.8, 0.35],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className={`pointer-events-none absolute hidden rounded-full bg-silver sm:block ${p.size} ${p.pos}`}
        />
      ))}

      {/* Interactive 3D Parallax Container */}
      <motion.div
        style={
          canParallax
            ? {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Main Floating Layered Geometric Platform */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative flex items-center justify-center"
        >
          {/* Soft floor shadow */}
          <div
            aria-hidden="true"
            className="absolute -bottom-12 h-10 w-48 rounded-full bg-obsidian/15 blur-xl sm:w-56"
          />

          {/* Base Silver/Light-Grey Layer */}
          <div
            aria-hidden="true"
            className="absolute h-44 w-44 translate-y-4 rounded-3xl border border-line bg-surface-secondary shadow-lg sm:h-52 sm:w-52"
            style={{
              transform: 'rotateX(58deg) rotateZ(45deg)',
            }}
          />

          {/* Mid Graphite Layer */}
          <div
            aria-hidden="true"
            className="absolute h-44 w-44 translate-y-2 rounded-3xl border border-graphite/40 bg-graphite/90 shadow-md dark:border-silver/30 dark:bg-[#202228] sm:h-52 sm:w-52"
            style={{
              transform: 'rotateX(58deg) rotateZ(45deg)',
            }}
          />

          {/* Top Obsidian Platform Deck */}
          <div
            className="relative flex h-44 w-44 items-center justify-center rounded-3xl border border-silver/40 bg-obsidian shadow-2xl dark:border-silver/50 dark:bg-[#191B20] sm:h-52 sm:w-52"
            style={{
              transform: 'rotateX(58deg) rotateZ(45deg)',
              boxShadow:
                '0 24px 48px -12px rgba(16, 17, 20, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
            }}
          >
            {/* Subtle deck grid lines */}
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-2xl border border-white/10"
            />
          </div>

          {/* Elevated Centerpiece: VELORA V Monogram Plinth */}
          <div className="absolute -translate-y-6 flex flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-silver/50 bg-surface-card shadow-[0_18px_36px_-10px_rgba(16,17,20,0.28)] sm:h-24 sm:w-24">
              <svg
                viewBox="0 0 48 48"
                className="h-11 w-11 text-ink sm:h-13 sm:w-13"
                fill="none"
                aria-label="VELORA V monogram"
              >
                <path
                  d="M10 11L24 38L38 11H31.5L24 26.2L16.5 11H10Z"
                  fill="currentColor"
                />
                <path d="M21 38H27L24 32L21 38Z" fill="#AEB3BC" />
              </svg>
            </div>
            <span className="mt-2.5 rounded-full border border-line bg-surface-card/95 px-3 py-0.5 text-[10px] font-semibold tracking-[0.22em] text-ink shadow-xs backdrop-blur-xs">
              VELORA AI
            </span>
          </div>
        </motion.div>

        {/* Floating Product-Inspired Geometric Objects */}
        {FLOATING_NODES.map((node) => {
          const Icon = node.Icon;
          return (
            <motion.div
              key={node.id}
              animate={
                prefersReducedMotion ? undefined : { y: node.floatY }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: node.duration,
                      delay: node.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className={`absolute z-10 flex items-center gap-2.5 rounded-2xl border border-line bg-surface-card/95 px-3 py-2.5 shadow-[0_12px_28px_-8px_rgba(16,17,20,0.12)] backdrop-blur-xs sm:px-3.5 sm:py-3 ${node.position}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-secondary text-ink">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium tracking-tight text-ink sm:text-xs">
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
