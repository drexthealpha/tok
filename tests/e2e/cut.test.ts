// The demo video's speed rule: no section is ever sped up without saying so.
import { describe, expect, it } from 'vitest';
import { speed } from './cut';

describe('video sections', () => {
  it('plays a section within 5% of its slot in real time, at exactly 1x', () => {
    expect(speed(46.4, 45)).toEqual({ f: 1, label: 'real time' });
    expect(speed(10, 12)).toEqual({ f: 1, label: 'real time' });
  });
  it('labels every faster section with its speed', () => {
    const s = speed(46.1, 33);
    expect(s.label).toBe('1.4x speed');
    expect(46.1 / s.f).toBeCloseTo(33, 5);
  });
  it('keeps the design cut under 3 minutes and the Pollar cut under 2', () => {
    const worst = (slots: number[]) => slots.reduce((t, s) => t + s * 1.05, 0);
    expect(worst([12, 40, 30, 45, 33, 10])).toBeLessThan(180);
    expect(worst([8, 20, 40, 32, 10])).toBeLessThan(120);
  });
});
