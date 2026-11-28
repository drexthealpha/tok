/**
 * The Pollar track's demo cut, 2 minutes at most, on the live devnet build.
 * Phone A pays a link with a passkey. Phone B has no passkey: it receives
 * with email (Pollar makes its Solana wallet) and sends USDC on with the fee
 * paid by Pollar. The window is visible: the person types the email and the
 * code from the email into phone B themself. Sped-up parts say so on screen.
 * Run: npx tsx tests/e2e/pollar-video.ts <out.mp4>
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import ffmpeg from 'ffmpeg-static';
import { chromium, type Browser, type Page } from 'playwright';
import { fund, SITE } from './lib';

const out = process.argv[2] ?? 'tok-pollar.mp4';
const dir = join(process.cwd(), 'video-tmp-pollar');
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });

const CAPTION = `
  window.__cap = (t) => {
    let el = document.getElementById('__cap');
    if (!el) {
      el = document.createElement('div');
      el.id = '__cap';
      el.style.cssText = 'position:fixed;left:8px;right:8px;top:4px;z-index:99;background:rgba(61,220,151,.95);color:#062016;font:600 15px system-ui;padding:8px 10px;border-radius:10px;text-align:center';
      document.documentElement.appendChild(el);
    }
    el.textContent = t;
    el.style.display = t ? 'block' : 'none';
    document.body.style.paddingTop = t ? el.offsetHeight + 8 + 'px' : '';
  };`;

const videoStart = new Map<Page, number>();

async function phone(browser: Browser, sub: string, passkey: boolean) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 720 },
    recordVideo: { dir: join(dir, sub), size: { width: 390, height: 720 } },
    userAgent: 'Mozilla/5.0 (Linux; Android 15) Chrome/131 Mobile Safari/537.36',
  });
  const page = await ctx.newPage();
  // Playwright starts this page's video when the page is made.
  videoStart.set(page, Date.now());
  page.setDefaultNavigationTimeout(90_000);
  if (passkey) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('WebAuthn.enable');
    await cdp.send('WebAuthn.addVirtualAuthenticator', {
      options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true },
    });
  }
  await page.addInitScript(CAPTION);
  return page;
}
const cap = (p: Page, t: string) => p.evaluate((x) => (window as unknown as { __cap: (t: string) => void }).__cap(x), t).catch(() => undefined);
const see = (p: Page, text: string | RegExp, ms = 120_000) => p.getByText(text).first().waitFor({ timeout: ms });

const browser = await chromium.launch({ headless: false });
try {
  const a = await phone(browser, 'a', true);
  const b = await phone(browser, 'b', false);
  await a.goto(SITE + 'w');
  await a.getByRole('button', { name: 'Make my wallet' }).click();
  await a.locator('a.mono').first().waitFor({ timeout: 120_000 });
  await fund((await a.locator('a.mono').first().textContent())!.trim() as never, 50_000n);

  const recStart = Date.now();
  const marks: number[] = [];
  const mark = () => marks.push((Date.now() - recStart) / 1000);
  mark();
  await a.goto(SITE);
  await b.goto(SITE + 'w');
  await cap(a, 'Phone A pays with a passkey');
  await cap(b, 'Phone B has no passkey: it receives with email, through Pollar');
  await a.waitForTimeout(8000);

  mark();
  await a.getByLabel('Amount in USDC').fill('0.05');
  await see(a, 'in wallet', 60_000);
  await a.getByRole('button', { name: 'Pay', exact: true }).click();
  await see(a, 'Paid into a link');
  const link = (await a.locator('.card.mono').textContent())!.trim();
  await cap(a, 'Paid into a link. It goes into any chat app');

  mark();
  await b.goto(link);
  await see(b, '0.05 USDC', 60_000);
  await b.getByText('Receive with email instead').click();
  await cap(b, 'Receive with email: Pollar makes a Solana wallet for this email');
  console.log('\n>>> In the visible window on the right (phone B): type your email, tap Send code, type the code, tap Receive.\n');
  await see(b, 'Received', 600_000);
  await cap(b, 'Received into the Pollar wallet. No passkey, no app, no SOL');
  await b.waitForTimeout(3000);

  mark();
  await b.goto(SITE + 'w');
  await cap(b, 'Send on from the Pollar wallet. Pollar pays the fee');
  const box = b.locator('.card', { hasText: 'Pollar wallet' });
  await box.locator('input[placeholder^="Send to"]').fill('5MzwkLVBQSTyzJDRXivdGyMPFkHoe7P2PpLnPZnsHrTb');
  await box.locator('input[placeholder="USDC"]').fill('0.01');
  await box.getByRole('button', { name: 'Send' }).click();
  await box.getByRole('button', { name: 'Confirm' }).click();
  await see(b, /Sent ·/, 180_000);
  await b.waitForTimeout(3000);

  mark();
  await cap(a, 'Tok, open source (MIT): github.com/drexthealpha/tok');
  await cap(b, 'Pollar: email sign-in, Solana wallet, sponsored fees. Devnet');
  await a.waitForTimeout(6000);
  mark();

  const skips = [a, b].map((p) => (recStart - videoStart.get(p)!) / 1000);
  await a.context().close();
  await b.context().close();
  const va = join(dir, 'a', readdirSync(join(dir, 'a'))[0]!);
  const vb = join(dir, 'b', readdirSync(join(dir, 'b'))[0]!);
  // Slots add up to 110 s, under the track's 2 minutes. Longer sections play
  // faster and say so on screen; nothing is cut out.
  const slots = [8, 20, 40, 32, 10];
  const parts: string[] = [];
  for (let i = 0; i < slots.length; i++) {
    const len = marks[i + 1]! - marks[i]!;
    const f = Math.max(1, len / slots[i]!);
    const label = f > 1.05 ? `${f.toFixed(1)}x speed` : 'real time';
    console.log(`section ${i + 1}: ${len.toFixed(1)} s recorded, ${slots[i]} s slot, ${label}`);
    for (const [k, inp] of ['0', '1'].entries()) {
      const s = skips[k]! + marks[i]!;
      parts.push(`[${inp}:v]trim=start=${s.toFixed(2)}:end=${(s + len).toFixed(2)},setpts=(PTS-STARTPTS)/${f.toFixed(4)}[${k ? 'b' : 'a'}${i}]`);
    }
    parts.push(
      `[a${i}][b${i}]hstack=inputs=2,pad=1280:720:(ow-iw)/2:0:color=0x0b0d10,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='${label}':x=w-tw-24:y=24:fontsize=24:fontcolor=0x9aa4b2[s${i}]`,
    );
  }
  const concat = slots.map((_, i) => `[s${i}]`).join('') + `concat=n=${slots.length}:v=1:a=0[v]`;
  execFileSync(ffmpeg as unknown as string, [
    '-y', '-i', va, '-i', vb, '-filter_complex', [...parts, concat].join(';'),
    '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', out,
  ], { stdio: 'inherit' });
  console.log(`wrote ${out}`);
} finally {
  await browser.close();
}
