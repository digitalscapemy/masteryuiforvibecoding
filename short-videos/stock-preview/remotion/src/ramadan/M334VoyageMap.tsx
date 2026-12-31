import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta kulit lama: kapal belayar mengikut laluan putus-putus yang dilukis dan memudar, kompas berputar, ikan raksasa timbul. */
type P = [number, number];
const coast = (sd: number, cx: number, cy: number, rx: number, ry: number) => { const r = mulberry32(sd), a = Array.from({length: 7}, () => r() * TAU); return Array.from({length: 220}, (_, i): P => { const q = (i / 220) * TAU, k = 1 + 0.17 * Math.sin(2 * q + a[0]) + 0.12 * Math.sin(3 * q + a[1]) + 0.07 * Math.sin(6 * q + a[2]) + 0.045 * Math.sin(11 * q + a[3]) + 0.025 * Math.sin(23 * q + a[4]) + 0.016 * Math.sin(41 * q + a[5]); return [cx + rx * k * Math.cos(q), cy + ry * k * Math.sin(q)]; }); };
const str = (p: P[]) => `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
const LAND = [coast(3, 760, 60, 330, 200), coast(8, 1860, 200, 300, 330), coast(5, 760, 1010, 300, 210), coast(12, 1330, 1080, 260, 120), coast(17, 1270, 520, 120, 90), coast(23, 1610, 820, 86, 60)];
const K: P[] = [[820, 330], [960, 440], [1050, 600], [1020, 730], [1110, 830], [1260, 800], [1390, 690], [1440, 540], [1420, 400], [1500, 330], [1580, 420]];
const spl = (u: number): P => { const n = K.length - 1, x = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(x), f = x - i, g = (k: number) => K[Math.min(n, Math.max(0, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)) as P; };
const SEG = Array.from({length: 74}, (_, i) => [spl((i + 0.18) / 74), spl((i + 0.72) / 74)]);
const INK = '#5a3420';
export const M334VoyageMap: React.FC = () => {
  const t = (useT() + 0.62) % 1, r = mulberry32(2), u = Math.min(1, t / 0.86), e = u * u * (3 - 2 * u), [sx, sy] = spl(e), [nx] = spl(Math.min(1, e + 0.02)), vis = Math.min(1, t * 22) * Math.min(1, (1 - t) * 14), dir = nx >= sx - 0.6 ? 1 : -1;
  return (
    <AbsoluteFill style={{background: '#3a2218'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pa" cx="0.52" cy="0.46" r="0.75"><stop offset="0" stopColor="#f6e3b8" /><stop offset="0.6" stopColor="#e6c78e" /><stop offset="1" stopColor="#b98750" /></radialGradient>
          <filter id="tx" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="5" seed="6" /><feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.24  0 0 0 0 0.1  0 1.5 0 0 -0.6" /></filter>
          <radialGradient id="vg" cx="0.5" cy="0.45" r="0.72"><stop offset="0.6" stopColor="#3a1c0c" stopOpacity="0" /><stop offset="1" stopColor="#3a1c0c" stopOpacity="0.6" /></radialGradient>
          <linearGradient id="ro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b4226" /><stop offset="0.4" stopColor="#f3dca8" /><stop offset="1" stopColor="#9c6a3c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pa)" /><rect width={W} height={H} filter="url(#tx)" opacity={0.55} />
        {/* garis rhumb */}
        {Array.from({length: 32}, (_, i) => <path key={i} transform={`translate(330 640) rotate(${i * 11.25})`} d="M0 0H1900" stroke={i % 4 ? '#8a5a34' : '#a5402c'} strokeWidth={i % 4 ? 1.4 : 2.2} opacity={0.34} />)}
        {Array.from({length: 16}, (_, i) => <path key={i} transform={`translate(1180 330) rotate(${i * 22.5 + 6})`} d="M0 0H1400" stroke="#8a5a34" strokeWidth={1.2} opacity={0.2} />)}
        {/* daratan dengan garis pantai bergema */}
        {LAND.map((p, i) => { const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length; return <g key={i}>{[34, 25, 17, 9].map((d, k) => <path key={d} d={str(p.map((q) => { const l = Math.hypot(q[0] - cx, q[1] - cy), z = d + 3 * wave(t, 2, -k * 0.14 + i * 0.2); return [q[0] + ((q[0] - cx) / l) * z, q[1] + ((q[1] - cy) / l) * z]; }))} fill="none" stroke="#3f7f86" strokeWidth={3} opacity={0.2 + k * 0.13} />)}<path d={str(p)} fill={['#dfb673', '#d3a765', '#cfae72', '#dfb673', '#cfae72', '#d9a868'][i]} stroke={INK} strokeWidth={4.5} /><path d={str(p.map((q) => [q[0] * 0.95 + cx * 0.05, q[1] * 0.95 + cy * 0.05]))} fill="none" stroke="#8a5a34" strokeWidth={7} opacity={0.22} /></g>; })}
        {/* gunung, palma, bandar */}
        {[[640, 120], [700, 90], [760, 130], [900, 110], [1800, 130], [1860, 90], [1890, 160], [640, 1000], [700, 960], [1360, 1050]].map(([x, y], i) => <g key={i}><path d={`M${x - 38} ${y + 30}L${x - 4} ${y - 30}L${x + 38} ${y + 30}Z`} fill="#c08a4c" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={`M${x - 4} ${y - 30}L${x + 38} ${y + 30}H${x + 8}ZM${x - 14} ${y - 6}L${x - 20} ${y + 24}`} fill={INK} stroke={INK} strokeWidth={2.4} opacity={0.6} /></g>)}
        {[[820, 160], [580, 190], [860, 960], [780, 910], [1700, 330], [1250, 1050], [1230, 500], [1610, 810]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={INK} fill="none" strokeLinecap="round"><path d="M0 24Q-4 0 4 -16" strokeWidth={5} />{[-160, -120, -70, -20, 20].map((a) => <path key={a} transform={`translate(4 -16) rotate(${a + wave(t, 1, i * 0.2) * 5})`} d="M0 0Q14 -9 28 4" strokeWidth={4.5} stroke="#4f6b3a" />)}</g>)}
        {[[800, 262, 1], [1690, 440, 1.15], [1310, 470, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.6} strokeLinejoin="round"><rect x={-40} y={-24} width={80} height={36} fill="#f3dca8" /><path d="M-24 -24C-28 -50 -8 -54 0 -70C8 -54 28 -50 24 -24Z" fill="#b5432f" /><path d="M-54 12V-46L-46 -60L-38 -46V12ZM38 12V-46L46 -60L54 -46V12Z" fill="#f3dca8" /><path d="M-9 12V-6Q0 -18 9 -6V12Z" fill={INK} /></g>)}
        {/* laluan */}
        {SEG.map(([a, b], i) => { const q = i / 74, on = q < e ? 1 : 0, o = on * (0.95 - 0.5 * Math.max(0, e - q)) * Math.min(1, (1 - t) * 12); return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#a5281e" strokeWidth={7} strokeLinecap="round" opacity={o} />; })}
        <g transform={`translate(${K[10][0]} ${K[10][1]}) scale(${1 + 0.12 * wave(t, 3)})`}><path d="M-17 -17L17 17M17 -17L-17 17" stroke="#a5281e" strokeWidth={10} strokeLinecap="round" /></g><circle cx={K[0][0]} cy={K[0][1]} r={12} fill="none" stroke="#a5281e" strokeWidth={6} />
        {/* ombak kecil */}
        {Array.from({length: 34}, (_, i) => { const x = 560 + r() * 1300, y = 300 + r() * 620; if (LAND.some((p) => { const cx = p.reduce((a, q) => a + q[0], 0) / 220, cy = p.reduce((a, q) => a + q[1], 0) / 220; return Math.hypot((x - cx) / 1.5, y - cy) < Math.max(...p.map((q) => Math.abs(q[1] - cy))) + 34; })) return null; return <path key={i} d={`M${x + wave(t, 1, i * 0.17) * 10} ${y}q11 -13 22 0q11 -13 22 0`} stroke="#3f7f86" strokeWidth={3.6} fill="none" strokeLinecap="round" opacity={0.6 + 0.3 * wave(t, 2, i * 0.23)} />; })}
        {/* ikan raksasa */}
        <g transform="translate(705 700)" stroke={INK} strokeWidth={4} fill="#5f9a94">{[0, 1, 2].map((i) => { const y = 26 * Math.max(-0.2, wave(t, 2, -i * 0.16)); return <path key={i} d={`M${i * 74 - 30} 20C${i * 74 - 30} ${-34 - y} ${i * 74 + 34} ${-34 - y} ${i * 74 + 34} 20L${i * 74 + 16} 20C${i * 74 + 16} ${-8 - y} ${i * 74 - 12} ${-8 - y} ${i * 74 - 12} 20Z`} />; })}<g transform={`translate(-62 ${-14 * wave(t, 2, 0.16)})`}><path d="M10 22C10 -20 -10 -44 -46 -40C-76 -36 -84 -14 -74 -6L-46 -8C-26 -6 -22 6 -20 22Z" /><circle cx={-44} cy={-26} r={5} fill="#f3dca8" /><path d="M-30 -40l8 -18l8 24" /></g><path d={`M214 20C216 ${-10} 224 -24 ${238 + wave(t, 2) * 5} -36L${262 + wave(t, 2) * 5} -52L${258 + wave(t, 2) * 5} -26L${272 + wave(t, 2) * 5} -14C246 -10 234 4 230 20Z`} /></g>
        {/* kapal */}
        <g transform={`translate(${sx} ${sy - 14}) rotate(${wave(t, 6) * 5}) scale(${dir * vis * 1.1} ${vis * 1.1})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-50 0H56Q46 28 18 28H-26Q-46 26 -50 0Z" fill="#8a4f2c" /><path d="M-2 0V-84" strokeWidth={6} /><path d="M-40 -8L44 -92Q30 -40 46 -6Q4 -16 -40 -8Z" fill="#fff4d8" /><path transform="translate(14 -34) scale(0.14)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#a5281e" stroke="none" /></g>
        {/* kompas besar kiri */}
        <g transform="translate(330 640)"><circle r={186} fill="#f3dca8" stroke={INK} strokeWidth={6} /><circle r={168} fill="none" stroke="#a5281e" strokeWidth={3} />{Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 -166V${i % 6 ? -156 : -146}`} stroke={INK} strokeWidth={i % 6 ? 2 : 4} />)}
          <g transform={`rotate(${wave(t, 1) * 20 + wave(t, 3) * 5})`}>{[22.5, 67.5, 45, 0].map((a, k) => [0, 1, 2, 3].map((q) => { const l = [70, 70, 104, 140][k], w = [13, 13, 20, 27][k]; return <g key={`${a}${q}`} transform={`rotate(${a + q * 90})`}><path d={`M0 ${-l}L${w} ${-w}L0 0Z`} fill={k === 3 ? '#a5281e' : INK} stroke={INK} strokeWidth={2} /><path d={`M0 ${-l}L${-w} ${-w}L0 0Z`} fill="#fff4d8" stroke={INK} strokeWidth={2} /></g>; }))}<path transform="translate(0 -152) scale(0.13)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#a5281e" /></g><circle r={14} fill="#d9a03c" stroke={INK} strokeWidth={4} /></g>
        {/* bingkai + gulungan */}
        <path d="M66 46H1854V1034H66Z" fill="none" stroke={INK} strokeWidth={5} /><path d="M82 62H1838V1018H82Z" fill="none" stroke={INK} strokeWidth={14} strokeDasharray="46 46" /><path d="M96 76H1824V1004H96Z" fill="none" stroke={INK} strokeWidth={3} />
        <rect width={W} height={H} fill="url(#vg)" /><path d="M-10 0H34Q50 540 30 1080H-10Z" fill="url(#ro)" /><path d="M1930 0H1886Q1870 540 1890 1080H1930Z" fill="url(#ro)" />
      </svg>
    </AbsoluteFill>
  );
};
