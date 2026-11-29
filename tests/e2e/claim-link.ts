/**
 * Receive one real pay link on the live page, the way a first-time receiver
 * does: a fresh browser with a new passkey opens the link, taps Receive with
 * face or fingerprint, and must reach "Received". Prints the signature.
 * Run: npx tsx tests/e2e/claim-link.ts <link>
 */
import { chromium } from 'playwright';
import { phone, waitText } from './lib';

const link = process.argv[2];
if (!link?.includes('#')) throw new Error('give a pay link');
const browser = await chromium.launch();
try {
  const b = await phone(browser, 'receiver');
  const t0 = Date.now();
  await b.goto(link);
  await b.getByRole('button', { name: /Receive/ }).first().waitFor({ timeout: 60_000 });
  await b.getByRole('button', { name: /Receive with face or fingerprint/ }).click();
  await waitText(b, 'Received', 120_000);
  const sig = (await b.locator('.state a').first().textContent().catch(() => '')) ?? '';
  console.log(`Received in ${((Date.now() - t0) / 1000).toFixed(1)} s, signature ${sig.trim()}`);
} finally {
  await browser.close();
}
