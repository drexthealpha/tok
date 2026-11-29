/**
 * Cut two phones' recordings into one side-by-side video. Each section of the
 * script gets a slot. A section whose clock time is longer than its slot by
 * more than 5% plays faster and says so on screen ("2.4x speed"); every other
 * section plays over its clock time ("real time"). Nothing is cut out.
 *
 * Playwright's recordings can drop time while a page is idle, so a raw video's
 * own time is not the clock. Each section is given by its clock times (marks)
 * and, for each phone, where it starts and ends in that phone's raw video
 * (found from the captions, which change at known clock times). Speeds are
 * worked out from the clock, never from the raw video.
 *
 * Re-cut a recording: npx tsx tests/e2e/cut.ts <recording dir> <slots, comma separated> <out.mp4>
 * (reads marks.json: marks, and raw [[A...], [B...]] or skips [A, B]; optional masks)
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ffmpeg from 'ffmpeg-static';

/** The speed a section plays at, and its on-screen label. */
export function speed(len: number, slot: number): { f: number; label: string } {
  const r = len / slot;
  return r > 1.05 ? { f: r, label: `${r.toFixed(1)}x speed` } : { f: 1, label: 'real time' };
}

/** A box hidden on one phone's raw video between two of its raw times, e.g. a typed email. */
export interface Mask {
  input: 0 | 1;
  x: number;
  y: number;
  w: number;
  h: number;
  from: number;
  to: number;
  text: string;
}

export interface CutPlan {
  marks: number[];
  raw?: [number[], number[]];
  skips?: number[];
  masks?: Mask[];
  /** A line shown under every section, e.g. what the two windows are. */
  footer?: string;
}

export function cut(dir: string, plan: CutPlan, slots: number[], out: string): string[] {
  const { marks } = plan;
  const raw = plan.raw ?? ([0, 1].map((k) => marks.map((m) => plan.skips![k]! + m)) as [number[], number[]]);
  const va = join(dir, 'a', readdirSync(join(dir, 'a')).find((f) => f.endsWith('.webm'))!);
  const vb = join(dir, 'b', readdirSync(join(dir, 'b')).find((f) => f.endsWith('.webm'))!);
  const parts: string[] = [];
  const labels: string[] = [];
  const font = "fontfile='C\\:/Windows/Fonts/arial.ttf'";
  // Masks first, on each phone's raw stream.
  for (const k of [0, 1]) {
    const ms = (plan.masks ?? []).filter((m) => m.input === k);
    const chain = ms
      .map(
        (m) =>
          `drawbox=x=${m.x}:y=${m.y}:w=${m.w}:h=${m.h}:color=0x1b2027:t=fill:enable='between(t,${m.from},${m.to})',` +
          `drawtext=${font}:text='${m.text}':x=${m.x + 12}:y=${m.y + m.h / 2 - 9}:fontsize=18:fontcolor=0x9aa4b2:enable='between(t,${m.from},${m.to})'`,
      )
      .join(',');
    // The page is the top-left 390x720 CSS pixels of each recording.
    parts.push(`[${k}:v]crop=w='min(iw,390)':h='min(ih,720)':x=0:y=0,${chain || 'null'},split=${slots.length}${slots.map((_, i) => `[r${k}_${i}]`).join('')}`);
  }
  for (let i = 0; i < slots.length; i++) {
    const len = marks[i + 1]! - marks[i]!;
    const { f, label } = speed(len, slots[i]!);
    const play = len / f;
    labels.push(`section ${i + 1}: ${len.toFixed(1)} s on the clock, ${slots[i]} s slot, ${label}, plays ${play.toFixed(1)} s`);
    for (const k of [0, 1]) {
      const s = raw[k]![i]!;
      const e = raw[k]![i + 1]!;
      // Fit this phone's raw stretch into the section's playing time.
      parts.push(`[r${k}_${i}]trim=start=${s.toFixed(2)}:end=${e.toFixed(2)},setpts=(PTS-STARTPTS)*${(play / (e - s)).toFixed(5)},scale=-2:1080:flags=lanczos,setsar=1[${k ? 'b' : 'a'}${i}]`);
    }
    parts.push(
      `[a${i}][b${i}]hstack=inputs=2,pad=1920:1080:(ow-iw)/2:0:color=0x0b0d10,drawtext=${font}:text='${label}':x=w-tw-32:y=32:fontsize=36:fontcolor=0x9aa4b2` +
        (plan.footer
          ? `,drawtext=${font}:text='${plan.footer.replace(/:/g, '\\:').replace(/,/g, '\\,')}':x=(w-tw)/2:y=h-46:fontsize=26:fontcolor=0x9aa4b2:box=1:boxcolor=0x0b0d10@0.85:boxborderw=8`
          : '') +
        `[s${i}]`,
    );
  }
  const concat = slots.map((_, i) => `[s${i}]`).join('') + `concat=n=${slots.length}:v=1:a=0[v]`;
  execFileSync(ffmpeg as unknown as string, [
    '-y', '-loglevel', 'error', '-i', va, '-i', vb, '-filter_complex', [...parts, concat].join(';'),
    '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', out,
  ], { stdio: 'inherit' });
  return labels;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [dir, slots, out] = process.argv.slice(2);
  const plan = JSON.parse(readFileSync(join(dir!, 'marks.json'), 'utf8')) as CutPlan;
  console.log(cut(dir!, plan, slots!.split(',').map(Number), out!).join('\n'));
  console.log(`wrote ${out}`);
}
