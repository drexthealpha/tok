// @vitest-environment happy-dom
// The first screen in index.html: a claim link must not flash the Pay screen
// while the app loads, and that rule must never hide the app's own screens.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const doc = new DOMParser().parseFromString(html, 'text/html');

function styleRules(): string {
  return [...doc.querySelectorAll('style')].map((s) => s.textContent ?? '').join('\n');
}

describe('index.html first screen', () => {
  it('marks claim paths before first paint', () => {
    const inline = [...doc.querySelectorAll('script:not([src])')].map((s) => s.textContent ?? '').join('\n');
    const re = /\/\\\/c\\\/\?\$\//;
    expect(inline).toMatch(re);
    const test = new RegExp('/c/?$');
    expect(test.test('/tok/c/')).toBe(true);
    expect(test.test('/tok/c')).toBe(true);
    expect(test.test('/tok/')).toBe(false);
  });

  it('hides only the static Pay placeholder on claim paths, never the app\'s own .stack screens', () => {
    const css = styleRules();
    expect(css).toContain('.claim #app > .static-pay');
    expect(css).not.toMatch(/\.claim[^{]*\.stack\s*[,{]/);
    expect(doc.querySelector('#app > .static-pay')).not.toBeNull();
    expect(doc.querySelector('#app > .claim-wait')).not.toBeNull();
  });
});
