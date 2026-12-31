import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Keratan rentas alur: penderia lembapan memancar gelombang ke bawah, titis air bergerak ke akar pokok. */
const PX = 560, GY = 440;
const r0 = mulberry32(351);
const STONES = Array.from({length: 90}, () => ({x: r0() * W, y: 520 + r0() * 540, r: 5 + r0() * 22, s: 0.5 + r0() * 0.4, a: r0() * 180, c: ['#8a6a4e', '#a3866a', '#6d5140', '#b99f80'][Math.floor(r0() * 4)]}));
const CRUMBS = Array.from({length: 520}, () => ({x: r0() * W, y: 455 + r0() * 620, r: 1.5 + r0() * 4.5, c: r0() > 0.5 ? '#2c190f' : '#a87a50', o: 0.2 + r0() * 0.4}));
const top = (x: number) => GY + Math.sin(x / 92) * 13 + Math.sin(x / 31) * 3;
const ridge = Array.from({length: 97}, (_, i) => `${i * 20} ${top(i * 20)}`).join('L');

type Pt = [number, number];
const bez = (p: Pt[], u: number): Pt => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u ** 3 * p[3][k]) as Pt; };
const PLANTS = [{x: 960, s: 1.35}, {x: 1340, s: 1}, {x: 1690, s: 0.86}, {x: 190, s: 0.95}];
const rootsOf = (x: number, s: number, seed: number): Pt[][] => {
  const r = mulberry32(seed);
  return Array.from({length: 9}, (_, i) => { const d = (i - 4) / 4, l = (230 + r() * 150) * s * (1 - Math.abs(d) * 0.35); return [[x, top(x) + 6], [x + d * 60 * s, top(x) + l * 0.3], [x + d * 170 * s + r() * 40 - 20, top(x) + l * 0.55], [x + d * 260 * s + r() * 60 - 30, top(x) + l]]; });
};

const Plant: React.FC<{x: number; s: number; t: number; i: number}> = ({x, s, t, i}) => {
  const y = top(x), sw = wave(t, 1, i * 0.3) * 3;
  return (
    <g transform={`translate(${x} ${y + 4}) scale(${s}) rotate(${sw * 0.5})`}>
      <path d="M-7 0C-4 -70 -8 -120 0 -190L5 -190C2 -120 6 -70 8 0Z" fill="#6f9a3c" />
      {[[-60, -70, 1], [58, -86, 1.05], [-48, -120, 0.95], [52, -138, 0.9], [-30, -168, 0.72], [30, -184, 0.7], [0, -196, 0.72]].map(([a, h, k], j) => (
        <g key={j} transform={`translate(0 ${h}) rotate(${a + sw + wave(t, 2, j * 0.21 + i * 0.1) * 3}) scale(${k})`}>
          <path d="M0 0Q3 -20 0 -34" stroke="#6f9a3c" strokeWidth={5} fill="none" />
          <path d="M0 -26C-52 -52 -46 -118 0 -152C46 -118 52 -52 0 -26Z" fill={j % 2 ? '#4f9a45' : '#3c8540'} />
          <path d="M0 -26C52 -52 46 -118 0 -152Z" fill="#86c25a" opacity={0.75} />
          <path d="M0 -26V-146M0 -56L-26 -76M0 -56L26 -76M0 -84L-26 -104M0 -84L26 -104" stroke="#d3eba0" strokeWidth={2.4} fill="none" opacity={0.75} />
        </g>
      ))}
    </g>
  );
};

export const F351SoilProbe: React.FC = () => {
  const t = useT();
  const rings = [600, 720, 840, 960];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3e0" /><stop offset="1" stopColor="#fdf3d8" /></linearGradient>
        <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3a24" /><stop offset="0.35" stopColor="#7a4f30" /><stop offset="0.62" stopColor="#936540" /><stop offset="1" stopColor="#5d3e2b" /></linearGradient>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fa3a8" /><stop offset="0.35" stopColor="#f6fbfb" /><stop offset="0.7" stopColor="#b7c6ca" /><stop offset="1" stopColor="#6d8288" /></linearGradient>
        <linearGradient id="hd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c4d3d4" /></linearGradient>
        <radialGradient id="wet"><stop offset="0" stopColor="#2fd4cf" stopOpacity="0.75" /><stop offset="0.5" stopColor="#1f9fb0" stopOpacity="0.35" /><stop offset="1" stopColor="#1f7fa0" stopOpacity="0" /></radialGradient>
        <radialGradient id="led"><stop offset="0" stopColor="#eafff0" /><stop offset="0.3" stopColor="#5ff0a0" /><stop offset="1" stopColor="#5ff0a0" stopOpacity="0" /></radialGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d0f07" stopOpacity="0.55" /><stop offset="1" stopColor="#1d0f07" stopOpacity="0" /></linearGradient>
        <clipPath id="soil"><path d={`M${ridge}L1920 1080H0Z`} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d="M0 380C200 330 420 350 640 366C900 384 1180 330 1460 350C1660 362 1800 344 1920 352V520H0Z" fill="#b9d8b4" />
      <path d="M0 412C260 380 520 396 820 402C1180 408 1500 382 1920 396V520H0Z" fill="#94bf8b" />
      {Array.from({length: 46}, (_, i) => <ellipse key={i} cx={i * 43 + 8} cy={406 - ((i * 7) % 5)} rx={19} ry={10 + ((i * 5) % 6)} fill={i % 2 ? '#7dad70' : '#89b779'} />)}
      <path d={`M${ridge}L1920 1080H0Z`} fill="url(#so)" />
      <g clipPath="url(#soil)">
        <path d="M0 690C300 660 620 716 960 690C1300 664 1600 712 1920 680V860C1560 890 1240 836 900 868C560 898 300 846 0 872Z" fill="#a87447" opacity={0.55} />
        <path d="M0 872C300 846 560 898 900 868C1240 836 1560 890 1920 860V1080H0Z" fill="#4c3427" opacity={0.7} />
        {CRUMBS.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={c.c} opacity={c.o} />)}
        {STONES.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><ellipse rx={s.r} ry={s.r * s.s} fill={s.c} opacity={0.85} /><ellipse cx={-s.r * 0.2} cy={-s.r * 0.2} rx={s.r * 0.55} ry={s.r * s.s * 0.4} fill="#e6cfae" opacity={0.25} /></g>)}
        {rings.map((y, i) => { const p = pulse(t * 2, i * 0.16 + 0.1, 0.2); return <ellipse key={y} cx={PX} cy={y} rx={270 + 90 * p} ry={120 + 34 * p} fill="url(#wet)" opacity={0.35 + 0.55 * p} />; })}
        {rings.map((y, i) => [0, 1, 2].map((k) => { const u = (((t * 2 + k / 3 - i * 0.12) % 1) + 1) % 1; return <ellipse key={`${i}${k}`} cx={PX} cy={y} rx={30 + u * 400} ry={16 + u * 130} fill="none" stroke="#8ffbf0" strokeWidth={5 * (1 - u) + 1} opacity={Math.sin(Math.PI * u) * 0.65} />; }))}
        {PLANTS.map((p, i) => rootsOf(p.x, p.s, 40 + i).map((b, j) => (
          <g key={`${i}-${j}`}>
            <path d={`M${b[0]}C${b[1]} ${b[2]} ${b[3]}`} stroke="#f1dcb2" strokeWidth={(j === 4 ? 10 : 6.5) * p.s} fill="none" strokeLinecap="round" />
            {[0.45, 0.62, 0.8].map((u) => { const q = bez(b, u), d = j < 4 ? -1 : 1; return <path key={u} d={`M${q[0]} ${q[1]}q${d * 24} 16 ${d * 36} 46`} stroke="#e4c998" strokeWidth={2.6 * p.s} fill="none" strokeLinecap="round" />; })}
            {[0, 1, 2].map((k) => { const u = (((t * 2 + k / 3 + j * 0.13) % 1) + 1) % 1, q = bez(b, 1 - u); return <circle key={k} cx={q[0]} cy={q[1]} r={8.5 * p.s * Math.sin(Math.PI * u)} fill="#63eef0" stroke="#e9ffff" strokeWidth={1.6} />; })}
          </g>
        )))}
        <path d={`M${ridge}L1920 560H0Z`} fill="url(#sh)" />
      </g>
      <path d={`M${ridge}`} stroke="#8a5b38" strokeWidth={9} fill="none" />
      {Array.from({length: 120}, (_, i) => { const x = i * 16.1 + ((i * 7) % 9), h = 12 + ((i * 13) % 17); return Math.abs(x - PX) > 34 && <path key={i} d={`M${x} ${top(x)}q${wave(t, 2, i * 0.03) * 4} ${-h * 0.6} ${(i % 3 - 1) * 5 + wave(t, 2, i * 0.03) * 6} ${-h}`} stroke={i % 2 ? '#6da044' : '#4f8637'} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
      {PLANTS.map((p, i) => <Plant key={i} x={p.x} s={p.s} t={t} i={i} />)}
      {/* penderia */}
      <rect x={PX - 17} y={300} width={34} height={720} rx={10} fill="url(#mt)" />
      <path d={`M${PX - 17} 1006L${PX} 1062L${PX + 17} 1006Z`} fill="#8b9da2" />
      {rings.map((y, i) => { const p = pulse(t * 2, i * 0.16 + 0.1, 0.12); return <g key={y}><rect x={PX - 24} y={y - 20} width={48} height={40} rx={9} fill="#18343b" /><rect x={PX - 24} y={y - 7} width={48} height={14} fill={p > 0.4 ? '#a5fff2' : '#2fb3ae'} /></g>; })}
      <rect x={PX - 62} y={196} width={124} height={150} rx={26} fill="url(#hd)" />
      <rect x={PX - 62} y={296} width={124} height={50} rx={22} fill="#1d8f8a" />
      <path d={`M${PX - 104} 192L${PX + 78} 160L${PX + 104} 184L${PX - 78} 218Z`} fill="#15364f" />
      {[0.2, 0.4, 0.6, 0.8].map((u) => <path key={u} d={`M${PX - 104 + 182 * u} ${192 - 32 * u}l26 25`} stroke="#6fb4d8" strokeWidth={2.4} />)}
      <path d={`M${PX - 91} 205L${PX + 91} 172`} stroke="#6fb4d8" strokeWidth={2.4} />
      <circle cx={PX} cy={262} r={52 * (0.6 + 0.4 * pulse(t * 2, 0, 0.16))} fill="url(#led)" opacity={0.9} /><circle cx={PX} cy={262} r={9} fill="#e9fff2" />
      {[0, 1, 2].map((k) => { const o = pulse(t * 2, 0.1 + k * 0.1, 0.12), q = 50 + k * 28; return <path key={k} d={`M${PX + 46 + q * 0.5} ${130 - q * 0.6}A${q} ${q} 0 0 1 ${PX + 46 + q} ${130 + q * 0.05}`} stroke="#1d8f8a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.15 + 0.85 * o} />; })}
    </svg>
  );
};
