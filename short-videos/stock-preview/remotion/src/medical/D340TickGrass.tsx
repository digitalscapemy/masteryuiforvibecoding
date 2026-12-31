import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botani makro: sengkenit di hujung bilah rumput, kaki depan mencari-cari; bilah melentur ditiup angin. */
const r = mulberry32(340);
const BL = Array.from({length: 40}, (_, i) => ({x: r() * W, h: 260 + r() * 520, w: 12 + r() * 20, b: (r() - 0.5) * 320, z: i / 40, p: r(), c: Math.floor(r() * 4)})).sort((a, b) => a.z - b.z);
const COL = ['#3d6b3a', '#578a45', '#7ba657', '#2f5534'];
const DEW = Array.from({length: 13}, (_, i) => ({u: 0.25 + i * 0.055, s: 6 + r() * 10}));
const BK = Array.from({length: 20}, () => [r() * W, r() * 700, 50 + r() * 120, r(), Math.floor(r() * 3)]);
const Blade: React.FC<{x: number; h: number; w: number; b: number; c: string; l: string}> = ({x, h, w, b, c, l}) => <g><path d={`M${x - w} 1100C${x - w} ${1100 - h * 0.5} ${x + b * 0.3 - w * 0.7} ${1100 - h * 0.86} ${x + b} ${1100 - h}C${x + b * 0.3 + w * 0.9} ${1100 - h * 0.8} ${x + w} ${1100 - h * 0.5} ${x + w} 1100Z`} fill={c} /><path d={`M${x} 1100C${x} ${1100 - h * 0.5} ${x + b * 0.3} ${1100 - h * 0.84} ${x + b} ${1100 - h}`} stroke={l} strokeWidth={2.5} fill="none" opacity={0.65} /></g>;

export const D340TickGrass: React.FC = () => {
  const t = useT(), sw = 26 * wave(t, 1), tip = [900 + sw, 330 + 8 * wave(t, 1, 0.25)];
  // bilah utama: kubik
  const Q = (u: number) => { const p = [[330, 1120], [360 + sw * 0.1, 700], [560 + sw * 0.5, 380], tip], v = 1 - u; return [0, 1].map((k) => v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]); };
  const N = 40, L: string[] = [], RR: string[] = []; for (let i = 0; i <= N; i++) { const u = i / N, a = Q(u), b = Q(Math.min(1, u + 0.01)), c = Q(Math.max(0, u - 0.01)), an = Math.atan2(b[1] - c[1], b[0] - c[0]), w = 46 * (1 - u) ** 0.65 + 4; L.push(`${(a[0] + Math.sin(an) * w).toFixed(1)} ${(a[1] - Math.cos(an) * w).toFixed(1)}`); RR.unshift(`${(a[0] - Math.sin(an) * w).toFixed(1)} ${(a[1] + Math.cos(an) * w).toFixed(1)}`); }
  const mid = Array.from({length: N + 1}, (_, i) => Q(i / N)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
  const T = Q(0.87), T2 = Q(0.9), ta = (Math.atan2(T2[1] - T[1], T2[0] - T[0]) * 180) / Math.PI;
  const leg = (x: number, a: number, b: number, k: number, up: boolean) => { const w = up ? 26 * wave(t, 3, k * 0.3) : 2 * wave(t, 2, k * 0.2), r1 = ((a + w) * Math.PI) / 180, r2 = ((a + b + w * 1.5) * Math.PI) / 180, r3 = ((a + b * 1.7 + w * 1.8) * Math.PI) / 180, p1 = [x + Math.cos(r1) * 62, Math.sin(r1) * 62 - 30], p2 = [p1[0] + Math.cos(r2) * 62, p1[1] + Math.sin(r2) * 62], p3 = [p2[0] + Math.cos(r3) * 44, p2[1] + Math.sin(r3) * 44]; const d = `M${x} -30L${p1.join(' ')}L${p2.join(' ')}L${p3.join(' ')}`; return <g key={`${x}${a}`}><path d={d} stroke="#3a1510" strokeWidth={19} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke="#8f3b24" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${p1.join(' ')}l1 1M${p2.join(' ')}l1 1`} stroke="#d98a5a" strokeWidth={9} strokeLinecap="round" /><path d={`M${p3.join(' ')}l${8 * Math.cos(r3 + 0.6)} ${8 * Math.sin(r3 + 0.6)}M${p3.join(' ')}l${8 * Math.cos(r3 - 0.6)} ${8 * Math.sin(r3 - 0.6)}`} stroke="#3a1510" strokeWidth={4} strokeLinecap="round" /></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#f3f1c6" /><stop offset="0.6" stopColor="#c3d993" /><stop offset="1" stopColor="#7ba657" /></linearGradient><radialGradient id="k"><stop offset="0" stopColor="#fffde0" stopOpacity="0.75" /><stop offset="0.8" stopColor="#fffde0" stopOpacity="0.4" /><stop offset="1" stopColor="#fffde0" stopOpacity="0" /></radialGradient>
        <linearGradient id="bl"><stop offset="0" stopColor="#3f7a3a" /><stop offset="0.5" stopColor="#8cc05a" /><stop offset="1" stopColor="#c7e07e" /></linearGradient><radialGradient id="bd" cx="0.4" cy="0.25" r="0.85"><stop offset="0" stopColor="#f0a06a" /><stop offset="0.4" stopColor="#a8432a" /><stop offset="1" stopColor="#4a160f" /></radialGradient><radialGradient id="sc" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#7a4a34" /><stop offset="1" stopColor="#23100c" /></radialGradient>
        <radialGradient id="dw" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#d8f0b8" stopOpacity="0.7" /><stop offset="1" stopColor="#4f8a3f" stopOpacity="0.75" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />{BK.map(([x, y, s, p], i) => <circle key={i} cx={x + 16 * wave(t, 1, p)} cy={y} r={s} fill="url(#k)" opacity={0.35 + 0.12 * wave(t, 1, p + 0.3)} />)}
      <g opacity={0.45}>{BL.slice(0, 20).map((b, i) => <Blade key={i} x={b.x} h={b.h} w={b.w * 1.5} b={b.b + 40 * wave(t, 1, b.p)} c="#8fb665" l="#d8e8a0" />)}</g>
      {BL.slice(20).map((b, i) => <Blade key={i} x={b.x} h={b.h * 0.8} w={b.w} b={b.b + 46 * wave(t, 1, b.p)} c={COL[b.c]} l="#c7e07e" />)}
      <path d={`M${L.join('L')}L${RR.join('L')}Z`} fill="#234a28" opacity={0.3} transform="translate(22 18)" /><path d={`M${L.join('L')}L${RR.join('L')}Z`} fill="url(#bl)" /><path d={mid} stroke="#eaf6b0" strokeWidth={5} fill="none" opacity={0.8} />
      {DEW.map((d, i) => { const p = Q(d.u); return <g key={i} transform={`translate(${p[0] + (i % 2 ? 14 : -12)} ${p[1] + 6})`}><circle r={d.s * (1 + 0.06 * wave(t, 2, i * 0.13))} fill="url(#dw)" /><circle cx={-d.s * 0.3} cy={-d.s * 0.35} r={d.s * 0.25} fill="#fff" /></g>; })}
      <g transform={`translate(${T[0]} ${T[1]}) rotate(${ta + 3 * wave(t, 2)}) scale(1.42)`}>
        {leg(-26, 118, -70, 0, false)}{leg(6, 100, -52, 1, false)}{leg(34, 78, -40, 2, false)}
        <path d="M-138 -62C-146 -124 -84 -156 -26 -148C36 -142 72 -108 70 -72C68 -34 20 -18 -36 -20C-92 -20 -132 -30 -138 -62Z" fill="url(#bd)" stroke="#3a1510" strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-128 + i * 17} ${-48 + i * 4}q6 14 16 16`} stroke="#3a1510" strokeWidth={4} fill="none" opacity={0.7} />)}
        <path d="M2 -140C46 -134 74 -104 70 -76C56 -58 18 -62 4 -84C-6 -104 -10 -126 2 -140Z" fill="url(#sc)" /><path d="M-116 -92Q-92 -134 -40 -138" stroke="#ffd2a8" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} /><path d="M20 -128Q42 -120 52 -104" stroke="#d99a70" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
        <path d="M66 -84L98 -72L100 -58L66 -58Z" fill="#6a2516" stroke="#3a1510" strokeWidth={4} /><path d={`M96 -70L126 ${-66 + 3 * wave(t, 4)}M96 -62L124 ${-54 - 3 * wave(t, 4)}`} stroke="#3a1510" strokeWidth={7} strokeLinecap="round" />
        {leg(48, -38, 32, 3, true)}{leg(58, -14, 26, 4.6, true)}
      </g>
      {BL.slice(0, 7).map((b, i) => <Blade key={i} x={(i * 173 + 700) % W} h={150 + b.h * 0.35} w={b.w * 1.6} b={b.b * 0.7 + 50 * wave(t, 1, b.p + 0.2)} c="#234a28" l="#4f8a3f" />)}
    </svg>
  );
};
void TAU;
