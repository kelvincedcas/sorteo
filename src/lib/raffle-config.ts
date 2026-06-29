/**
 * ============================================================================
 *  RAFFLE CONFIGURATION
 * ============================================================================
 *
 *  Use this file to RIG the raffle by selecting the exact numbers that get
 *  drawn, via code.
 *
 *  HOW IT WORKS
 *  ------------
 *  - The raffle draws one number per "attempt".
 *  - The LAST drawn number is the WINNER. Every number before it is "discarded".
 *    (e.g. with 3 attempts: draw #1 discarded, draw #2 discarded, draw #3 wins)
 *
 *  RIGGING THE DRAW
 *  ----------------
 *  Add entries to `riggedSequence` below. Each entry is the participant number
 *  you want drawn for that attempt, in order. The final entry is the winner.
 *
 *  - Numbers must be within the participant range (1..participants).
 *  - If you provide FEWER rigged numbers than attempts, the remaining draws are
 *    filled with random (non-repeating) numbers.
 *  - If you provide MORE rigged numbers than attempts, only the first
 *    `attempts` numbers are used.
 *  - Leave the array empty ([]) for a fully random, fair raffle.
 *
 *  EXAMPLE
 *  -------
 *  // 3 attempts, force 7 then 12 to be discarded, and 42 to win:
 *  export const riggedSequence: number[] = [7, 12, 42]
 *
 *  // Only force the winner (last attempt), random discards before it:
 *  // leave riggedSequence empty and set forcedWinner = 42 below instead.
 */

export const riggedSequence: number[] = [];

/**
 * Optionally force ONLY the winner (the final drawn number), letting all the
 * discarded draws be random. Set to a number to enable, or null to disable.
 * If both `riggedSequence` and `forcedWinner` are set, `riggedSequence` wins.
 */
export const forcedWinner: number | null = null;
