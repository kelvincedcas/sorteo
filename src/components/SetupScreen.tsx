import type React from 'react';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Ticket, Users, Repeat, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
interface SetupScreenProps {
  onStart: (participants: number, attempts: number) => void;
}

export const SetupScreen = ({ onStart }: SetupScreenProps) => {
  const [participants, setParticipants] = useState('100');
  const [attempts, setAttempts] = useState('3');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = Number.parseInt(participants, 10);
    const a = Number.parseInt(attempts, 10);

    if (!Number.isFinite(p) || p < 1) {
      setError('Enter a valid number of participants (at least 1).');
      return;
    }
    if (!Number.isFinite(a) || a < 1) {
      setError('Enter a valid number of attempts (at least 1).');
      return;
    }
    if (a > p) {
      setError("Attempts can't exceed the number of participants.");
      return;
    }
    setError(null);
    onStart(p, a);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ rotate: -12, scale: 0.6 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 12,
              delay: 0.1,
            }}
            className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20"
          >
            <Ticket className="size-8" />
          </motion.div>
          <h1 className="text-balance text-3xl font-bold tracking-tight">
            Sistema de sorteos
          </h1>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            Configura tu sorteo. El último intento revelará al ganador; todos
            los números mostrados antes serán descartados.
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="participants" className="flex items-center gap-2">
                <Users className="size-4 text-primary" />
                Número de participantes
              </Label>
              <Input
                id="participants"
                type="number"
                inputMode="numeric"
                min={1}
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
                className="text-lg"
              />
              <p className="text-xs text-muted-foreground">
                Los números del 1 al {participants || 'N'} participarán en el
                sorteo.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="attempts" className="flex items-center gap-2">
                <Repeat className="size-4 text-primary" />
                Número de intentos
              </Label>
              <Input
                id="attempts"
                type="number"
                inputMode="numeric"
                min={1}
                value={attempts}
                onChange={(e) => setAttempts(e.target.value)}
                className="text-lg"
              />
              <p className="text-xs text-muted-foreground">
                {(() => {
                  const a = Number.parseInt(attempts, 10);
                  if (!Number.isFinite(a) || a < 1)
                    return 'El último número sorteado siempre será el ganador.';
                  if (a === 1)
                    return '1 intento: el primer número sorteado será el ganador.';
                  return `${a - 1} números${a - 1 === 1 ? '' : 's'} descartados, y el ganador se determinará en el intento ${a}.`;
                })()}
              </p>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium text-destructive"
              >
                {error}
              </motion.p>
            )}

            <Button
              type="submit"
              size="lg"
              className="mt-2 gap-2 text-base font-semibold"
            >
              <Sparkles className="size-4" />
              Iniciar el sorteo
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};
