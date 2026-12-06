import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PIECES_PER_SIDE } from '../src/game/constants.js';
import { MAX_SPREAD_DEGREES, MIN_SPREAD_DEGREES } from '../src/game/rules.js';
import { MAX_HALF_FLIPS, MIN_HALF_FLIPS } from '../src/game/traitors.js';

// The in-game rules are plain text in index.html, so nothing ties their numbers to the code.
const html = readFileSync('index.html', 'utf8');
const rules = html
  .match(/<dialog id="rules"[\s\S]*?<\/dialog>/)[0]
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ');

describe('in-game rules', () => {
  it('covers every topic players need', () => {
    for (const topic of [
      'Goal',
      'Taking a turn',
      'Who plays first',
      'Traitor check',
      'How the game ends',
    ])
      expect(rules).toContain(topic);
  });

  it('quotes the numbers the game actually uses', () => {
    expect(rules).toContain(`${PIECES_PER_SIDE} checkers`);
    expect(rules).toContain(`${MIN_SPREAD_DEGREES}° either way`);
    expect(rules).toContain(`${MAX_SPREAD_DEGREES}° on the hardest`);
    expect(rules).toContain(`${MIN_HALF_FLIPS} to ${MAX_HALF_FLIPS} half-flips`);
  });
});
