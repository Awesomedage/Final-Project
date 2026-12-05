// src/services/__tests__/BoardGame.test.js
import { describe, it, expect } from 'vitest';
import { getFallbackBoardGames } from '../BoardGame';

describe('BoardGame Service Error Handling & Fallbacks', () => {
  it('returns a valid fallback array of board games when network/API fails', () => {
    const fallbacks = getFallbackBoardGames();
    
    expect(Array.isArray(fallbacks)).toBe(true);
    expect(fallbacks.length).toBeGreaterThan(0);
    
    const firstGame = fallbacks[0];
    expect(firstGame).toHaveProperty('id');
    expect(firstGame).toHaveProperty('name');
    expect(firstGame).toHaveProperty('image');
  });
});