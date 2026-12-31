import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hologram: gelang carta lilin tiga dimensi berputar di atas alas pancaran, harga menurun sepanjang gelang. */
const N = 36, CX = 640, CY = 520, r = mulberry32(120), Q = 0.3;
const C = (() => { let y = 210; return Array.from({length: N}, (_, i) => { const d = i < N - 5 ? (r() < 0.3 ? 1 : -1) * (14 + r() * 36) - 5 : 78, o = y; y = i === N - 1 ? 210 : Math.max(-190, Math.min(250, y + d)); return {o, c: y, hi: Math.max(o, y) + 10 + r() * 30, lo: Math.min(o, y) - 10 - r() * 30}; }); })();
const DU = Array.from({length: 40}, () => ({a: r() * TAU, d: 60 + r() * 400, p: r(), s: 2 + r() * 4}));
export const W036HoloCandles: React.FC = () => {
  const t = useT(), rot = t * TAU, R = 430, fl = 0.92 + 0.05 * wave(t, 23) + 0.03 * wave(t, 41);
  const pt = (a: number, y: number, rad = R) => { const z = Math.cos(a), s = 1 / (1 - z * 0.2); return [CX + Math.sin(a) * rad * s, CY + z * rad * Q * s - y * s * 0.95, z] as number[]; };
  const cs = C.map((c, i) => { const a = (i / N) * TAU + rot; return {...c, a, z: Math.cos(a), i, red: c.c < c.o}; }).sort((a, b) => a.z - b.z), scan = ((t * 3) % 1) * 560 - 260;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 33% 60%, #0b2f3f 0%, #061520 50%, #02060b 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w36b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3fe6ff" stopOpacity=".5" /><stop offset=".6" stopColor="#3fe6ff" stopOpacity=".08" /><stop offset="1" stopColor="#3fe6ff" stopOpacity="0" /></linearGradient>
          <radialGradient id="w36g"><stop offset="0" stopColor="#7df3ff" stopOpacity=".8" /><stop offset="1" stopColor="#3fe6ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w36m" x1="0" x2="1"><stop offset="0" stopColor="#152733" /><stop offset=".4" stopColor="#4d7082" /><stop offset="1" stopColor="#0c1820" /></linearGradient>
          <linearGradient id="w36f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d2733" /><stop offset="1" stopColor="#03090e" /></linearGradient>
        </defs>
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M${CX + (i - 8) * 90} 780L${CX + (i - 8) * 330} 1090`} stroke="#3fe6ff" strokeWidth={2} opacity={0.12} />)}{[800, 836, 888, 960, 1060].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#3fe6ff" strokeWidth={2} opacity={0.1} />)}
        <ellipse cx={CX} cy={960} rx={620} ry={110} fill="url(#w36g)" opacity={0.22} />
        <path d={`M${CX - 330} 890v62a330 66 0 0 0 660 0v-62Z`} fill="url(#w36m)" /><ellipse cx={CX} cy={890} rx={330} ry={66} fill="url(#w36f)" stroke="#6fdcee" strokeWidth={4} /><ellipse cx={CX} cy={888} rx={236} ry={44} fill="url(#w36g)" opacity={fl} />{[0, 1, 2].map((i) => <ellipse key={i} cx={CX} cy={889} rx={130 + i * 70} ry={24 + i * 14} fill="none" stroke="#9af6ff" strokeWidth={4} strokeDasharray={`${40 + i * 20} ${24 + i * 6}`} strokeDashoffset={(i % 2 ? 1 : -1) * t * (64 + i * 26) * 6} opacity={0.8} />)}
        <path d={`M${CX - 230} 888L${CX - 540} 250Q${CX} 130 ${CX + 540} 250L${CX + 230} 888Z`} fill="url(#w36b)" opacity={0.7 * fl} />
        {[250, 90, -70, -230].map((y, k) => <g key={y} opacity={0.5}><path d={'M' + Array.from({length: 73}, (_, i) => pt((i / 72) * TAU, y).slice(0, 2).map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#4fdff5" strokeWidth={k === 3 ? 5 : 2} strokeDasharray={k === 3 ? undefined : '5 13'} /></g>)}
        {cs.map((c) => {
          const w = 0.055, o = (0.3 + 0.7 * (c.z * 0.5 + 0.5)) * fl, col = c.red ? '#ff4d5e' : '#41f0c4', top = Math.max(c.o, c.c), bot = Math.min(c.o, c.c) - 6;
          const f = [pt(c.a - w, top), pt(c.a + w, top), pt(c.a + w, bot), pt(c.a - w, bot)], h = pt(c.a, c.hi), l = pt(c.a, c.lo), g = pt(c.a, -230), lit = Math.exp(-(((top + bot) / 2 - scan) ** 2) / 2600);
          return <g key={c.i} opacity={o}><path d={`M${h[0]} ${h[1]}L${l[0]} ${l[1]}`} stroke={col} strokeWidth={5} /><path d={`M${l[0]} ${l[1]}L${g[0]} ${g[1]}`} stroke={col} strokeWidth={1.6} opacity={0.35} /><path d={`M${f.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`} fill={col} fillOpacity={0.42 + 0.5 * lit} stroke={col} strokeWidth={3.5} strokeLinejoin="round" /><path d={`M${f[0][0]} ${f[0][1]}L${f[1][0]} ${f[1][1]}`} stroke="#fff" strokeWidth={4} opacity={0.8} /></g>;
        })}
        <path d={'M' + Array.from({length: 73}, (_, i) => pt((i / 72) * TAU, scan, R * 1.1).slice(0, 2).map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#d6fdff" strokeWidth={6} opacity={0.55 * Math.sin(((t * 3) % 1) * Math.PI)} />
        <g opacity={fl}><path d={`M${CX} ${430 + 16 * wave(t, 2)}l74 -96h-40v-110h-68v110h-40Z`} transform={`translate(0 80)`} fill="#ff4d5e" fillOpacity={0.35} stroke="#ff8a94" strokeWidth={5} strokeLinejoin="round" /></g>
        {DU.map((d, i) => { const u = (t * 2 + d.p) % 1; return <rect key={i} x={CX + Math.sin(d.a + rot) * d.d * (0.5 + u * 0.6)} y={880 - u * 700} width={d.s} height={d.s * 2.4} fill="#9af6ff" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
        {Array.from({length: 90}, (_, i) => <rect key={i} x={CX - 560} y={150 + i * 8} width={1120} height={2.4} fill="#02060b" opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
