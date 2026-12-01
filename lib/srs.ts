import type { CardState } from "./types";
import { FLASHCARDS } from "./cards";

const DAY = 24 * 60 * 60 * 1000;
const INTERVALS = [0, 1 * DAY, 3 * DAY, 7 * DAY]; // by level 0..3 (level 0 = due now-ish)

export function initialCardState(): CardState {
  return { level: 0, due: 0, seen: 0, known: 0 };
}

/** Apply a জানি / জানি না answer and return the new state for the card. */
export function answerCard(prev: CardState | undefined, known: boolean, now = Date.now()): CardState {
  const s = prev ?? initialCardState();
  if (known) {
    const level = Math.min(3, s.level + 1);
    return { level, due: now + INTERVALS[level], seen: s.seen + 1, known: s.known + 1 };
  }
  return { level: 0, due: now + 10 * 60 * 1000, seen: s.seen + 1, known: s.known };
}

export function dueCards(states: Record<string, CardState>, now = Date.now()) {
  return FLASHCARDS.filter((c) => {
    const s = states[c.id];
    if (!s) return true; // never seen → due
    return s.due <= now;
  });
}

export function cardStats(states: Record<string, CardState>) {
  const total = FLASHCARDS.length;
  let seen = 0;
  let mastered = 0;
  for (const c of FLASHCARDS) {
    const s = states[c.id];
    if (s && s.seen > 0) seen++;
    if (s && s.level >= 3) mastered++;
  }
  return { total, seen, mastered, due: dueCards(states).length };
}
