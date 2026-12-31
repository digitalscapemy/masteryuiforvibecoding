import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik malam gurun: kawanan tidur di dalam bulatan dinding batu, bara api di tengah, jejak bintang berpusing. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const X = 800, Y = 680, K = 0.52; // bulatan -> elips
const pt = (a: number, r: number, z = 0): Pt => [X + Math.cos(a) * r, Y + Math.sin(a) * r * K - z];
const STONE = (() => { const r = mulberry32(6), o: {a: number; q: number; z: number; w: number; c: number}[] = []; for (let l = 0; l < 4; l++) for (let i = 0; i < 46; i++) { const a = ((i + (l % 2) / 2 + (r() - 0.5) * 0.3) / 46) * TAU; if (a > 0.98 && a < 1.42) continue; o.push({a, q: 470 + (r() - 0.5) * 16, z: l * 27, w: 34 + r() * 10, c: r()}); } return o.sort((a, b) => Math.sin(a.a) * a.q - Math.sin(b.a) * b.q || a.z - b.z); })();
const SHEEP = (() => { const o: {x: number; y: number; s: number; f: number; c: number; p: number}[] = []; [[-300, -90], [-190, -200], [-40, -240], [120, -216], [270, -130], [330, 10], [-340, 60], [-230, 170], [-90, 226], [240, 150], [-170, -60], [150, -70], [-120, 70]].forEach(([x, y], i) => o.push({x: X + x, y: Y + y * K * 1.5, s: i > 9 ? 0.56 : 0.86 + (i % 3) * 0.08, f: i % 2 ? 1 : -1, c: i % 5 === 3 ? 1 : 0, p: i * 0.23})); return o.sort((a, b) => a.y - b.y); })();
const STARS = (() => { const r = mulberry32(77); return Array.from({length: 190}, () => ({r: 60 + Math.sqrt(r()) * 1250, a: r() * TAU, s: 0.8 + r() * 2.2, p: r(), k: 0.05 + r() * 0.1})); })();
export const K038StoneFold: React.FC = () => {
  const t = useT(), fl = 0.86 + 0.07 * wave(t, 9) + 0.05 * wave(t, 17, 0.3);
  const lie = (s: (typeof SHEEP)[0], i: number) => {
    const br = 1 + 0.035 * wave(t, 2, s.p), d = Math.hypot(s.x - X, (s.y - Y) / K), warm = Math.max(0.1, 1 - d / 460) * fl, toF = s.x < X ? 1 : -1, base = s.c ? [92, 66, 62] : [196, 190, 208], w = [255, 176, 92];
    const mix = (k: number, dim = 1) => `rgb(${base.map((b, j) => Math.round((b * (1 - k) + w[j] * k) * dim)).join(',')})`;
    return <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * s.f} ${s.s})`}>
      <ellipse cx={0} cy={6} rx={112} ry={36} fill="#0b0b26" opacity={0.5} />
      <g transform={`scale(1 ${br})`}><path d="M-96 0A26 26 0 0 1 -98 -40A28 28 0 0 1 -62 -72A30 30 0 0 1 -12 -84A30 30 0 0 1 40 -76A27 27 0 0 1 78 -44A25 25 0 0 1 84 0C40 14 -50 14 -96 0Z" fill={mix(0.08, 0.72)} />
        <path d="M-84 -14A24 24 0 0 1 -80 -44A26 26 0 0 1 -50 -68A28 28 0 0 1 -6 -78A28 28 0 0 1 40 -70A24 24 0 0 1 72 -42A20 20 0 0 1 70 -20C30 -4 -40 -2 -84 -14Z" fill={mix(0.12 + warm * 0.55)} />
        {[[-50, -44], [-10, -56], [34, -48], [-28, -24], [14, -26]].map(([x, y], j) => <path key={j} d={`M${x} ${y}a11 11 0 1 1 13 9`} stroke={mix(0.1, 0.62)} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>
      <g transform={`translate(80 ${-24 + wave(t, 2, s.p) * 2}) rotate(16)`}><path d="M-14 -16C4 -30 28 -20 44 -4C54 8 48 20 34 20C12 22 -14 14 -14 -16Z" fill={s.c ? '#2a1c26' : '#4a3440'} /><path d="M-10 -14C-26 -10 -34 4 -30 16C-16 14 -4 4 -2 -8Z" fill={s.c ? '#3a2832' : '#5f4450'} /><path d="M12 -4q7 7 15 1" stroke="#e9d9d0" strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d={`M-14 -16C4 -30 28 -20 44 -4`} stroke="#ffb35c" strokeWidth={4} fill="none" opacity={(toF === s.f ? 0.9 : 0.25) * warm + 0.1} /></g>
    </g>;
  };
  const wall = (front: boolean) => STONE.filter((s) => (Math.sin(s.a) > 0) === front).map((s, i) => {
    const [x, y] = pt(s.a, s.q, s.z), tx = Math.abs(Math.sin(s.a)), w = s.w * (0.62 + 0.38 * tx) * 1.06, inner = !front, k = inner ? 0.42 * fl : 0.02, b = 0.72 + s.c * 0.4, col = [104, 92, 128].map((c, j) => Math.round((c * (1 - k) + [255, 158, 82][j] * k) * b));
    return <g key={i}><rect x={f1(x - w)} y={f1(y - 28)} width={f1(w * 2)} height={31} rx={11} fill={`rgb(${col.map((c) => Math.round(c * 0.6)).join(',')})`} /><rect x={f1(x - w + 3)} y={f1(y - 28)} width={f1(w * 2 - 8)} height={21} rx={9} fill={`rgb(${col.join(',')})`} />{s.z > 60 && <path d={`M${f1(x - w + 12)} ${f1(y - 24)}H${f1(x + w - 14)}`} stroke="#b9c4f0" strokeWidth={4} opacity={0.5} strokeLinecap="round" />}</g>;
  });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0d33" /><stop offset=".7" stopColor="#2b2d6b" /><stop offset="1" stopColor="#6a4f86" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a4f86" /><stop offset="1" stopColor="#221f4e" /></linearGradient>
          <radialGradient id="fg"><stop offset="0" stopColor="#ffcf7a" stopOpacity=".95" /><stop offset=".3" stopColor="#ff9a4a" stopOpacity=".6" /><stop offset="1" stopColor="#ff7a3c" stopOpacity="0" /></radialGradient><radialGradient id="mw"><stop offset="0" stopColor="#a9a4f0" stopOpacity=".34" /><stop offset="1" stopColor="#a9a4f0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={520} fill="url(#sk)" />
        <g transform="rotate(-24 1400 160)"><ellipse cx={1300} cy={170} rx={980} ry={110} fill="url(#mw)" /><ellipse cx={1450} cy={160} rx={620} ry={56} fill="url(#mw)" /></g>
        <g>{STARS.map((s, i) => { const x = 1380 + Math.cos(s.a + 0.09 * wave(t, 1, s.p)) * s.r, y = 60 + Math.sin(s.a + 0.09 * wave(t, 1, s.p)) * s.r; if (y > 440 || y < 0) return null; return <circle key={i} cx={f1(x)} cy={f1(y)} r={s.s} fill="#fff" opacity={0.45 + 0.5 * Math.abs(wave(t, 2, s.p))} />; })}</g>
        {[0.2, 0.7].map((c, i) => { const u = ((t - c + 1) % 1) / 0.09; return u < 1 ? <path key={i} d={`M${1700 - i * 500 - u * 380} ${60 + i * 50 + u * 170}l${80 * Math.sin(Math.PI * u)} ${-36 * Math.sin(Math.PI * u)}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} /> : null; })}
        <path d="M0 400C260 330 520 350 760 390C1040 320 1320 330 1560 380C1700 350 1820 352 1920 366V640H0Z" fill="#3d3a78" /><path d="M0 470C340 400 700 420 1000 440S1640 390 1920 450V1080H0Z" fill="url(#sd)" />
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M${-100 + (i % 4) * 520} ${520 + i * 33}q160 -26 330 0t300 4`} stroke="#8f83c4" strokeWidth={4} fill="none" opacity={0.22} strokeLinecap="round" />)}
        <ellipse cx={X + 26} cy={Y + 34} rx={540} ry={290} fill="#0b0b26" opacity={0.42} />
        <ellipse cx={X} cy={Y} rx={470} ry={470 * K} fill="#7a5f86" /><ellipse cx={X} cy={Y} rx={470} ry={470 * K} fill="url(#fg)" opacity={0.85 * fl} />
        {wall(false)}
        {Array.from({length: 40}, (_, i) => { const [x, y] = pt(i * 2.4, 90 + ((i * 59) % 340)); return <path key={i} d={`M${f1(x)} ${f1(y)}l${18 + (i % 3) * 8} ${(i % 5) - 2}`} stroke="#f2c884" strokeWidth={4} opacity={0.4} strokeLinecap="round" />; })}
        {/* api bara */}
        {(() => { const items: [number, React.ReactNode][] = SHEEP.map((s, i) => [s.y, lie(s, i)]); items.push([Y + 24, <g key="f" transform={`translate(${X} ${Y + 14})`}><circle r={190 * fl} cy={-20} fill="url(#fg)" />{Array.from({length: 11}, (_, i) => <ellipse key={i} cx={Math.cos((i / 11) * TAU) * 58} cy={Math.sin((i / 11) * TAU) * 30} rx={17} ry={13} fill={Math.sin((i / 11) * TAU) > 0 ? '#5a4a66' : '#a86f5a'} />)}<path d="M-38 6L34 -12M-34 -12L38 8" stroke="#3a1e18" strokeWidth={12} strokeLinecap="round" />{[[0, 1, '#ff7a2c'], [0.3, 0.74, '#ffb03c'], [0.6, 0.45, '#ffeaa0']].map(([p, k, c], i) => <path key={i} transform={`scale(${(k as number) * (1 + 0.05 * wave(t, 8, p as number))} ${(k as number) * (1 + 0.14 * wave(t, 7, p as number))})`} d={`M0 -92C${14 + wave(t, 5, p as number) * 12} -58 36 -44 26 -14C20 6 -20 6 -27 -14C-34 -38 -12 -48 0 -92Z`} fill={c as string} />)}</g>]); return items.sort((a, b) => a[0] - b[0]).map((x) => x[1]); })()}
        {Array.from({length: 26}, (_, i) => { const u = (t * (3 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={X + Math.sin(u * 8 + i) * (12 + u * 50)} cy={Y - 50 - u * 300} r={3.4 * (1 - u) + 0.8} fill="#ffc36b" opacity={Math.sin(Math.PI * u) * 0.95} />; })}
        {wall(true)}
        {[[1560, 860, 1], [1720, 950, 1.3], [180, 960, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -36, -14, 10, 34, 58].map((a, k) => <path key={k} transform={`rotate(${a + wave(t, 2, i * 0.3 + k * 0.05) * 4})`} d="M-4 0Q-3 -50 0 -84Q5 -50 5 0Z" fill={k % 2 ? '#3a3a72' : '#50508c'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
