/**
 * Cut two phones' recordings into one side-by-side video. Each section of the
 * script gets a slot. A section longer than its slot by more than 5% plays
 * faster and says so on screen ("2.4x speed"); every other section plays in
 * real time, never slower and never secretly faster. Nothing is cut out.
 * Re-cut a recording: npx tsx tests/e2e/cut.ts <recording dir> <slots, comma separated> <out.mp4>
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

export function cut(dir: string, marks: number[], skips: number[], slots: number[], out: string): string[] {
  const va = join(dir, 'a', readdirSync(join(dir, 'a')).find((f) => f.endsWith('.webm'))!);
  const vb = join(dir, 'b', readdirSync(join(dir, 'b')).find((f) => f.endsWith('.webm'))!);
  const parts: string[] = [];
  const labels: string[] = [];
  for (let i = 0; i < slots.length; i++) {
    const len = marks[i + 1]! - marks[i]!;
    const { f, label } = speed(len, slots[i]!);
    labels.push(`section ${i + 1}: ${len.toFixed(1)} s recorded, ${slots[i]} s slot, ${label}, plays ${(len / f).toFixed(1)} s`);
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
    '-y', '-loglevel', 'error', '-i', va, '-i', vb, '-filter_complex', [...parts, concat].join(';'),
    '-map', '[v]', '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', out,
  ], { stdio: 'inherit' });
  return labels;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [dir, slots, out] = process.argv.slice(2);
  const { marks, skips } = JSON.parse(readFileSync(join(dir!, 'marks.json'), 'utf8')) as { marks: number[]; skips: number[] };
  console.log(cut(dir!, marks, skips, slots!.split(',').map(Number), out!).join('\n'));
  console.log(`wrote ${out}`);
}
