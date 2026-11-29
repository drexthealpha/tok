// The public uptime record: what the scheduler's checks of /health answered.
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import type { Kora } from '../src/kora';

const kora: Kora = { payer: async () => 'ByWbpvCjdgiUdamJ7t47toUMreqapqgPcBfjyTkEcNX2', signAndSend: async () => 'sig' };

describe('GET /uptime', () => {
  it('reports the checks, how many answered 200, the share and the period', async () => {
    const app = createApp({ kora, origins: [], uptime: async () => ({ checks: 40, ok: 39, first: '2026-11-28T18:30:00Z', last: '2026-11-29T01:00:00Z' }) });
    const r = await app.request('/uptime');
    expect(r.status).toBe(200);
    const j = (await r.json()) as { checks: number; ok: number; okShare: number; first: string; last: string };
    expect(j).toMatchObject({ checks: 40, ok: 39, first: '2026-11-28T18:30:00Z', last: '2026-11-29T01:00:00Z' });
    expect(j.okShare).toBeCloseTo(0.975, 5);
  });
  it('says so when the record is not set up', async () => {
    const r = await createApp({ kora, origins: [] }).request('/uptime');
    expect(r.status).toBe(503);
  });
});
