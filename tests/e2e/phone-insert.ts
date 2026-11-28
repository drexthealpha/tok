/**
 * Put a real phone's screen recording into the demo video, after the
 * receive section: a Tok link opened from WhatsApp on an Android phone,
 * Receive, the phone's own passkey sheet, Received, on the live devnet build.
 *
 * Personal data in the recording is covered before anything else: the chat
 * (contact name, other messages) and the account email on the passkey sheet.
 * Android blanks the screen recording while it checks the fingerprint or
 * screen lock; that stretch plays faster and says why on screen.
 *
 * Run: npx tsx tests/e2e/phone-insert.ts <phone.mp4> <demo.mp4> <seconds where to insert> <out.mp4>
 */
import { execFileSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { speed } from './cut';

const [phone, demo, at, out] = process.argv.slice(2) as [string, string, string, string];
const font = "fontfile='C\\:/Windows/Fonts/arial.ttf'";

// Covered boxes, in the phone recording's own pixels (576x1280) and seconds.
const masks = [
  { x: 0, y: 72, w: 576, h: 898, from: 0, to: 5.5, text: 'chat hidden' },
  { x: 0, y: 1130, w: 576, h: 80, from: 18.5, to: 29.5, text: 'account hidden' },
];
// Sections of the phone recording: [start, end, caption].
const parts: [number, number, string][] = [
  [0, 5.5, 'Real Android phone: the Tok link arrives in WhatsApp'],
  [5.5, 13, 'Tapping it opens Chrome'],
  [13, 29, 'Receive: the phone asks to create a passkey'],
  [29, 61.5, 'Android hides the screen while it checks the fingerprint or screen lock'],
  [61.5, 72, 'Claiming, then Received: the USDC is in the new wallet'],
];
// The blank stretch gets 4 s; every other part plays in real time.
const slots = parts.map(([s, e], i) => (i === 3 ? 4 : e - s));

const f: string[] = [];
const maskChain = masks
  .map(
    (m) =>
      `drawbox=x=${m.x}:y=${m.y}:w=${m.w}:h=${m.h}:color=0x1b2027:t=fill:enable='between(t,${m.from},${m.to})',` +
      `drawtext=${font}:text='${m.text}':x=${m.x + 24}:y=${m.y + m.h / 2 - 14}:fontsize=28:fontcolor=0x9aa4b2:enable='between(t,${m.from},${m.to})'`,
  )
  .join(',');
f.push(`[0:v]${maskChain},fps=30,split=${parts.length}${parts.map((_, i) => `[p${i}]`).join('')}`);
const labels: string[] = [];
parts.forEach(([s, e, caption], i) => {
  const { f: k, label } = speed(e - s, slots[i]!);
  labels.push(`${caption}: ${(e - s).toFixed(1)} s, ${label}`);
  f.push(
    `[p${i}]trim=start=${s}:end=${e},setpts=(PTS-STARTPTS)/${k.toFixed(4)},scale=-2:1080:flags=lanczos,setsar=1,` +
      `pad=1920:1080:(ow-iw)/2:0:color=0x0b0d10,` +
      `drawtext=${font}:text='${label}':x=w-tw-32:y=32:fontsize=36:fontcolor=0x9aa4b2,` +
      `drawtext=${font}:text='${caption.replace(/:/g, '\\:').replace(/,/g, '\\,')}':x=(w-tw)/2:y=h-70:fontsize=30:fontcolor=white:box=1:boxcolor=0x0b0d10@0.85:boxborderw=12[q${i}]`,
  );
});
f.push(`${parts.map((_, i) => `[q${i}]`).join('')}concat=n=${parts.length}:v=1:a=0[ph]`);
// The demo, split where the phone part goes in.
f.push(`[1:v]split=2[d0][d1]`);
f.push(`[d0]trim=end=${at},setpts=PTS-STARTPTS,fps=30[m0]`);
f.push(`[d1]trim=start=${at},setpts=PTS-STARTPTS,fps=30[m1]`);
f.push(`[m0][ph][m1]concat=n=3:v=1:a=0[v]`);

execFileSync(ffmpeg as unknown as string, [
  '-y', '-loglevel', 'error', '-i', phone, '-i', demo, '-filter_complex', f.join(';'),
  '-map', '[v]', '-an', '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', out,
], { stdio: 'inherit' });
console.log(labels.join('\n'));
console.log(`wrote ${out}`);
