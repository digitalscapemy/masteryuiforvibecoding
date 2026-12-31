import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanglung kertas lipat: setiap satu mengembang dan mengecut seperti akordion, cahaya lilin menembusi lipatan. */
const sm = (v: number) => v * v * (3 - 2 * v);
const LN = [
  {x: 900, y: 150, r: 128, h: 330, n: 11, p: 0.62, c: ['#ff9a3c', '#ffd08a', '#c9541c'], sh: 0}, {x: 1260, y: 90, r: 178, h: 520, n: 15, p: 0, c: ['#ff5f8a', '#ffc0d2', '#b32556'], sh: 1}, {x: 1640, y: 170, r: 136, h: 390, n: 13, p: 0.33, c: ['#29b9a8', '#a5f2e4', '#0f6f70'], sh: 2},
];
const ST = (() => { const r = mulberry32(9); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 700, s: 0.8 + r() * 2.4, p: r(), k: 1 + Math.floor(r() * 3)})); })();
const prof = (v: number, s: number) => s === 0 ? 0.52 + 0.48 * Math.sin(Math.PI * v) ** 0.7 : s === 1 ? 0.42 + 0.58 * Math.sin(Math.PI * v) ** 0.62 : 0.62 + 0.3 * Math.sin(Math.PI * v * 2 - Math.PI / 2) ** 2 + 0.08;

export const M193AccordionLantern: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1b1440'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15103a" /><stop offset="0.6" stopColor="#3a2166" /><stop offset="1" stopColor="#7a3a72" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffdf9a" stopOpacity="0.6" /><stop offset="0.4" stopColor="#ff9a5a" stopOpacity="0.2" /><stop offset="1" stopColor="#ff9a5a" stopOpacity="0" /></radialGradient>
          <radialGradient id="in"><stop offset="0" stopColor="#fff7cf" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffe08a" stopOpacity="0.45" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0b0520" stopOpacity="0.5" /><stop offset="0.35" stopColor="#0b0520" stopOpacity="0" /><stop offset="0.7" stopColor="#0b0520" stopOpacity="0" /><stop offset="1" stopColor="#0b0520" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4f3c" /><stop offset="1" stopColor="#3c1c26" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff2cf" opacity={0.45 + 0.35 * wave(t, s.k, s.p)} />)}
        {/* rumah kampung siluet */}
        <path d="M0 900C200 860 420 880 700 890S1400 860 1920 900V1080H0Z" fill="#24123f" /><g fill="#1a0c30"><path d="M90 900V800H70L230 690L390 800H370V900ZM470 910V830H452L560 752L668 830H650V910Z" /><path d="M110 900V950H124V900ZM336 900V950H350V900ZM486 910V950H498V910ZM622 910V950H634V910Z" /></g><path d="M160 830H200V876H160ZM258 830H298V876H258ZM542 850H578V886H542Z" fill="#ffc45e" opacity={0.85 + 0.1 * wave(t, 3)} /><path d="M0 980H1920V1080H0Z" fill="#160a29" />
        {/* alang beranda */}
        <rect y={24} width={W} height={44} fill="url(#wd)" /><path d={`M0 28H${W}`} stroke="#d98a62" strokeWidth={4} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 80} 68h80l-20 26c-10 12 -30 12 -40 0Z`} fill="#4a2430" stroke="#8a4f3c" strokeWidth={3} />)}
        {LN.map((l, k) => { const e = sm(0.5 + 0.5 * Math.cos(TAU * (t - l.p))), h = l.h * (0.2 + 0.8 * e), bulge = 1.06 - 0.06 * e, sw = wave(t, 1, l.p) * 2.4, fl = 0.92 + 0.08 * wave(t, 5, k / 3); const pts: number[][] = []; for (let i = 0; i <= l.n * 2; i++) { const v = i / (l.n * 2), r = l.r * prof(v, l.sh) * bulge * (i % 2 ? 1.09 : 0.95); pts.push([r, v * h]); } return (
          <g key={k} transform={`translate(${l.x} 60) rotate(${sw})`}>
            <path d={`M0 0V${l.y - 30}`} stroke="#ffe0b0" strokeWidth={4} /><circle cy={l.y - 34} r={11} fill="none" stroke="#ffd27a" strokeWidth={5} />
            <g transform={`translate(0 ${l.y})`}>
              <circle cy={h / 2} r={l.r * 2.7} fill="url(#gl)" opacity={fl} />
              {pts.slice(0, -1).map(([r, y], i) => { const [r2, y2] = pts[i + 1], dn = i % 2 === 0, b = 0.075; return <g key={i}><path d={`M${-r} ${y}A${r} ${r * b} 0 0 0 ${r} ${y}L${r2} ${y2}A${r2} ${r2 * b} 0 0 1 ${-r2} ${y2}Z`} fill={dn ? l.c[1] : l.c[0]} /><path d={`M${-r} ${y}A${r} ${r * b} 0 0 0 ${r} ${y}L${r2} ${y2}A${r2} ${r2 * b} 0 0 1 ${-r2} ${y2}Z`} fill={dn ? l.c[0] : l.c[2]} opacity={dn ? 0.35 : 0.35} />{[-0.66, -0.33, 0, 0.33, 0.66].map((q, m) => (i + m * 2) % 6 < 2 ? <path key={m} d={`M${(q - 0.09) * r} ${y + r * b * 0.9}L${(q + 0.09) * r} ${y + r * b * 0.9}L${(q + 0.09) * r2} ${y2 + r2 * b * 0.9}L${(q - 0.09) * r2} ${y2 + r2 * b * 0.9}Z`} fill={dn ? '#fff6dc' : '#ffe0a0'} opacity={0.75} /> : null)}<path d={`M${-r2} ${y2}A${r2} ${r2 * b} 0 0 0 ${r2} ${y2}`} stroke={dn ? '#fff4d8' : l.c[2]} strokeWidth={dn ? 3 : 2.4} strokeOpacity={dn ? 0.65 : 0.75} fill="none" /></g>; })}
              <ellipse cy={h * 0.56} rx={l.r * 0.82} ry={Math.max(24, h * 0.46)} fill="url(#in)" opacity={0.72 * fl} style={{mixBlendMode: 'soft-light'}} /><ellipse cy={h * 0.6} rx={l.r * 0.5} ry={Math.max(16, h * 0.3)} fill="url(#in)" opacity={0.55 * fl} />
              <rect x={-l.r * 1.15} y={-6} width={l.r * 2.3} height={h + 22} fill="url(#rd)" opacity={0} />
              {[[-10, 0], [h, 1]].map(([y, b]) => { const r = pts[b ? pts.length - 1 : 0][0] * 1.02; return <g key={b} transform={`translate(0 ${y})`}><path d={`M${-r} 0V12A${r} ${r * 0.1} 0 0 0 ${r} 12V0A${r} ${r * 0.1} 0 0 ${b ? 0 : 1} ${-r} 0Z`} fill={l.c[2]} /><path d={`M${-r} 6A${r} ${r * 0.1} 0 0 0 ${r} 6`} stroke="#ffd27a" strokeWidth={5} fill="none" /></g>; })}
              <g transform={`translate(0 ${h + 20}) rotate(${-sw * 1.8 + wave(t, 2, k / 3) * 3})`}><path d="M0 0V30" stroke="#ffd27a" strokeWidth={5} /><circle cy={34} r={11} fill="#ffd27a" />{[-3, -2, -1, 0, 1, 2, 3].map((q) => <path key={q} d={`M0 40Q${q * 6} 70 ${q * 6.5} 112`} stroke={q % 2 ? l.c[0] : l.c[1]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
            </g>
          </g>); })}
      </svg>
    </AbsoluteFill>
  );
};
