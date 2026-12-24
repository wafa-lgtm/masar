// The whole course as one route on the sign: seven coloured stretches, one dot for each lesson.
import { isDone, modules, nextLesson } from '../course';
import { lang, pick } from '../i18n';
import { href } from '../router';

const W = 460, LEFT = 40, RIGHT = 420, TOP = 40, GAP = 74, ROWS = 5, R = GAP / 2;
type Point = [number, number];

// A path that runs right, turns, runs left, and so on, sampled every unit of length.
const path: Point[] = [];
for (let row = 0; row < ROWS; row++) {
  const y = TOP + row * GAP, forward = row % 2 === 0;
  for (let x = LEFT; x <= RIGHT; x++) path.push([forward ? x : LEFT + RIGHT - x, y]);
  if (row < ROWS - 1) for (let a = 1; a < Math.PI * R; a++) {
    const angle = -Math.PI / 2 + a / R;
    path.push([forward ? RIGHT + Math.cos(angle) * R * .75 : LEFT - Math.cos(angle) * R * .75, y + R + Math.sin(angle) * R]);
  }
}
const mirror = (x: number) => (lang.value === 'ar' ? W - x : x);
const d = (from: number, to: number) => 'M' + path.slice(Math.round(from), Math.round(to) + 1).filter((_, i, all) => i % 4 === 0 || i === all.length - 1).map(([x, y]) => `${mirror(x).toFixed(1)} ${y.toFixed(1)}`).join('L');

export function RouteMap() {
  const total = modules.reduce((n, m) => n + m.lessons.length, 0);
  const unit = (path.length - 1) / total;
  const next = nextLesson()?.id;
  let at = 0;
  return <svg class="route" viewBox={`-6 0 ${W + 12} ${TOP * 2 + GAP * (ROWS - 1)}`} aria-hidden="true">
    <path d={d(0, path.length - 1)} class="route-case" />
    {modules.map((m, i) => {
      const from = at;
      at += m.lessons.length;
      const [sx, y] = path[Math.round(from * unit)], x = mirror(sx);
      return <g key={m.id} style={{ '--line': `var(--line-${m.color})` }}>
        <path d={d(from * unit, at * unit)} class="route-line" />
        {m.lessons.map((l, n) => {
          const [cx, cy] = path[Math.round((from + n + .75) * unit)];
          return <a href={href('learn', l.id)} tabIndex={-1}><circle cx={mirror(cx)} cy={cy} r={l.id === next ? 8 : 5} class={l.id === next ? 'here' : isDone(l.id) ? 'done' : ''}><title>{pick(l.title)}</title></circle></a>;
        })}
        <rect x={x - 14} y={y - 14} width="28" height="28" rx="5" class="route-sign" /><text x={x} y={y + 6}>{i + 1}</text>
      </g>;
    })}
  </svg>;
}
