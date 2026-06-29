import { useCallback, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, RotateCcw, Trophy, X } from 'lucide-react';
import { Button } from './ui/button';
import { SlotReel } from './SlotReel';
import { Card } from './ui/card';

interface DrawScreenProps {
  participants: number;
  attempts: number;
  sequence: number[];
  onReset: () => void;
}
type Phase = 'idle' | 'spinning' | 'revealed' | 'done';

export const DrawScreen = ({
  participants,
  attempts,
  sequence,
  onReset,
}: DrawScreenProps) => {
  const [current, setCurrent] = useState(0); // index of the attempt being drawn
  const [phase, setPhase] = useState<Phase>('idle');
  const [history, setHistory] = useState<number[]>([]);
  const confettiFired = useRef(false);

  const isLast = current === attempts - 1;
  const target = sequence[current];

  const fireConfetti = useCallback(() => {
    const end = Date.now() + 1200;
    const colors = ['#f5c542', '#ef6f53', '#ffffff'];
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
    confetti({ particleCount: 120, spread: 100, origin: { y: 0.4 }, colors });
  }, []);

  const handleSpin = () => {
    if (phase === 'spinning') return;
    setPhase('spinning');
  };

  const handleReelStop = () => {
    setPhase('revealed');
    setHistory((h) => [...h, target]);
    if (isLast && !confettiFired.current) {
      confettiFired.current = true;
      setTimeout(fireConfetti, 150);
    }
  };

  const handleNext = () => {
    if (isLast) {
      setPhase('done');
      return;
    }
    setCurrent((c) => c + 1);
    setPhase('idle');
  };
  return (
    <div className="flex min-h-screen flex-col items-center px-6 py-10">
      {/* Header */}
      <div className="flex w-full max-w-2xl items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Rifa en vivo
          </p>
          <p className="text-sm text-muted-foreground">
            {participants} participantes · {attempts} intentos
            {attempts === 1 ? '' : 's'}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="gap-2 text-muted-foreground"
        >
          <RotateCcw className="size-4" />
          Nuevo sorteo
        </Button>
      </div>

      {/* Progress dots */}
      <div className="mt-6 flex items-center gap-2">
        {Array.from({ length: attempts }).map((_, i) => {
          const done = i < history.length;
          const active = i === current;
          const winnerDot = i === attempts - 1;
          return (
            <div
              key={i}
              className={[
                'h-2 rounded-full transition-all duration-300',
                active ? 'w-8' : 'w-2',
                done && winnerDot
                  ? 'bg-primary'
                  : done
                    ? 'bg-accent'
                    : active
                      ? 'bg-primary/60'
                      : 'bg-border',
              ].join(' ')}
            />
          );
        })}
      </div>

      {/* Stage */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8 py-10">
        <AnimatePresence mode="wait">
          {phase !== 'done' ? (
            <motion.div
              key="stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex flex-col items-center gap-1 text-center">
                <span
                  className={[
                    'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider',
                    isLast
                      ? 'bg-primary/15 text-primary'
                      : 'bg-secondary text-muted-foreground',
                  ].join(' ')}
                >
                  {isLast
                    ? 'Último intento · Ganador'
                    : `Intento ${current + 1} · Descartar`}
                </span>
                <p className="text-sm text-muted-foreground">
                  {phase === 'revealed'
                    ? isLast
                      ? '¡Tenemos un ganador!'
                      : 'Este número es descartado.'
                    : isLast
                      ? 'Sortear el número ganador.'
                      : 'Sortear y descartar el siguiente número'}
                </p>
              </div>

              <SlotReel
                max={participants}
                target={target}
                spinning={phase === 'spinning'}
                revealed={phase === 'revealed'}
                winner={isLast && phase === 'revealed'}
                onStop={handleReelStop}
              />

              <div className="h-12">
                <AnimatePresence mode="wait">
                  {phase === 'idle' && (
                    <motion.div
                      key="spin"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Button
                        size="lg"
                        onClick={handleSpin}
                        className="gap-2 text-base font-semibold"
                      >
                        {isLast ? 'Sortear ganador' : 'Sortear'}
                      </Button>
                    </motion.div>
                  )}
                  {phase === 'revealed' && (
                    <motion.div
                      key="next"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Button
                        size="lg"
                        onClick={handleNext}
                        className="gap-2 text-base font-semibold"
                      >
                        {isLast ? (
                          <>
                            <Trophy className="size-4" />
                            Ver resultados
                          </>
                        ) : (
                          <>
                            Siguiente intento
                            <ChevronRight className="size-4" />
                          </>
                        )}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <WinnerCard
              key="winner"
              winner={sequence[attempts - 1]}
              onReset={onReset}
            />
          )}
        </AnimatePresence>
      </div>

      {/* History */}
      {history.length > 0 && phase !== 'done' && (
        <div className="w-full max-w-2xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Números extraídos
          </p>
          <div className="flex flex-wrap gap-2">
            {history.map((n, i) => {
              const winnerChip = i === attempts - 1;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={[
                    'flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums',
                    winnerChip
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-card text-muted-foreground',
                  ].join(' ')}
                >
                  {winnerChip ? (
                    <Trophy className="size-3.5" />
                  ) : (
                    <X className="size-3.5 opacity-60" />
                  )}
                  {n}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

function WinnerCard({
  winner,
  onReset,
}: {
  winner: number;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 160, damping: 16 }}
      className="w-full max-w-md"
    >
      <Card className="flex flex-col items-center gap-5 border-primary/30 bg-card p-10 text-center">
        <motion.div
          initial={{ rotate: -20, scale: 0.5 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 10,
            delay: 0.1,
          }}
          className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30"
        >
          <Trophy className="size-10" />
        </motion.div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            El número ganador es
          </p>
          <p className="mt-1 text-7xl font-black tabular-nums text-primary">
            {winner}
          </p>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          El número #{winner} ha ganado el sorteo. ¡Felicitaciones!
        </p>
        <Button
          onClick={onReset}
          variant="secondary"
          size="lg"
          className="mt-2 gap-2"
        >
          <RotateCcw className="size-4" />
          Nuevo sorteo
        </Button>
      </Card>
    </motion.div>
  );
}
