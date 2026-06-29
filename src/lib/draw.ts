import { forcedWinner, riggedSequence } from './raffle-config';

/**
 * Builds the full ordered list of numbers to be drawn.
 * - One number per attempt.
 * - The last number is the winner; all prior numbers are discarded.
 * - Honors rigged numbers from raffle-config, filling the rest randomly
 *   with non-repeating values within [1, participants].
 */
export function buildDrawSequence(
  participants: number,
  attempts: number,
): number[] {
  const used = new Set<number>();
  const result: number[] = [];

  const pushUnique = (n: number) => {
    if (n >= 1 && n <= participants && !used.has(n)) {
      used.add(n);
      result.push(n);
      return true;
    }
    return false;
  };

  // 1. Apply the rigged sequence (in order) where valid.
  for (const n of riggedSequence) {
    if (result.length >= attempts) break;
    pushUnique(n);
  }

  // 2. Fill any remaining slots (except possibly the final winner slot) randomly.
  const randomPool = shuffle(
    Array.from({ length: participants }, (_, i) => i + 1).filter(
      (n) => !used.has(n),
    ),
  );

  while (result.length < attempts) {
    const next = randomPool.pop();
    if (next === undefined) break;
    pushUnique(next);
  }

  // 3. If a winner is forced (and no rigged sequence dictated the last slot),
  //    swap it into the final position.
  if (forcedWinner !== null && riggedSequence.length < attempts) {
    if (
      forcedWinner >= 1 &&
      forcedWinner <= participants &&
      result.length === attempts
    ) {
      const existingIndex = result.indexOf(forcedWinner);
      if (existingIndex !== -1) {
        // Move the forced winner to the end.
        result.splice(existingIndex, 1);
        result.push(forcedWinner);
      } else {
        // Replace the last slot with the forced winner.
        result[result.length - 1] = forcedWinner;
      }
    }
  }

  return result;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
