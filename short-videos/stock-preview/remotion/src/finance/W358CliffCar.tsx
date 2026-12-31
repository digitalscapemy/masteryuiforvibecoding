import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: kereta merah terhuyung-hayang di hujung tebing, batu gugur, jurang ungu berlapis di bawah. */
const r = mulberry32(358);
type Q = [number, number];
const lerp = (a: string, b: string, k: number) => { const f = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = f(a), B = f(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const mesh = (fn: (u: number, v: number) => Q, nx: number, ny: number, c0: string, c1: string, j: number, sh = 0.4) => { const g = Array.from({length: ny + 1}, (_, y) => Array.from({length: nx + 1}, (_, x): Q => { const e = x && y && x < nx && y < ny ? j : 0, q = fn(x / nx, y / ny); return [q[0] + (r() - 0.5) * e, q[1] + (r() - 0.5) * e]; })); const o: {d: string; c: string}[] = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const [a, b, c, d] = [g[y][x], g[y][x + 1], g[y + 1][x + 1], g[y + 1][x]]; (r() > 0.5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]).forEach((T) => o.push({d: 'M' + T.map((p) => p.map((n) => n.toFixed(0)).join(' ')).join('L') + 'Z', c: lerp(c0, c1, Math.min(1, (y / ny) * (1 - sh) + r() * sh))})); } return o; };
const M: React.FC<{m: {d: string; c: string}[]}> = ({m}) => <g strokeLinejoin="round">{m.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1.5} />)}</g>;
const SKY = mesh((u, v) => [-30 + u * 1980, -30 + v * 900], 11, 6, '#5b2f86', '#ff9d5c', 90, 0.25);
const rid = (y0: number, a: number, f: number) => (u: number, v: number): Q => { const x = -30 + u * 1980, y = y0 - a * Math.abs(Math.sin(u * f)) - a * 0.4 * Math.abs(Math.sin(u * f * 2.3 + 1)); return [x, y + v * (1100 - y)]; };
const R1 = mesh(rid(760, 220, 5), 20, 3, '#c4586e', '#8a3f78', 40), R2 = mesh(rid(900, 200, 7.4), 22, 3, '#8a3a72', '#4b2566', 40), R3 = mesh(rid(1030, 160, 9.1), 24, 2, '#542a68', '#2a1546', 30);
const CL = mesh((u, v) => { const edge = 1010 - v * 210 + 40 * Math.sin(v * 9) - (v > 0.12 ? 60 * v : 0); return [-30 + u * (edge + 30), 640 + v * 470]; }, 10, 6, '#e08a4a', '#6d3550', 60, 0.5), TOPC = mesh((u, v) => [-30 + u * (1052 - v * 8), 612 + v * 34 - (1 - v) * 4 * Math.sin(u * 14)], 14, 1, '#ffd08a', '#f0a55a', 0, 1);
const ROCK = Array.from({length: 13}, (_, i) => ({p: r(), k: 1 + (i % 2), x: 930 + r() * 90, s: 10 + r() * 26, a: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2))}));
export const W358CliffCar: React.FC = () => {
  const t = useT(), a = 5.5 + 7.5 * wave(t, 2) + 2 * wave(t, 3, 0.2), sw = wave(t, 2, 0.02);
  return (
    <AbsoluteFill style={{background: '#ff9d5c'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <M m={SKY} /><path d="M1430 330L1500 210L1640 190L1740 280L1750 410L1660 510L1520 510L1440 430Z" fill="#ffd98a" /><path d="M1500 210L1640 190L1600 340L1430 330Z" fill="#fff0b8" /><path d="M1600 340L1750 410L1660 510L1520 510Z" fill="#ffc46a" />
      {[0, 1, 2].map((i) => { const x = ((i * 0.37 + t) % 1) * (W + 700) - 350; return <g key={i} transform={`translate(${x} ${130 + i * 110})`}><path d="M0 0L70 -46L150 -30L220 -60L300 0Z" fill="#ffc0a0" /><path d="M0 0L150 -30L300 0L170 20Z" fill="#e88a86" /></g>; })}
      <M m={R1} /><M m={R2} /><M m={R3} /><M m={CL} /><M m={TOPC} />
      <path d="M-30 634H900" stroke="#fff0c4" strokeWidth={7} strokeDasharray="70 46" opacity={0.75} />{/* pagar patah */}{[60, 220, 380, 540].map((x) => <g key={x}><path d={`M${x - 9} 612V540L${x} 530L${x + 9} 540V612Z`} fill="#fff0d8" /><path d={`M${x - 9} 562H${x + 9}V580H${x - 9}Z`} fill="#d8433a" /></g>)}<path d="M40 552L556 552L556 566L40 566Z" fill="#c9b6c4" /><path d="M556 552L640 580L700 640L686 646L630 594L556 566Z" fill="#a08aa6" />
      {/* kereta berputar pada titik tebing (980,612) */}
      <g transform={`translate(985 612) rotate(${a}) translate(0 -8)`}>
        {[-190, 170].map((x, i) => <g key={x} transform={`translate(${x} -44)`}><g transform={`rotate(${i ? 40 * sw : 6 * sw})`}><path d={'M' + Array.from({length: 8}, (_, k) => `${(Math.cos((k / 8 + 1 / 16) * 6.2832) * 52).toFixed(1)} ${(Math.sin((k / 8 + 1 / 16) * 6.2832) * 52).toFixed(1)}`).join('L') + 'Z'} fill="#2a1a3a" /><path d={'M' + Array.from({length: 8}, (_, k) => `${(Math.cos((k / 8 + 1 / 16) * 6.2832) * 28).toFixed(1)} ${(Math.sin((k / 8 + 1 / 16) * 6.2832) * 28).toFixed(1)}`).join('L') + 'Z'} fill="#d9cbe0" /><path d="M-26 -11L0 0L-11 26ZM26 11L0 0L11 -26Z" fill="#8a7a9c" /></g></g>)}
        <path d="M-310 -60L-304 -126L-214 -146L-130 -226H60L150 -140L290 -116L306 -60L232 -48L216 -92L170 -106L126 -92L110 -48H-130L-146 -92L-190 -106L-236 -92L-250 -48Z" fill="#d8352f" /><path d="M-304 -126L-214 -146L-130 -226H60L150 -140L290 -116L100 -122Z" fill="#ff6a50" /><path d="M-310 -60L-304 -126L-236 -92L-250 -48Z" fill="#a3203a" /><path d="M150 -140L290 -116L306 -60L216 -92Z" fill="#ee4a3c" /><path d="M-130 -48L-146 -92L100 -122L126 -92L110 -48Z" fill="#b8263a" /><path d="M-184 -146L-116 -210H-46V-140Z" fill="#6fc3cf" /><path d="M-116 -210H-46L-184 -146Z" fill="#b6eef0" /><path d="M-30 -140V-210H50L114 -140Z" fill="#4a9fb4" /><path d="M-30 -210H50L-30 -140Z" fill="#94dbe2" />
        <path d="M284 -104L302 -92L300 -76L276 -82Z" fill="#ffeaa0" /><path d="M296 -100L620 -150V10Z" fill="#ffeaa0" opacity={0.22} /><path d="M-306 -110L-290 -112V-88L-308 -86Z" fill="#ffb0a0" /><path d="M-316 -62H-244V-46H-312ZM236 -60H314L308 -44H236Z" fill="#d9cbe0" />
        {/* bagasi di bumbung */}<path d="M-100 -230H20V-290L-90 -296Z" fill="#a8683a" /><path d="M-90 -296L20 -290L-100 -230Z" fill="#d08e52" /><path d="M-60 -294L-52 -230H-36L-44 -293Z" fill="#6d3f2a" /></g>
      <path d="M900 612L960 606L1012 616L1040 640L990 668L920 650Z" fill="#c97440" /><path d="M900 612L960 606L990 668L920 650Z" fill="#eaa05c" />
      {ROCK.map((q, i) => { const u = (t * q.k + q.p) % 1; return <g key={i} transform={`translate(${q.x + u * 50} ${660 + u * u * 520}) rotate(${u * 360 * q.a}) scale(${Math.min(1, u * 8)})`} opacity={Math.min(1, (1 - u) * 4)}><path d={`M${-q.s} 0L${-q.s * 0.4} ${-q.s * 0.9}L${q.s * 0.7} ${-q.s * 0.7}L${q.s} ${q.s * 0.2}L${q.s * 0.2} ${q.s}L${-q.s * 0.7} ${q.s * 0.7}Z`} fill="#8a4a58" /><path d={`M${-q.s} 0L${-q.s * 0.4} ${-q.s * 0.9}L${q.s * 0.7} ${-q.s * 0.7}L0 0Z`} fill="#e09a66" /></g>; })}
      {Array.from({length: 8}, (_, i) => { const u = (t * 2 + i / 8) % 1; return <path key={i} d={`M${930 + i * 14 + u * 40} ${680 + u * 170}l${22 * (0.4 + u)} ${-13 * (0.4 + u)} ${22 * (0.4 + u)} ${13 * (0.4 + u)} ${-22 * (0.4 + u)} ${16 * (0.4 + u)}Z`} fill="#f0b48a" opacity={Math.sin(u * Math.PI) * 0.4} />; })}
    </svg></AbsoluteFill>
  );
};
