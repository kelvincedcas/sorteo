import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SlotReelProps {
  max: number;
  target: number;
  spinning: boolean;
  revealed: boolean;
  winner: boolean;
  onStop: () => void;
}

export const SlotReel = ({
  max,
  target,
  spinning,
  revealed,
  winner,
  onStop,
}: SlotReelProps) => {
  const [display, setDisplay] = useState<number>(1);
  const rafRef = useRef<number | null>(null);
  const onStopRef = useRef(onStop);
  onStopRef.current = onStop;

  useEffect(() => {
    if (!spinning) return;

    const totalDuration = 2600;
    const start = performance.now();
    let nextTick = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalDuration, 1);
      // Ease-out: interval grows as progress approaches 1 (slows down).
      const interval = 40 + Math.pow(progress, 3) * 320;

      if (now >= nextTick) {
        if (progress < 1) {
          setDisplay(Math.floor(Math.random() * max) + 1);
          nextTick = now + interval;
        }
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
        onStopRef.current();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [spinning, target, max]);

  const digits = String(max).length;
  return (
    <motion.div
      animate={
        revealed
          ? winner
            ? { scale: [1, 1.18, 1], rotate: [0, -2, 2, 0] }
            : { scale: [1, 0.94, 1] }
          : {}
      }
      transition={{ duration: 0.5 }}
      className={[
        'relative flex h-44 w-56 items-center justify-center overflow-hidden rounded-3xl border-2 shadow-2xl',
        winner && revealed
          ? 'border-primary bg-gradient-to-b from-primary/20 to-card shadow-primary/20'
          : revealed
            ? 'border-accent/50 bg-card'
            : 'border-border bg-card',
      ].join(' ')}
    >
      {/* center highlight line */}
      <div className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-border/60" />
      <div
        className={[
          'pointer-events-none absolute inset-0 opacity-40',
          spinning ? 'animate-pulse' : '',
        ].join(' ')}
        style={{
          background:
            'linear-gradient(to bottom, var(--card) 0%, transparent 25%, transparent 75%, var(--card) 100%)',
          zIndex: 2,
        }}
      />
      <motion.span
        key={display}
        initial={spinning ? { y: -24, opacity: 0.4 } : { opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: spinning ? 0.08 : 0.3 }}
        className={[
          'relative z-[1] font-mono font-black tabular-nums',
          digits > 3 ? 'text-6xl' : 'text-7xl',
          winner && revealed
            ? 'text-primary'
            : revealed
              ? 'text-foreground'
              : 'text-foreground/90',
        ].join(' ')}
      >
        {display}
      </motion.span>
    </motion.div>
  );
};
