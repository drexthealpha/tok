import { configDefaults, defineConfig } from 'vitest/config';

// LiteSVM 1.6.2 ships native builds for Linux and macOS only. The chain tests
// that load it run in CI on Linux; elsewhere they are left out, and said so.
const LITESVM = ['tests/claim.test.ts', 'tests/pay.test.ts', 'tests/wallet.test.ts'];
const noLiteSvm = process.platform === 'win32';
if (noLiteSvm) console.log(`LiteSVM has no Windows build: ${LITESVM.join(', ')} run in CI on Linux, not here.`);

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  test: {
    include: ['packages/*/test/**/*.test.ts', 'server/test/**/*.test.ts', 'web/test/**/*.test.ts', 'web/test/**/*.test.tsx', 'tests/**/*.test.ts'],
    exclude: [...configDefaults.exclude, ...(noLiteSvm ? LITESVM : [])],
    testTimeout: 60_000,
    pool: 'forks',
  },
});
