import { buildDrawSequence } from '#lib/draw.ts';
import { useState } from 'react';
import type { RaffleState } from './types/raffle-state.inteface';
import { DrawScreen } from '#components/DrawScreen.tsx';
import { SetupScreen } from '#components/SetupScreen.tsx';

export const RaffleWeb = () => {
  const [raffle, setRaffle] = useState<RaffleState | null>(null);

  const handleStart = (participants: number, attempts: number) => {
    const sequence = buildDrawSequence(participants, attempts);
    setRaffle({ participants, attempts, sequence });
  };
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      {raffle ? (
        <DrawScreen
          participants={raffle.participants}
          attempts={raffle.attempts}
          sequence={raffle.sequence}
          onReset={() => setRaffle(null)}
        />
      ) : (
        <SetupScreen onStart={handleStart} />
      )}
    </main>
  );
};
