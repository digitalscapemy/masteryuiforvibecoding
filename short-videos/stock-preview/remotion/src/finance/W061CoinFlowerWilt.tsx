import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan dakwat Cina: bunga berpusat syiling berlubang layu, kelopak merah gugur, tangkai tunduk lalu bangkit. */
const r = mulberry32(161), BX = 560, BY = 930;
const FB = Array.from({length: 260}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 60, a: (r() - 0.5) * 16, o: 0.04 + r() * 0.08}));
const PT = Array.from({length: 13}, (_, i) => ({a: (i / 13) * TAU + (r() - 0.5) * 0.18, l: 150 + r() * 46, w: 40 + r() * 16, s: r()}));
const SPL = Array.from({length: 40}, () => ({x: 200 + r() * 900, y: 700 + r() * 330, s: 1.5 + r() * 9, o: 0.2 + r() * 0.6}));
const FALL = [0, 1, 2, 3, 4, 5].map((i) => ({p: i / 6, x: r() * 180 - 90, w: r(), s: 0.75 + r() * 0.4}));
export const W061CoinFlowerWilt: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t), sway = 0.03 * wave(t, 2);
  // tangkai: rantaian sudut yang makin melengkung
  const n = 40, st: number[][] = [[BX, BY]]; let a = -Math.PI / 2 - 0.08; for (let i = 0; i < n; i++) { const u = i / n; a += (0.012 + sway * 0.12 + k * 0.118 * Math.max(0, u - 0.42) ** 0.7 * 1.3); const l = 17.2; st.push([st[i][0] + Math.cos(a) * l, st[i][1] + Math.sin(a) * l]); }
  const [fx, fy] = st[n], ha = a + Math.PI / 2;
  const stroke = (f: (u: number) => number, o = 0) => { const L: string[] = [], Q: string[] = []; st.forEach((p, i) => { const q = st[Math.min(n, i + 1)], b = i === n ? [st[n - 1], p] : [p, q], an = Math.atan2(b[1][1] - b[0][1], b[1][0] - b[0][0]) + Math.PI / 2, w = f(i / n); L.push(`${(p[0] + Math.cos(an) * w + o).toFixed(1)} ${(p[1] + Math.sin(an) * w).toFixed(1)}`); Q.unshift(`${(p[0] - Math.cos(an) * w + o).toFixed(1)} ${(p[1] - Math.sin(an) * w).toFixed(1)}`); }); return `M${L.join('L')}L${Q.join('L')}Z`; };
  const leaf = (i: number, d: number, L: number) => { const p = st[i], dr = d * (0.9 + 0.75 * k), x = p[0] + Math.sin(dr) * L, y = p[1] - Math.cos(dr) * L + 60 * k; const nx = Math.cos(dr) * 46, ny = Math.sin(dr) * 46; return <g><path d={`M${p[0]} ${p[1]}Q${(p[0] + x) / 2 + nx} ${(p[1] + y) / 2 + ny} ${x} ${y}Q${(p[0] + x) / 2 - nx * 0.5} ${(p[1] + y) / 2 - ny * 0.5} ${p[0]} ${p[1]}Z`} fill="#2c302c" opacity={0.78} /><path d={`M${p[0]} ${p[1]}Q${(p[0] + x) / 2 + nx * 0.25} ${(p[1] + y) / 2 + ny * 0.25} ${x} ${y}`} stroke="#f0e8d6" strokeWidth={4} fill="none" opacity={0.7} /></g>; };
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 40%, #f7f0df 0%, #efe4cb 60%, #dccba6 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w61w"><stop offset="0" stopColor="#4a4f4c" stopOpacity=".5" /><stop offset=".75" stopColor="#4a4f4c" stopOpacity=".32" /><stop offset=".9" stopColor="#4a4f4c" stopOpacity=".5" /><stop offset="1" stopColor="#4a4f4c" stopOpacity="0" /></radialGradient>
          <linearGradient id="w61m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f4643" stopOpacity=".6" /><stop offset="1" stopColor="#3f4643" stopOpacity="0" /></linearGradient>
          <linearGradient id="w61p" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#7d1a1a" stopOpacity=".95" /><stop offset=".5" stopColor="#c23a30" stopOpacity=".85" /><stop offset="1" stopColor="#de7a68" stopOpacity=".5" /></linearGradient>
        </defs>
        {FB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 3 ${f.l} 0`} stroke="#8a744a" strokeWidth={2} fill="none" opacity={f.o * 1.6} />)}
        <circle cx={1450} cy={270} r={128} fill="#c23a30" opacity={0.18} /><circle cx={1450} cy={270} r={120} fill="none" stroke="#c23a30" strokeWidth={5} opacity={0.22} />
        <path d="M760 900C900 860 1000 600 1060 590C1120 580 1140 580 1190 520C1290 420 1350 560 1450 560S1640 440 1760 560S1880 640 1960 620V900H760Z" fill="url(#w61m)" opacity={0.42} /><path d="M960 980C1060 940 1160 780 1240 750C1300 735 1360 745 1450 690S1720 720 1960 660V980H960Z" fill="url(#w61m)" opacity={0.6} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={1300 + i * 220 + 90 * wave(t, 1, i * 0.3)} cy={800 + i * 26} rx={360} ry={30} fill="#f7f0df" opacity={0.6} />)}
        <path d="M-20 1000C160 930 300 940 430 918S700 930 860 962S1080 1010 1420 1090H-20Z" fill="#2c302c" opacity={0.75} /><path d="M-20 1040C240 970 560 960 900 1030Q1040 1060 1160 1100H-20Z" fill="#151716" opacity={0.8} /><path d="M60 990q120 -40 260 -46M600 938q110 6 200 30" stroke="#f0e8d6" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.35} />
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#2c302c" opacity={s.o * 0.5} />)}
        {leaf(12, 0.95, 200)}{leaf(19, -1.05, 220)}{leaf(6, -0.8, 150)}
        <path d={stroke((u) => 13 - 7 * u + 2 * Math.sin(u * 30))} fill="#1f2321" opacity={0.9} /><path d={stroke((u) => 3 - 1.5 * u, -3)} fill="#8a918c" opacity={0.6} />
        <g transform={`translate(${fx} ${fy}) rotate(${(ha * 180) / Math.PI})`}>
          {PT.map((p, i) => { const g = Math.max(0, Math.min(1, (k * 1.35 - p.s * 0.8) / 0.4)), dr = 1 - 0.42 * k, fold = p.a + Math.sin(p.a) * 0.5 * k; return <path key={i} transform={`rotate(${(fold * 180) / Math.PI + 4 * wave(t, 3, p.s)}) scale(${(1 - g) * (1 - 0.35 * k)} ${(1 - g) * dr})`} d={`M0 -46C${-p.w * 1.2} ${-p.l * 0.5} ${-p.w * 0.8} ${-p.l * 1.05} 0 ${-p.l - 40}C${p.w * 0.9} ${-p.l} ${p.w * 1.1} ${-p.l * 0.5} 0 -46Z`} fill="url(#w61p)" stroke="#7d1a1a" strokeWidth={3} strokeOpacity={0.4} />; })}
          <circle r={70} fill="#2a1c08" opacity={0.3} cx={5} cy={7} /><circle r={68} fill="#c9973a" /><circle r={68} fill="none" stroke="#5f430f" strokeWidth={9} /><circle r={52} fill="none" stroke="#5f430f" strokeWidth={4} opacity={0.7} /><rect x={-19} y={-19} width={38} height={38} fill="#f0e4c8" stroke="#5f430f" strokeWidth={7} />{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90})`} d="M-9 -36h18" stroke="#5f430f" strokeWidth={6} strokeLinecap="round" />)}<path d="M-50 -30A58 58 0 0 1 -18 -56" stroke="#f5dc9a" strokeWidth={8} strokeLinecap="round" fill="none" />
        </g>
        {FALL.map((f, i) => { const u = (t * 1 + f.p) % 1, sx = st[34][0] + f.x, sy = st[34][1] + 60, x = sx + 90 * Math.sin(u * 7 + f.w * 6) + u * 210, y = sy + (930 - sy) * u; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 420 + f.w * 360}) scale(${f.s * Math.min(1, u * 8, (1 - u) * 8)} ${f.s * Math.min(1, u * 8, (1 - u) * 8) * (0.5 + 0.5 * Math.abs(Math.cos(u * 9)))})`} d="M0 60C-46 20 -34 -50 0 -76C36 -48 44 16 0 60Z" fill="#c23a30" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
