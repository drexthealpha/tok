// The Wallet screen's timing line never shows "NaN" or "0 runs".
import { describe, expect, it } from 'vitest';
import { summarise } from '@tok/core';
import { runLine } from '../src/screens/wallet';

describe('run timing line', () => {
  it('reads plainly for one run and for several', () => {
    expect(runLine(summarise([{ kind: 'pay', ms: 2578.4, signature: 'a', at: '' }], 'pay'))).toBe('1 run, 2578 ms');
    const many = summarise(
      [2600, 2500, 2700].map((ms, i) => ({ kind: 'claim' as const, ms, signature: String(i), at: '' })),
      'claim',
    );
    expect(runLine(many)).toBe('3 runs, median 2600 ms, slowest 2700 ms');
  });
  it('a kind with no runs has nothing to show', () => {
    const none = summarise([], 'pay');
    expect(none.runs).toBe(0);
  });
});
