import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** mainan gear melukis corak kepingan salji | gear kecil bergolek dalam gelang, pen meninggalkan lengkung | kertas | atas | garis dawai lengkung | indigo, merah, krim | kanan */
export const X0278GearDrawingToy: React.FC = () => {
  const t = useT();
  const cx = 640, cy = 540, R0 = 390, r1 = 390 * (7 / 24), d = 88, kk = (R0 - r1), rat = (R0 - r1) / r1, turns = 7, dr = win(t, 0.02, 0.84, 9, 10), er = seg(t, 0.9, 0.99), pos = (u: number) => { const a = u * turns * TAU; return [cx + kk * Math.cos(a), cy + kk * Math.sin(a), a]; };
  const u = t < 0.02 ? 0 : t > 0.84 ? 1 : (t - 0.02) / 0.82, pen = (v: number) => { const a = v * turns * TAU, b = -rat * a; return [cx + kk * Math.cos(a) + d * Math.cos(b), cy + kk * Math.sin(a) + d * Math.sin(b)]; }, M = 1400, pts = N(Math.floor(M * u) + 1).map((i) => pen(i / M)), g = pos(u), rotg = (-rat * g[2] * 180) / Math.PI, pp = pen(u), cols = ['#d8383f', '#e8862f', '#2f8f7a', '#2f5fb0', '#8a3fa0'];
  const th = (r: number, n: number, o: number, s: number) => P(N(n * 4).map((i) => { const a = (i / (n * 4)) * TAU, q = r + [0, s, s, 0][i % 4] * o; return [q * Math.cos(a), q * Math.sin(a)]; }));
  return <Sv bg="#f7f0e2"><defs><R id="b" x={0.34} r={0.9} s="0 #fffdf7, .6 #f7efdf, 1 #dccdb0" /></defs><rect width={W} height={H} fill="url(#b)" />{N(28).map((i) => <path key={i} d={`M0 ${i * 40}H1920M${i * 72} 0V1080`} stroke="#cfe0ea" strokeWidth={2} opacity={0.55} />)}
    <path d={ell(cx, cy, 486) + th(R0, 96, -1, 11).replace(/([\d.-]+) ([\d.-]+)/g, (_, a, b) => `${(+a + cx).toFixed(1)} ${(+b + cy).toFixed(1)}`)} fillRule="evenodd" fill="#2a3a6a" opacity={0.2} transform="translate(8 14)" /><path d={ell(cx, cy, 486) + th(R0, 96, -1, 11).replace(/([\d.-]+) ([\d.-]+)/g, (_, a, b) => `${(+a + cx).toFixed(1)} ${(+b + cy).toFixed(1)}`)} fillRule="evenodd" fill="#7fc0e8" opacity={0.75} stroke="#2f6fa8" strokeWidth={4} />{N(12).map((i) => <circle key={i} cx={cx + 444 * Math.cos(i * 0.5236)} cy={cy + 444 * Math.sin(i * 0.5236)} r={13} fill="#f7f0e2" stroke="#2f6fa8" strokeWidth={4} />)}
    <g opacity={1 - er}>{N(5).map((j) => { const a = Math.round((j * M) / 5), q = pts.slice(a, Math.round(((j + 1) * M) / 5) + 1); return q.length > 1 ? <path key={j} d={P(q, false)} stroke={cols[j]} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null; })}</g>
    <g transform={`translate(${g[0]} ${g[1]}) ${rot(rotg)}`}><path d={th(r1 - 12, 28, 1, 11)} fill="#f58a9a" opacity={0.5} stroke="#b02f48" strokeWidth={4} strokeLinejoin="round" />{[36, 60, 74, 88].map((q, i) => <circle key={i} cx={i === 3 ? q : q * Math.cos(i * 1.9 + 1)} cy={i === 3 ? 0 : q * Math.sin(i * 1.9 + 1)} r={12} fill="#fff" stroke="#b02f48" strokeWidth={4} />)}<circle r={17} fill="#fff" stroke="#b02f48" strokeWidth={4} /></g>
    <g transform={`translate(${pp[0]} ${pp[1]}) rotate(36)`}><path d="M0 0L-13 -40H13Z" fill="#2b2b36" /><path d="M-15 -38H15V-280Q0 -300 -15 -280Z" fill={cols[t > 0.9 ? 0 : Math.min(4, Math.floor(u * 5))]} /><path d="M-15 -38H-5V-284Q-12 -284 -15 -280Z" fill="#fff" opacity={0.4} /><rect x={-15} y={-240} width={30} height={14} fill="#fff" /></g>
  </Sv>;
};
