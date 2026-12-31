import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Low-poly: sayur dan buah bersegi jatuh berpusing ke dalam troli beli-belah, bergilir tanpa henti. */
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const sh = (c: string, k: number) => { const m = Math.min(0.75, Math.abs(k - 0.5) * 1.25), T = k > 0.5 ? [255, 250, 230] : [40, 24, 84]; return `rgb(${hx(c).map((v, i) => Math.round(v + (T[i] - v) * m)).join(',')})`; };
type V = [number, number, number];
/** Objek putaran n sisi: profil [jejari, y][]; diputar 3D (a paksi menegak, b condong) dan dilorek ikut normal. */
const Lathe: React.FC<{pf: [number, number][]; n: number; c: (i: number) => string; a: number; b: number; x?: V}> = ({pf, n, c, a, b, x}) => {
  const rot = ([p, q, r]: V): V => { const x1 = p * Math.cos(a) + r * Math.sin(a), z1 = -p * Math.sin(a) + r * Math.cos(a); return [x1 * Math.cos(b) - q * Math.sin(b), x1 * Math.sin(b) + q * Math.cos(b), z1]; }, o: V = x ?? [0, 0, 0];
  const g = pf.map(([r, y]) => Array.from({length: n}, (_, i) => rot([o[0] + Math.cos((i / n) * TAU) * r, o[1] + y, o[2] + Math.sin((i / n) * TAU) * r]))), f: {d: string; z: number; k: string}[] = [];
  for (let j = 0; j < pf.length - 1; j++) for (let i = 0; i < n; i++) { const m = (i + 1) % n; for (const T of [[g[j][i], g[j][m], g[j + 1][m]], [g[j][i], g[j + 1][m], g[j + 1][i]]]) { const [p, q, r] = T, u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0], l = Math.hypot(nx, ny, nz); if (l < 1e-3) continue; const s = nz < 0 ? -1 : 1, front = nz !== 0; if (!front) continue; f.push({d: `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${r[0].toFixed(1)} ${r[1].toFixed(1)}Z`, z: p[2] + q[2] + r[2], k: sh(c(j), 0.47 + 0.3 * ((s * (-nx * 0.5 - ny * 0.7 + nz * 0.5)) / l))}); } }
  return <g>{f.sort((p, q) => p.z - q.z).map((q, i) => <path key={i} d={q.d} fill={q.k} stroke={q.k} strokeWidth={0.8} strokeLinejoin="round" />)}</g>;
};
const one = (c: string) => () => c;
const Item: React.FC<{k: number; a: number; b: number}> = ({k, a, b}) => {
  if (k === 0) return <g><Lathe pf={[[0, 96], [16, 60], [30, 0], [36, -48], [22, -62], [0, -64]]} n={7} c={one('#ff8a3a')} a={a} b={b} /><Lathe pf={[[3, -60], [13, -84], [0, -122]]} n={5} c={one('#4fb35c')} a={a} b={b} /></g>;
  if (k === 1) return <g><Lathe pf={[[0, 44], [40, 36], [58, 4], [48, -34], [16, -44], [0, -36]]} n={8} c={one('#e8433a')} a={a} b={b} /><Lathe pf={[[24, -46], [0, -58]]} n={5} c={one('#4fb35c')} a={a} b={b} /></g>;
  if (k === 2) return <g><Lathe pf={[[0, 78], [15, 74], [17, 10]]} n={6} c={one('#b9dc8a')} a={a} b={b} />{([[0, -34, 0], [-34, -8, 0], [34, -8, 0], [0, -8, 32], [0, -8, -32]] as V[]).map((o, i) => <Lathe key={i} pf={[[0, 30], [28, 14], [30, -12], [0, -30]]} n={6} c={one(i % 2 ? '#3f9a52' : '#57b060')} a={a} b={b} x={o} />)}</g>;
  if (k === 3) return <g><Lathe pf={[[0, 84], [30, 70], [44, 26], [30, -26], [18, -52], [0, -56]]} n={8} c={one('#8a4fb8')} a={a} b={b} /><Lathe pf={[[24, -46], [13, -62], [6, -84], [0, -84]]} n={6} c={one('#4fb35c')} a={a} b={b} /></g>;
  return <g><Lathe pf={[[0, 74], [28, 58], [36, 10], [28, -40], [0, -72]]} n={9} c={(j) => (j % 2 ? '#ffd23f' : '#ffc02e')} a={a} b={b} /><Lathe pf={[[0, 86], [38, 58], [44, 14], [36, 4]]} n={5} c={one('#7cc65a')} a={a} b={b} /></g>;
};
const CX = 1180, N = 10;
export const F488GroceryCart: React.FC = () => {
  const t = useT(), q0 = t * N, hp = q0 % 1, hit = hp < 0.07 ? hp / 0.07 : Math.exp(-(hp - 0.07) / 0.12), dy = 9 * hit;
  const fall = Array.from({length: N}, (_, i) => { const u = (t + i / N) % 1; return {i, u: u / 0.3}; }).filter((f) => f.u < 1);
  const TL: [number, number] = [CX - 330, 470], TR: [number, number] = [CX + 330, 520], BR: [number, number] = [CX + 236, 790], BL: [number, number] = [CX - 236, 790];
  const L = (a: [number, number], b: [number, number], u: number) => `${a[0] + (b[0] - a[0]) * u} ${a[1] + (b[1] - a[1]) * u}`;
  const heap = [[-220, 596, 1], [-110, 590, 3], [0, 598, 2], [112, 604, 0], [214, 612, 4], [-168, 520, 4], [-54, 506, 0], [60, 514, 1], [168, 540, 3], [0, 440, 2]] as const;
  return (
    <AbsoluteFill style={{background: '#ffe08a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.6" stopColor="#ffd566" /><stop offset="1" stopColor="#ffb648" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#7a3f10" stopOpacity="0.5" /><stop offset="1" stopColor="#7a3f10" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 24}, (_, i) => { const x = (i % 6) * 390 - 100, y = Math.floor(i / 6) * 270 - 60, j = (i * 67) % 90; return <path key={i} d={`M${x} ${y + j}L${x + 360} ${y - 20 + j}L${x + 190} ${y + 260}Z`} fill={i % 2 ? '#fff' : '#ff9d3a'} opacity={0.07 + 0.03 * wave(t, 1, i * 0.13)} />; })}
        <path d="M0 900L700 872L1920 896V1080H0Z" fill="#f59a3c" /><path d="M0 900L700 872L860 1080H0Z" fill="#ffab4f" /><path d="M1500 888L1920 896V1080H1700Z" fill="#e88a2e" />
        <ellipse cx={CX + 20} cy={972} rx={430} ry={44} fill="url(#s)" />
        <g transform={`translate(0 ${dy})`}>
          {/* rangka belakang */}
          <path d={`M${TL[0] + 40} ${TL[1] - 26}L${TR[0] - 30} ${TR[1] - 26}`} stroke="#6b7c9c" strokeWidth={9} strokeLinecap="round" /><path d={`M${TL[0] + 40} ${TL[1] - 26}L${BL[0] + 40} ${BL[1] - 20}M${TR[0] - 30} ${TR[1] - 26}L${BR[0] - 20} ${BR[1] - 20}`} stroke="#8fa0bf" strokeWidth={6} />
          {/* timbunan di dalam */}
          {[...heap].reverse().map(([x, y, k], i) => <g key={i} transform={`translate(${CX + x} ${y + 60 - dy * 0.5 * (1 - (y - 440) / 200)}) scale(1.62)`}><Item k={k} a={i * 1.3 + 0.12 * wave(t, 2, i * 0.2)} b={i * 0.9 - 1.4 + 0.08 * wave(t, 2, i * 0.17)} /></g>)}
        </g>
        {fall.map((f) => <g key={f.i} transform={`translate(${CX + (((f.i * 137) % 300) - 150) * (1 - f.u * 0.35)} ${-170 + 660 * (0.35 * f.u + 0.65 * f.u * f.u)}) scale(${1.5 * (f.u > 0.9 ? 1 - (f.u - 0.9) * 4 : 1)})`} opacity={f.u > 0.93 ? (1 - f.u) / 0.07 : 1}><Item k={(f.i * 3) % 5} a={f.u * 5 + f.i} b={f.u * 4.4 + f.i * 0.7} /></g>)}
        <g transform={`translate(0 ${dy})`} strokeLinecap="round" strokeLinejoin="round">
          {/* dinding hadapan */}
          <path d={`M${TL}L${TR}L${BR}L${BL}Z`} fill="#fff" opacity={0.04} />{Array.from({length: 13}, (_, i) => { const u = (i + 0.5) / 13; return <path key={i} d={`M${L(TL, TR, u)}L${L(BL, BR, u)}`} stroke={i % 2 ? '#eef3fb' : '#c4d0e6'} strokeWidth={5.5} />; })}{[0.28, 0.54, 0.78].map((u) => <path key={u} d={`M${L(TL, BL, u)}L${L(TR, BR, u)}`} stroke="#dbe4f3" strokeWidth={7} />)}
          <path d={`M${TL}L${BL}L${BR}L${TR}`} stroke="#4a5c80" strokeWidth={20} fill="none" /><path d={`M${TL}L${TR}`} stroke="#4a5c80" strokeWidth={24} /><path d={`M${TL[0]} ${TL[1] - 5}L${TR[0]} ${TR[1] - 5}`} stroke="#a9b9d6" strokeWidth={7} />
          <path d={`M${TL}L${TL[0] - 92} ${TL[1] - 66}`} stroke="#4a5c80" strokeWidth={22} /><path d={`M${TL[0] - 128} ${TL[1] - 72}L${TL[0] - 66} ${TL[1] - 58}`} stroke="#e8433a" strokeWidth={40} /><path d={`M${TL[0] - 126} ${TL[1] - 82}L${TL[0] - 68} ${TL[1] - 69}`} stroke="#ff8f80" strokeWidth={10} />
          <path d={`M${BL[0] + 10} ${BL[1]}L${BL[0] - 36} 880H${BR[0] + 26}`} stroke="#4a5c80" strokeWidth={19} fill="none" /><path d={`M${BR[0] - 10} ${BR[1]}L${BR[0] + 6} 880`} stroke="#4a5c80" strokeWidth={15} />
          {[BL[0] + 8, BR[0] - 14].map((x, i) => <g key={i} transform={`translate(${x} ${926 - dy})`}><path d="M-20 -44L0 -6L20 -44Z" fill="#4a5c80" stroke="#4a5c80" strokeWidth={6} /><g transform={`rotate(${12 * wave(t, 2, i * 0.3)})`}>{Array.from({length: 10}, (_, k) => { const a = (k / 10) * TAU, b = ((k + 1) / 10) * TAU; return <path key={k} d={`M0 0L${Math.cos(a) * 40} ${Math.sin(a) * 40}L${Math.cos(b) * 40} ${Math.sin(b) * 40}Z`} fill={sh('#3b4766', 0.5 - 0.22 * Math.cos(a) - 0.22 * Math.sin(a))} />; })}</g><circle r={14} fill="#dbe4f3" /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
