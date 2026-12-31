import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hadiah raya turun berpayung terjun di atas gunung low-poly waktu fajar. */
type T3 = {d: string; c: string};
const mix = (a: number[], b: number[], q: number) => { const k = Math.min(1, Math.max(0, q)); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(' ')})`; };
const mesh = (seed: number, y0: number, amp: number, nx: number, ny: number, dark: number[], lit: number[], peak: (x: number) => number): T3[] => {
  const r = mulberry32(seed), G: [number, number, number][][] = [];
  for (let j = 0; j <= ny; j++) { const row: [number, number, number][] = []; for (let i = 0; i <= nx; i++) { const x = (i / nx) * (W + 240) - 120 + (i > 0 && i < nx ? (r() - 0.5) * (W / nx) * 0.7 : 0), q = j / ny, top = y0 - amp * peak((x + 120) / (W + 240)), z = r(); row.push([x, top + (H + 60 - top) * q + (j ? (z - 0.5) * 50 : (z - 0.5) * 60), z]); } G.push(row); }
  const o: T3[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i + 1], d = G[j + 1][i]; const t2 = (i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]; for (const f of t2) { const ang = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]), s = 0.5 - ang * 0.75 + (f[2][2] - 0.5) * 0.55 - (j / ny) * 0.4; o.push({d: 'M' + f.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z', c: mix(dark, lit, s)}); } }
  return o;
};
const bump = (x: number, c: number, w: number, h: number) => h * Math.max(0, 1 - Math.abs(x - c) / w);
const M1 = mesh(4, 760, 330, 22, 4, [106, 78, 150], [255, 178, 158], (x) => Math.max(bump(x, 0.16, 0.2, 0.8), bump(x, 0.42, 0.16, 0.5), bump(x, 0.78, 0.26, 1)));
const M2 = mesh(9, 880, 260, 20, 4, [58, 44, 112], [206, 104, 142], (x) => Math.max(bump(x, 0.04, 0.22, 1), bump(x, 0.34, 0.15, 0.5), bump(x, 0.62, 0.14, 0.38), bump(x, 0.96, 0.2, 0.9)));
const M3 = mesh(15, 990, 110, 18, 2, [30, 24, 76], [112, 62, 122], (x) => 0.4 + 0.6 * Math.abs(Math.sin(x * 9)));
const SKY = (() => { const r = mulberry32(2), nx = 14, ny = 7, G = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [(i / nx) * (W + 200) - 100 + (r() - 0.5) * 90, (j / ny) * 860 - 40 + (r() - 0.5) * 80, r()])), o: T3[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i + 1], d = G[j + 1][i]; for (const f of [[a, b, c], [a, c, d]]) { const y = (f[0][1] + f[1][1] + f[2][1]) / 3 / 820 + (f[1][2] - 0.5) * 0.09, q = y < 0.5 ? mix([70, 62, 150], [196, 124, 184], y * 2) : mix([196, 124, 184], [255, 206, 160], (y - 0.5) * 2); o.push({d: 'M' + f.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z', c: q}); } } return o; })();
const PAL = [[[226, 66, 84], [255, 236, 214]], [[36, 132, 140], [255, 214, 120]], [[246, 168, 60], [255, 244, 224]], [[122, 82, 186], [255, 190, 200]]];
const GF = [{x: 520, p: 0.32, s: 1.25, c: 0, q: 0}, {x: 1420, p: 0.52, s: 1.45, c: 1, q: 0.3}, {x: 960, p: 0.02, s: 0.86, c: 2, q: 0.6}, {x: 240, p: 0.78, s: 0.7, c: 3, q: 0.2}, {x: 1740, p: 0.12, s: 0.74, c: 0, q: 0.8}, {x: 1130, p: 0.72, s: 0.52, c: 3, q: 0.5}, {x: 740, p: 0.58, s: 0.44, c: 1, q: 0.1}];
const Gift: React.FC<{c: number; t: number; q: number}> = ({c, t, q}) => {
  const [a, b] = PAL[c], n = 6, sp = 0.35 * wave(t, 1, q), top: [number, number] = [0, -300];
  const rim = Array.from({length: n + 1}, (_, i): [number, number] => { const u = -1 + (2 * i) / n; return [u * 150, -176 - 26 * Math.sqrt(1 - u * u) * -1 - (i % 2) * 12]; });
  const br = [[-34, -4], [34, -4], [46, -22], [-22, -22]];
  return (
    <g>
      <g stroke="#fff3e2" strokeWidth={2.4} opacity={0.8}>{rim.map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}L${i < n / 2 ? -14 : 18} -18`} />)}</g>
      {rim.slice(0, n).map((p, i) => { const r = rim[i + 1], m: [number, number] = [(p[0] + r[0]) / 2 * 1.02, -252 + Math.abs(i - 2.5) * 11], sh = (i / (n - 1)) * 0.75 + sp * 0.3, col = i % 2 ? b : a; return <g key={i}><path d={`M${top[0]} ${top[1]}L${p[0] * 0.86} -238L${m[0]} ${m[1]}Z`} fill={mix(col, [40, 20, 80], sh * 0.5 - 0.12)} /><path d={`M${top[0]} ${top[1]}L${m[0]} ${m[1]}L${r[0] * 0.86} -238Z`} fill={mix(col, [40, 20, 80], sh * 0.5)} /><path d={`M${p[0] * 0.86} -238L${m[0]} ${m[1]}L${p[0]} ${p[1]}Z`} fill={mix(col, [40, 20, 80], sh * 0.5 + 0.06)} /><path d={`M${m[0]} ${m[1]}L${r[0] * 0.86} -238L${r[0]} ${r[1]}Z`} fill={mix(col, [40, 20, 80], sh * 0.5 + 0.12)} /><path d={`M${m[0]} ${m[1]}L${p[0]} ${p[1]}L${r[0]} ${r[1]}Z`} fill={mix(col, [40, 20, 80], sh * 0.5 + 0.18)} /></g>; })}
      <path d={`M${br.map((p) => p.join(' ')).join('L')}Z`} fill={mix(b, [255, 255, 255], 0.4)} />
      <path d="M-46 -6L22 -6V66L-46 60Z" fill={mix(b, [40, 20, 80], 0.04)} /><path d="M22 -6L50 -28V40L22 66Z" fill={mix(b, [40, 20, 80], 0.36)} /><path d="M-46 -6L-14 -28H50L22 -6Z" fill={mix(b, [255, 255, 255], 0.35)} />
      <path d="M-20 -6H-4V64L-20 62Z" fill={mix(a, [40, 20, 80], 0)} /><path d="M32 -14L40 -20V49L32 57Z" fill={mix(a, [40, 20, 80], 0.35)} /><path d="M-20 -6L12 -28H26L-4 -6Z" fill={mix(a, [255, 255, 255], 0.2)} />
      <path d="M2 -18L-26 -46L-34 -24ZM2 -18L32 -48L38 -26Z" fill={mix(a, [255, 255, 255], 0.12)} /><path d="M2 -18L-26 -46L-8 -40ZM2 -18L32 -48L14 -40Z" fill={mix(a, [40, 20, 80], 0.25)} />
    </g>
  );
};

export const M492ParachuteGifts: React.FC = () => {
  const t = useT();
  const mos = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0V-46H0V0Z" fill="#6a3f86" /><path d="M0 0V-46H60V0Z" fill="#432a68" /><path d="M-50 -46L-36 -86L0 -112V-46Z" fill="#ffb08a" /><path d="M50 -46L36 -86L0 -112V-46Z" fill="#a85a8c" /><path d="M-84 0V-104L-76 -128L-68 -104V0ZM68 0V-104L76 -128L84 -104V0Z" fill="#53357a" /><path d="M-84 0V-104L-76 -128V0ZM68 0V-104L76 -128V0Z" fill="#8a5296" /><path d="M-12 0V-24L0 -36L12 -24V0Z" fill="#ffdf9a" />{[-40, 40].map((q) => <path key={q} d={`M${q - 6} -10V-26L${q} -33L${q + 6} -26V-10Z`} fill="#ffdf9a" opacity={0.8 + 0.2 * wave(t, 3, q / 90)} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#4a3f9a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <g strokeWidth={1.2} strokeLinejoin="round">{SKY.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} />)}</g>
        <g transform="translate(980 250) scale(1.05)"><path d="M20 -110L-50 -96L-104 -40L-112 30L-74 92L-10 114L56 98L100 56L44 62L-10 44L-44 0L-38 -56Z" fill="#fff0cf" /><path d="M-104 -40L-112 30L-74 92L-44 0L-50 -96Z" fill="#ffe0b0" /><path d="M-10 114L56 98L100 56L44 62Z" fill="#ffd29a" /></g>
        <g strokeWidth={1.2} strokeLinejoin="round">{M1.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} />)}</g>
        {GF.slice(2).sort((a, b) => a.s - b.s).map((g, i) => { const u = (t + g.p) % 1, y = -120 * g.s + u * (H + 420 * g.s), x = g.x + 46 * wave(t, 2, g.q); return <g key={i} transform={`translate(${x} ${y}) rotate(${9 * wave(t, 2, g.q + 0.2)} 0 -300) scale(${g.s})`}><Gift c={g.c} t={t} q={g.q} /></g>; })}
        {/* kabus bersegi */}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${40 * wave(t, 1, i * 0.3)} ${i * 60})`} d={`M${-100 + i * 420} 800L${160 + i * 420} 762L${520 + i * 420} 790L${760 + i * 420} 812L${380 + i * 420} 836Z`} fill="#ffe3cf" opacity={0.3} />)}
        <g strokeWidth={1.2} strokeLinejoin="round">{M2.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} />)}</g>
        {mos(1010, 868, 1.3)}
        {GF.slice(0, 2).map((g, i) => { const u = (t + g.p) % 1, y = -120 * g.s + u * (H + 420 * g.s), x = g.x + 58 * wave(t, 2, g.q); return <g key={i} transform={`translate(${x} ${y}) rotate(${10 * wave(t, 2, g.q + 0.2)} 0 -300) scale(${g.s})`}><Gift c={g.c} t={t} q={g.q} /></g>; })}
        <g strokeWidth={1.2} strokeLinejoin="round">{M3.map((f, i) => <path key={i} d={f.d} fill={f.c} stroke={f.c} />)}</g>
        {Array.from({length: 13}, (_, i) => { const x = (i * 157) % 1960, s = 0.7 + ((i * 7) % 5) * 0.16; return <g key={i} transform={`translate(${x} ${1030 + (i % 3) * 22}) scale(${s})`}><path d="M0 -150L-40 0H0Z" fill="#3c2f7a" /><path d="M0 -150L40 0H0Z" fill="#1c1650" /><path d="M0 -96L-52 20H0Z" fill="#4a3a8c" /><path d="M0 -96L52 20H0Z" fill="#1c1650" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
