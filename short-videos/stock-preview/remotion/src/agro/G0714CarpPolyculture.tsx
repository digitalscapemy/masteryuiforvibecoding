import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Papercut berlapis: tiga aras ikan berlainan bentuk bergerak berlawanan arah; rumput, teratai, siput dasar. */
const r = mulberry32(14), LY = [{y: 420, n: 7, d: 1, k: 1, s: 0.95}, {y: 600, n: 6, d: -1, k: 1, s: 1.15}, {y: 800, n: 5, d: 1, k: 1, s: 1.15}].map((l) => ({...l, f: R(l.n, (i) => ({p: (i + r() * 0.5) / l.n, o: (r() - 0.5) * 84, s: 0.85 + r() * 0.3}))}));
export const G0714CarpPolyculture: React.FC = () => {
  const t = useT();
  const Sh = ({d, c, o = 7, tr}: {d: string; c: string; o?: number; tr?: string}) => <g transform={tr}><path d={d} fill="#0b2a22" opacity={0.3} transform={`translate(${o * 0.5} ${o})`} /><path d={d} fill={c} /></g>;
  const Fish = (k: number, w: number) => k === 0 ? <g><Sh d={`M-96 0L-138 ${-34 + w}L-124 ${w * 0.5}L-138 ${34 + w}Z`} c="#a9bcc0" /><Sh d="M-104 0Q-30 -58 62 -34Q92 -20 104 2Q88 28 50 36Q-30 54 -104 0Z" c="#d6e2e2" /><path d="M-90 -4Q-20 -44 60 -26Q80 -18 92 -4Q0 -16 -90 -4Z" fill="#8fa6ac" /><path d="M-8 -46L-40 -74L-50 -38Z" fill="#8fa6ac" /><path d="M10 34L-16 62L-22 36Z" fill="#a9bcc0" /><circle cx={74} cy={4} r={9} fill="#fff" /><circle cx={76} cy={5} r={5} fill="#1c2a2a" /></g>
    : k === 1 ? <g><Sh d={`M-120 0L-166 ${-40 + w}L-150 ${w * 0.5}L-166 ${40 + w}Z`} c="#6f8a3c" /><Sh d="M-130 0Q-40 -46 70 -36Q116 -28 130 0Q116 24 70 32Q-40 44 -130 0Z" c="#9fb455" />{R(4, (j) => R(7, (i) => <path key={`${j}${i}`} d={`M${-70 + i * 21 + (j % 2) * 10} ${-22 + j * 13}a9 9 0 0 1 0 13`} stroke="#6f8a3c" strokeWidth={3.5} fill="none" />))}<path d="M6 -40L-30 -72L-44 -36Z" fill="#6f8a3c" /><path d="M30 32L0 62L-6 34Z" fill="#6f8a3c" /><circle cx={100} cy={-8} r={9} fill="#fff" /><circle cx={102} cy={-8} r={5} fill="#1c2a2a" /></g>
      : <g><Sh d={`M-104 0L-152 ${-42 + w}L-134 ${w * 0.5}L-152 ${42 + w}Z`} c="#b8742c" /><Sh d="M-114 4Q-50 -76 50 -46Q100 -24 120 14Q96 32 50 36Q-40 44 -114 4Z" c="#e8a53c" />{R(4, (j) => R(6, (i) => <path key={`${j}${i}`} d={`M${-60 + i * 22 + (j % 2) * 11} ${-34 + j * 15}a11 11 0 0 1 0 15`} stroke="#b8742c" strokeWidth={4} fill="none" />))}<path d="M30 -52Q-10 -88 -64 -64L-70 -38Z" fill="#c9852f" /><path d="M20 36L-10 64L-16 38Z" fill="#c9852f" /><path d="M118 16q10 8 6 20M110 20q4 10 -2 18" stroke="#b8742c" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={84} cy={-10} r={9} fill="#fff" /><circle cx={86} cy={-9} r={5} fill="#1c2a2a" /></g>;
  return (
    <Sv bg="#f4ebcf">
      <rect width={W} height={320} fill="#f6efd8" />{[[300, 110], [1540, 90]].map(([x, y], i) => <Sh key={i} tr={`translate(${x + 24 * wave(t, 1, i * 0.4)} ${y})`} d="M-120 34Q-130 0 -80 -4Q-60 -50 -6 -34Q40 -56 66 -12Q120 -12 116 34Z" c="#ffffff" />)}
      <Sh d={wl(-20, W + 20, 50, (x) => 230 - 30 * Math.sin(x / 240)) + 'V400H-20Z'} c="#c3d79a" o={-7} />
      {[['#8fcfa8', 300, 9, 480, 1], ['#5fb08c', 480, 10, 640, -1], ['#3f8f74', 680, 9, 480, 1], ['#2a6b5a', 880, 8, 960, -1]].map(([c, y, a, L, k], i) => <Sh key={i} o={-8} d={wl(-20, W + 20, 90, (x) => +y + +a * Math.sin(TAU * (x / +L - +k * t))) + 'V1100H-20Z'} c={c as string} />)}
      {/* cahaya */}
      {R(5, (i) => <path key={i} d={`M${200 + i * 360} 310L${100 + i * 370 + 24 * wave(t, 1, i * 0.2)} 900h90L${280 + i * 360} 310Z`} fill="#f6efd8" opacity={0.1} />)}
      {/* rumput air */}
      {R(26, (i) => { const x = 30 + i * 76, h = 120 + ((i * 53) % 190), s = 22 * wave(t, 1, i * 0.08); return <path key={i} d={`M${x - 11} 1010Q${x - 16 + s * 0.3} ${1010 - h * 0.6} ${x + s} ${1010 - h}Q${x + 14 + s * 0.3} ${1010 - h * 0.5} ${x + 11} 1010Z`} fill={['#6fae5c', '#4f8f4a', '#9fc76a'][i % 3]} />; })}
      {LY.map((l, j) => l.f.map((f, i) => { const u = fr(f.p + t * l.k), x = l.d > 0 ? -220 + 2360 * u : 2140 - 2360 * u, y = l.y + f.o + 14 * Math.sin(u * TAU * 2 + i), w = 15 * Math.sin(TAU * (t * 9 + f.p)); return <g key={`${j}${i}`} transform={`translate(${x} ${y}) scale(${l.s * f.s * l.d} ${l.s * f.s})`}>{Fish(j, w)}</g>; }))}
      {/* fitoplankton + daun rumput atas air */}
      {R(40, (i) => { const u = fr(t + i * 0.381); return <circle key={i} cx={(i * 193) % W + 16 * Math.sin(u * TAU)} cy={340 + ((i * 47) % 130)} r={5 + (i % 3) * 2} fill={i % 2 ? '#dff0a8' : '#a9d86a'} opacity={0.8} />; })}
      {[[240, 1], [560, 0.8], [1180, 0.9], [1500, 1.1], [1760, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x + 10 * wave(t, 1, i * 0.2)} ${300 + 8 * Math.sin(TAU * (x / 480 - t))}) scale(${s})`}><Sh d="M-90 0Q-70 -22 0 -24Q70 -22 90 0Q60 16 0 17Q-60 16 -90 0Z" c={i % 2 ? '#5fa04c' : '#7fb85a'} />{i % 2 === 0 && <g transform={`rotate(${3 * wave(t, 1, i * 0.3)})`}><path d="M0 -10V-60" stroke="#4f8f4a" strokeWidth={9} />{[-52, -26, 0, 26, 52].map((a, k) => <path key={k} d="M0 0Q-26 -34 0 -78Q26 -34 0 0Z" fill={k % 2 ? '#f6b8c9' : '#fbd6df'} stroke="#e08aa4" strokeWidth={3} transform={`translate(0 -54) rotate(${a})`} />)}</g>}</g>)}
      <Sh o={-8} d={wl(-20, W + 20, 60, (x) => 990 + 14 * Math.sin(x / 130)) + 'V1100H-20Z'} c="#8a5f34" />{R(24, (i) => <ellipse key={i} cx={(i * 173) % W} cy={1030 + ((i * 31) % 44)} rx={17} ry={9} fill={i % 2 ? '#6b4724' : '#b58a52'} />)}{[[420, 984], [1340, 980], [1660, 994]].map(([x, y], i) => <g key={i} transform={`translate(${x + 20 * wave(t, 1, i * 0.3)} ${y})`}><path d="M-44 6Q-30 -6 30 0L44 -12L40 8Z" fill="#d9b07a" /><circle cx={-4} cy={-16} r={24} fill="#a8683c" /><path d="M-4 -16m-14 0a14 14 0 1 1 14 14a9 9 0 1 1 -6 -16" stroke="#e8c48f" strokeWidth={5} fill="none" /></g>)}
    </Sv>
  );
};
