/**
 * Links for strangers to try Tok on one phone: one sender pays N links of
 * 0.01 USDC on the live page and prints them for the README. Each link can
 * be received once; a received link says so.
 * Run: npx tsx tests/e2e/try-links.ts [N]
 */
import { chromium } from 'playwright';
import { fund, phone, SITE, waitText } from './lib';

const n = Number(process.argv[2] ?? 20);
const browser = await chromium.launch();
try {
  const a = await phone(browser, 'A');
  await a.goto(SITE + 'w');
  await a.getByRole('button', { name: 'Make my wallet' }).click();
  await a.locator('a.mono').first().waitFor({ timeout: 120_000 });
  const wa = (await a.locator('a.mono').first().textContent())!.trim();
  await fund(wa as never, BigInt(n) * 10_000n);
  for (let i = 0; i < n; i++) {
    await a.goto(SITE);
    await a.getByLabel('Amount in USDC').fill('0.01');
    await waitText(a, 'in wallet', 60_000);
    await a.getByRole('button', { name: 'Pay', exact: true }).click();
    await waitText(a, 'Paid into a link');
    console.log('LINK ' + (await a.locator('.card.mono').textContent())!.trim());
  }
} finally {
  await browser.close();
}
