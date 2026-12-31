import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(23), CX = 1000, CY = 560;
const FISH = Array.from({length: 30}, (_, i) => ({p: (i + r() * 0.6) / 30, a: 480 + r() * 330, b: 150 + r() * 170, z: r(), k: 1, s: 0.62 + r() * 0.5, c: Math.floor(r() * 4), dy: (r() - 0.5) * 120}));
const COL = [['#ffc94d', '#e0912a'], ['#ff8f6b', '#d95a44'], ['#ffe08a', '#dba53a'], ['#ffa2b4', '#d9607c']];
const WEED = Array.from({length: 24}, () => ({x: r() * W, h: 120 + r() * 260, p: r(), c: Math.floor(r() * 3), w: 12 + r() * 14}));
const BUB = Array.from({length: 34}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 4 + r() * 13}));
/** Ikan kunci: kepala bulat = kepala kunci, sirip = gigi kunci, ekor melibas. */
const Fish: React.FC<{c: string[]; w: number}> = ({c, w}) => (
  <g strokeLinejoin="round">
    <path d={`M-96 0Q-126 ${w * 14} -150 ${-30 + w * 34}L-138 ${w * 22}L-150 ${30 + w * 34}Q-126 ${w * 14} -96 0Z`} fill={c[1]} />
    <path d={`M-100 ${w * 4}Q-60 ${-9 - w * 4} 0 -11V11Q-60 ${13 - w * 4} -100 ${w * 4 + 2}Z`} fill={c[0]} stroke={c[0]} strokeWidth={8} /><path d="M-70 9V34H-54V20H-44V38H-28V9Z" fill={c[1]} />
    <path d="M44 -46A46 46 0 1 1 43.9 -46ZM40 -17A17 17 0 1 0 40.1 -17Z" fillRule="evenodd" fill={c[0]} /><path d="M4 -24A46 46 0 0 1 70 -38" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M12 -34Q22 -66 52 -58L44 -44Z" fill={c[1]} />
    <circle cx={70} cy={-14} r={8} fill="#fff" /><circle cx={72} cy={-14} r={4.5} fill="#123a55" />
  </g>
);
export const Y031KeyShoal: React.FC = () => {
  const t = useT();
  const fs = FISH.map((f) => { const a = -TAU * (t + f.p), x = CX + Math.cos(a) * f.a, y = CY - 60 + Math.sin(a) * f.b + f.dy, d = Math.sin(a), dx = Math.sin(a) * f.a, dyy = -Math.cos(a) * f.b; return {f, x, y, d, dir: dx > 0 ? 1 : -1, tilt: Math.max(-26, Math.min(26, (Math.atan2(dyy, Math.abs(dx)) * 180) / Math.PI)), sq: Math.min(1, 0.3 + Math.abs(Math.sin(a)) * 1.6)}; }).sort((a, b) => a.d - b.d);
  const draw = (q: typeof fs) => q.map(({f, x, y, d, dir, tilt, sq}, i) => { const s = f.s * (0.72 + 0.34 * d) * 0.9; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(tilt * (dir > 0 ? 1 : -1)).toFixed(1)}) scale(${(s * dir * sq).toFixed(3)} ${s.toFixed(3)})`}><Fish c={d < -0.2 ? ['#7fcdd0', '#4fa3b4'] : COL[f.c]} w={wave(t, 8, f.p * 5)} /></g>; });
  return (
    <AbsoluteFill style={{background: '#0a6a8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fdad6" /><stop offset="0.4" stopColor="#1f9fb5" /><stop offset="1" stopColor="#0a4a70" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6fff4" stopOpacity="0.42" /><stop offset="1" stopColor="#e6fff4" stopOpacity="0" /></linearGradient>
          <linearGradient id="rk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a86c9" /><stop offset="0.5" stopColor="#6a59a0" /><stop offset="1" stopColor="#3a3170" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d9a2" /><stop offset="1" stopColor="#c99a62" /></linearGradient>
          <radialGradient id="kh"><stop offset="0" stopColor="#fff6c4" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#se)" />
        {[120, 420, 760, 1100, 1420, 1700].map((x, i) => <path key={x} d={`M${x} -20H${x + 90 + (i % 3) * 40}L${x - 160 + (i % 2) * 60} 900H${x - 420}Z`} fill="url(#ry)" opacity={0.5 + 0.35 * wave(t, 1 + (i % 2), i * 0.21)} transform={`translate(${wave(t, 1, i * 0.17) * 26} 0)`} />)}
        <path d="M0 800C200 700 340 760 480 790C700 820 820 740 1000 760C1260 790 1420 700 1640 740C1800 770 1860 740 1920 720V1080H0Z" fill="#117a98" opacity={0.75} />
        {draw(fs.filter((q) => q.d < 0))}
        {/* batu berlubang kunci */}
        <path d="M0 940C300 890 700 960 1000 930C1300 900 1600 960 1920 915V1080H0Z" fill="url(#sd)" /><ellipse cx={CX + 20} cy={940} rx={330} ry={34} fill="#7a5230" opacity={0.4} />
        <path d="M730 942C700 820 740 640 820 540C870 450 960 400 1040 420C1130 430 1190 520 1230 620C1290 760 1300 860 1280 944C1100 970 880 966 730 942Z" fill="url(#rk)" /><path d="M790 640C830 540 920 440 1020 446" stroke="#d3c6f2" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
        {[[830, 800, 26], [1200, 760, 34], [1140, 890, 22], [900, 890, 30], [1110, 540, 18]].map(([x, y, q], i) => <ellipse key={i} cx={x} cy={y} rx={q} ry={q * 0.7} fill="#3a3170" opacity={0.4} />)}
        <circle cx={1000} cy={690} r={250} fill="url(#kh)" opacity={0.65 + 0.2 * wave(t, 2)} /><path d="M1000 590A62 62 0 0 1 1030 706L1056 830H944L970 706A62 62 0 0 1 1000 590Z" fill="#221b4d" stroke="#ffe9a8" strokeWidth={9} strokeLinejoin="round" /><path d="M1000 606A46 46 0 0 1 1022 696L1040 816H960L978 696A46 46 0 0 1 1000 606Z" fill="#ffe08a" opacity={0.55 + 0.3 * wave(t, 2)} />
        {/* karang */}
        {[[300, 960, '#ff7f8a'], [1500, 950, '#ff9d5c'], [660, 975, '#f2689b']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={c as string} strokeWidth={24} strokeLinecap="round" fill="none"><path d="M0 20V-90M0 -30Q-50 -40 -54 -96M0 -50Q44 -60 48 -120M-40 -60Q-76 -66 -80 -100" /></g>)}
        {WEED.map((w, i) => { const s = wave(t, 2, w.p) * 26; return <path key={i} d={`M${w.x - w.w / 2} 1090C${w.x - w.w - s * 0.4} ${1080 - w.h * 0.4} ${w.x + w.w + s * 0.6} ${1080 - w.h * 0.6} ${w.x + s} ${1080 - w.h}C${w.x + w.w * 1.8 + s * 0.6} ${1080 - w.h * 0.6} ${w.x + s * -0.2} ${1080 - w.h * 0.3} ${w.x + w.w / 2} 1090Z`} fill={['#1f8f6e', '#2fb488', '#136a5f'][w.c]} />; })}
        {draw(fs.filter((q) => q.d >= 0))}
        {BUB.map((b, i) => { const u = (b.p + t * b.k) % 1; return <g key={i} opacity={0.75 * Math.min(1, u * 8, (1 - u) * 6)}><circle cx={b.x + wave(u, 3, b.p) * 16} cy={1000 - u * 980} r={b.s} fill="#fff" fillOpacity={0.12} stroke="#e6ffff" strokeWidth={2.5} /><circle cx={b.x + wave(u, 3, b.p) * 16 - b.s * 0.3} cy={1000 - u * 980 - b.s * 0.3} r={b.s * 0.22} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
