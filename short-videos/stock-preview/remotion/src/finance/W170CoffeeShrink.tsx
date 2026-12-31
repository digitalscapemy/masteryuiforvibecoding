import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Flatlay atas marmar: lima cawan kopi semakin kecil mengikut lengkung; buih berpusar, wap, biji kopi. */
const r = mulberry32(63), CUPS = [{x: 380, y: 600, s: 1.34}, {x: 780, y: 420, s: 1.02}, {x: 1092, y: 330, s: 0.77}, {x: 1332, y: 300, s: 0.57}, {x: 1512, y: 306, s: 0.41}];
const VEIN = Array.from({length: 12}, () => { let x = r() * W, y = -40, d = `M${x} ${y}`; const s = (r() - 0.3) * 120; while (y < 1120) { x += s * 0.6 + (r() - 0.5) * 130; y += 60 + r() * 80; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return {d, w: 1 + r() ** 3 * 9, o: 0.12 + r() * 0.2}; });
const BEAN = Array.from({length: 40}, () => { const a = r() * 0.9 + 0.1, d = 90 + r() ** 0.7 * 520; return {x: 1800 - Math.cos(a * 1.4) * d + 60, y: 1050 - Math.sin(a * 1.4) * d * 0.7 + 40, a: r() * 360, s: 0.8 + r() * 0.4, c: Math.floor(r() * 3)}; });
const swirl = (R: number, tu: number, o: number) => 'M' + Array.from({length: 70}, (_, i) => { const u = i / 69, a = u * TAU * tu + o, q = R * (0.06 + 0.88 * u); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L');

export const W170CoffeeShrink: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eeebe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".3" cy=".25" r="1"><stop offset="0" stopColor="#fdfcfa" /><stop offset=".6" stopColor="#ece8e2" /><stop offset="1" stopColor="#cbc4ba" /></radialGradient><radialGradient id="cf" cx=".42" cy=".4" r=".7"><stop offset="0" stopColor="#a4683a" /><stop offset=".6" stopColor="#7a4522" /><stop offset="1" stopColor="#3c1d0b" /></radialGradient><radialGradient id="sc" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#f0ece6" /><stop offset="1" stopColor="#cfc8bd" /></radialGradient><radialGradient id="rm" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ddd6cb" /></radialGradient>
          <radialGradient id="sh"><stop offset=".62" stopColor="#4a3420" stopOpacity=".5" /><stop offset="1" stopColor="#4a3420" stopOpacity="0" /></radialGradient><radialGradient id="stm"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{VEIN.map((v, i) => <g key={i}><path d={v.d} stroke="#8f8679" strokeWidth={v.w * 3} fill="none" opacity={v.o * 0.25} strokeLinejoin="round" /><path d={v.d} stroke="#7d7467" strokeWidth={v.w} fill="none" opacity={v.o} strokeLinejoin="round" /></g>)}
        {BEAN.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a}) scale(${b.s})`}><ellipse cx={5} cy={8} rx={36} ry={25} fill="#4a3420" opacity={0.35} /><ellipse rx={35} ry={24} fill={['#5a2f16', '#6e3c1e', '#4a240f'][b.c]} /><path d="M-32 2C-14 -12 10 14 32 -2" stroke="#2a1206" strokeWidth={6} fill="none" /><path d="M-22 -11Q-6 -20 12 -17" stroke="#b0764a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} /></g>)}
        {CUPS.map((c, i) => { const ph = t + i * 0.13, rp = (t * 3 + i * 0.2) % 1, dir = i % 2 ? -1 : 1; return (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
            <circle cx={22} cy={32} r={252} fill="url(#sh)" /><circle r={216} fill="url(#sc)" stroke="#d6cfc4" strokeWidth={2} /><circle r={196} fill="none" stroke="#b8926a" strokeWidth={5} opacity={0.75} /><circle r={150} fill="#8f8170" opacity={0.22} cx={8} cy={12} />
            <g transform={`rotate(${28 - i * 6})`}><path d="M118 -24C190 -44 214 -20 214 0S190 44 118 24V8C160 20 180 14 180 0S160 -20 118 -8Z" fill="#4a3420" opacity={0.25} transform="translate(6 10)" /><path d="M118 -26C190 -46 216 -22 216 0S190 46 118 26V8C160 20 180 14 180 0S160 -20 118 -8Z" fill="url(#rm)" stroke="#cfc8bd" strokeWidth={2} /></g>
            <circle r={136} fill="url(#rm)" stroke="#cfc8bd" strokeWidth={3} /><circle r={119} fill="#b9a690" /><circle r={115} fill="url(#cf)" />
            <g transform={`rotate(${dir * t * 360 * (i === 4 ? 3 : 2)})`} fill="none" strokeLinecap="round"><path d={swirl(108, 1.6, 0)} stroke="#e9c79a" strokeWidth={15} opacity={0.9} /><path d={swirl(104, 1.6, Math.PI)} stroke="#c98f55" strokeWidth={9} opacity={0.75} /><path d={swirl(96, 1.4, 1.4)} stroke="#fbe7c8" strokeWidth={5} opacity={0.85} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k * 1.9) * (40 + k * 11)} cy={Math.sin(k * 1.9) * (40 + k * 11)} r={4 + (k % 3) * 2} fill="#f3d9b0" stroke="#8a5228" strokeWidth={1.5} />)}</g>
            <circle r={18 + rp * 92} fill="none" stroke="#fff" strokeWidth={4 * (1 - rp)} opacity={0.4 * (1 - rp)} /><path d="M-96 -46A106 106 0 0 1 -34 -100" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
            {[0, 1, 2].map((k) => { const u = (ph * 2 + k / 3) % 1; return <ellipse key={k} cx={Math.sin(k * 2.4 + u * 4) * 36} cy={10 - u * 170} rx={42 + u * 46} ry={30 + u * 44} fill="url(#stm)" opacity={0.85 * Math.sin(Math.PI * u)} />; })}
          </g>); })}
        {/* anak panah titik mengecil */}
        {Array.from({length: 15}, (_, i) => { const u = i / 14, x = 470 + u * 1040, y = 960 - Math.sin(u * 1.25) * 400, k = Math.max(0, wave(t, 2, -u)) ** 3; return <circle key={i} cx={x} cy={y} r={(17 - u * 11) * (1 + 0.4 * k)} fill={k > 0.4 ? '#a4582a' : '#c9a784'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
