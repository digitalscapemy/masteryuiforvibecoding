import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Perspektif satu titik: tiub sifon melengkung mengalirkan air parit ke alur ladang waktu senja, gaya gouache. */
const VX = 960, VY = 400, N = 9; // alur
const r = mulberry32(61);
const STROKE = Array.from({length: 130}, () => ({x: r() * W, y: r() * 380, l: 60 + r() * 260, w: 5 + r() * 16, c: Math.floor(r() * 5), o: 0.18 + r() * 0.35}));
const depth = (z: number) => 1 / (1 + z * 5.2); // z 0 dekat, 1 jauh
const PT = (u: number, z: number, up = 0): [number, number] => { const k = depth(z), k0 = depth(1.6); const s = (k - k0) / (1 - k0); return [VX + (u - 0) * 330 * s * 1.0, VY + 18 + (870 - VY - 18) * s - up * s]; };
const q = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
export const F316SiphonFurrow: React.FC = () => {
  const t = useT();
  const strip = (a: number, b: number, z0 = 0, z1 = 1.6) => `M${q(PT(a, z0))}L${q(PT(a, z1))}L${q(PT(b, z1))}L${q(PT(b, z0))}Z`;
  const idx = Array.from({length: N}, (_, i) => i - (N - 1) / 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#efb79a'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f5596" /><stop offset="0.45" stopColor="#b77aa6" /><stop offset="0.8" stopColor="#f3a58a" /><stop offset="1" stopColor="#ffd9a0" /></linearGradient>
        <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd3a3" /><stop offset="0.35" stopColor="#c58bb4" /><stop offset="1" stopColor="#5a5fa6" /></linearGradient>
        <linearGradient id="dt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99fb6" /><stop offset="0.4" stopColor="#7f78b8" /><stop offset="1" stopColor="#37467f" /></linearGradient>
        <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a86a5c" /><stop offset="1" stopColor="#5c3344" /></linearGradient>
      </defs>
      <rect width={W} height={430} fill="url(#sk)" />
      {STROKE.map((s, i) => <path key={i} d={`M${s.x - 100 + wave(t, 1, i * 0.07) * 14} ${s.y}q${s.l / 2} ${-6 + (i % 5) * 3} ${s.l} 0`} stroke={['#ffd8b0', '#8e74b0', '#f7b7a0', '#6f63a3', '#ffe9c4'][s.c]} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={s.o * (0.35 + s.y / 380)} />)}
      <path d="M0 392C160 340 300 330 460 366C620 396 700 350 860 362C1040 376 1120 330 1300 338C1500 346 1640 306 1920 350V430H0Z" fill="#6d5590" /><path d="M0 410C240 380 420 396 640 402C900 410 1200 376 1500 392C1700 402 1820 384 1920 392V440H0Z" fill="#4c4274" />
      {Array.from({length: 26}, (_, i) => { const x = i * 77 + (i % 3) * 14; return <path key={i} d={`M${x} 418v-${26 + (i % 4) * 9}M${x} ${400 - (i % 4) * 9}q-15 4 -15 14q15 6 30 0q0 -10 -15 -14`} stroke="#352f5c" strokeWidth={5} fill="#352f5c" />; })}
      <path d={`M0 418H1920V1080H0Z`} fill="url(#so)" />
      {/* permatang bertanaman + alur air */}
      {idx.concat([idx[0] - 1, idx[N - 1] + 1]).map((c) => <path key={c} d={strip(c - 0.24, c + 0.24)} fill="url(#fr)" />)}
      {idx.map((c) => <g key={c}>{Array.from({length: 9}, (_, i) => { const z = 1.6 * (1 - 0) * (((i / 9) + t * 2) % 1), a = PT(c - 0.13, z), b = PT(c + 0.13, z), k = depth(z); return <path key={i} d={`M${q(a)}Q${(a[0] + b[0]) / 2} ${a[1] - 9 * k} ${q(b)}`} stroke="#fff2d8" strokeWidth={6 * k} strokeLinecap="round" fill="none" opacity={0.7 * Math.min(1, z * 6, (1.6 - z) * 4)} />; })}</g>)}
      {Array.from({length: N + 3}, (_, j) => { const c = j - (N + 2) / 2; return <g key={j}><path d={strip(c - 0.25, c + 0.25)} fill="#7d4a50" /><path d={strip(c - 0.25, c - 0.05)} fill="#a5655a" />
        {Array.from({length: 17}, (_, i) => { const z = 1.45 * Math.pow(1 - i / 17, 1.6) + 0.05, p = PT(c, z), k = depth(z) * 1.18, s = wave(t, 2, p[0] / 1400 + z) * 7; return <g key={i} transform={`translate(${q(p)}) scale(${k})`}><path d="M-64 6Q0 26 64 6Q30 -8 -64 6Z" fill="#4a2838" opacity={0.6} />
          {[[-74, -34], [74, -30], [-48, -78], [50, -74], [0, -104]].map(([x, y], n) => <path key={n} d={`M0 4Q${x * 0.2 - 22} ${y * 0.7} ${x + s} ${y}Q${x * 0.7 + 22} ${y * 0.4 + 12} 0 4Z`} fill={['#2f6a55', '#3c7f5a', '#56a062', '#458f5c', '#8cc468'][n]} />)}<path d={`M0 0L${s} -92`} stroke="#d5ecA0" strokeWidth={4} opacity={0.6} /></g>; })}</g>; })}
      {/* tebing parit + parit utama di depan */}
      <path d="M0 846C400 832 1500 832 1920 846V1080H0Z" fill="#8a5254" /><path d="M0 850C400 836 1500 836 1920 850V872C1500 858 400 858 0 872Z" fill="#d18e74" /><path d="M0 930C400 918 1500 918 1920 930V1080H0Z" fill="url(#dt)" />
      {[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${((t * (4 - j)) % 1) * 240 - 240} 0)`}>{Array.from({length: 10}, (_, i) => <path key={i} d={`M${i * 240 + j * 70} ${952 + j * 34}q40 -13 84 0t84 0`} stroke={j % 2 ? '#f7b7a0' : '#ffe9c4'} strokeWidth={7 - j} strokeLinecap="round" fill="none" opacity={0.65} />)}</g>)}
      {/* tiub sifon */}
      {idx.filter((c) => Math.abs(c) < 3).map((c, i) => { const o = PT(c, 0.05), x = o[0], bx = x + 62 + c * 14, OY = o[1] - 22; const d = `M${bx + 34} 1010C${bx + 34} 880 ${bx + 26} ${OY - 66} ${bx - 14} ${OY - 78}C${x + 16} ${OY - 86} ${x} ${OY - 60} ${x - 3} ${OY}`;
        const fl = 0.85 + 0.15 * wave(t, 6, i * 0.21);
        return <g key={c}><path d={d} stroke="#241f3d" strokeWidth={32} fill="none" strokeLinecap="round" opacity={0.4} transform="translate(12 10)" /><path d={d} stroke="#2b7f93" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={d} stroke="#59b7bd" strokeWidth={15} fill="none" strokeLinecap="round" transform="translate(-3 -2)" /><path d={d} stroke="#e6fbf2" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray="7 13" strokeDashoffset={-((t * 6 + i * 0.3) % 1) * 20} transform="translate(-6 -4)" opacity={0.8} />
          <g transform={`translate(0 ${OY - 836})`}><path d={`M${x - 17} 832H${x + 11}C${x + 12} ${850} ${x + 22 * fl} 868 ${x + 30 * fl} 884H${x - 34 * fl}C${x - 26} 868 ${x - 18} 852 ${x - 17} 832Z`} fill="#bfe6ee" /><path d={`M${x - 9} 834C${x - 9} 852 ${x - 14} 868 ${x - 16} 880M${x + 2} 834C${x + 3} 852 ${x + 8} 868 ${x + 12} 880`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" />
          {Array.from({length: 7}, (_, k) => { const u = (t * 6 + k / 7) % 1, dx = (k - 3) * 15; return <circle key={k} cx={x - 2 + dx * (0.6 + u)} cy={882 - 130 * u * (1 - u)} r={8 * Math.sin(Math.PI * u)} fill={k % 2 ? '#fff' : '#cfeef2'} />; })}
          <ellipse cx={x - 2} cy={886} rx={46 * fl} ry={9} fill="#fff" opacity={0.85} /></g>
          {[0, 1].map((k) => { const u = (t * 3 + k / 2 + i * 0.2) % 1; return <ellipse key={k} cx={bx + 36} cy={1002} rx={18 + u * 60} ry={4 + u * 13} fill="none" stroke="#ffe9c4" strokeWidth={5 * (1 - u)} />; })}</g>; })}
    </svg>
  );
};
void H; void TAU;
