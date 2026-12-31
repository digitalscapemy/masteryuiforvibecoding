import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas sinki porselin: syiling berpusar mengikut air dan hilang ke dalam saluran krom. */
const r = mulberry32(156), CX = 1160, CY = 560;
const CO = Array.from({length: 34}, (_, i) => ({p: i / 34, a: i * 2.399, k: 1, s: 0.85 + r() * 0.3, sp: r() * 360}));
const SW = Array.from({length: 26}, (_, i) => ({a: i * 0.2417 * TAU, R: 120 + r() * 300, l: 0.5 + r() * 1.1, w: 3 + r() * 7, o: 0.25 + r() * 0.5, n: 1 + Math.floor(r() * 2)}));
const TI = Array.from({length: 12 * 7}, (_, i) => ({x: (i % 12) * 164, y: Math.floor(i / 12) * 164, l: r()}));
export const W056SinkDrain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5f8f9c'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w56b" cx=".5" cy=".52" r=".52"><stop offset="0" stopColor="#c9d6da" /><stop offset=".45" stopColor="#e4ebee" /><stop offset=".85" stopColor="#ffffff" /><stop offset="1" stopColor="#d3dde1" /></radialGradient>
          <radialGradient id="w56w"><stop offset="0" stopColor="#2f7fa0" stopOpacity=".85" /><stop offset=".5" stopColor="#6fc0d6" stopOpacity=".55" /><stop offset="1" stopColor="#bfe9f2" stopOpacity=".12" /></radialGradient>
          <linearGradient id="w56c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".35" stopColor="#9fb0b8" /><stop offset=".55" stopColor="#eef4f6" /><stop offset="1" stopColor="#5e7078" /></linearGradient>
          <linearGradient id="w56g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a8" /><stop offset=".45" stopColor="#f0b83c" /><stop offset="1" stopColor="#9a5f12" /></linearGradient>
          <radialGradient id="w56h"><stop offset="0" stopColor="#02080b" /><stop offset=".8" stopColor="#0c1c24" /><stop offset="1" stopColor="#2a434f" /></radialGradient>
        </defs>
        {TI.map((q, i) => <g key={i}><rect x={q.x + 4} y={q.y + 4} width={156} height={156} rx={8} fill={`hsl(191 27% ${46 + q.l * 7}%)`} /><path d={`M${q.x + 14} ${q.y + 18}h50`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.25} /></g>)}
        <rect x={CX - 640} y={58} width={1290} height={980} rx={190} fill="#1f3f4a" opacity={0.35} transform="translate(16 26)" /><rect x={CX - 640} y={48} width={1290} height={980} rx={190} fill="#f7fafb" /><rect x={CX - 622} y={64} width={1254} height={946} rx={176} fill="none" stroke="#c3d0d6" strokeWidth={5} />
        <ellipse cx={CX} cy={CY + 6} rx={560} ry={432} fill="#b4c3ca" /><ellipse cx={CX} cy={CY} rx={552} ry={424} fill="url(#w56b)" /><path d={`M${CX - 480} ${CY - 130}A500 385 0 0 1 ${CX - 170} ${CY - 368}`} stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" />
        <ellipse cx={CX} cy={CY} rx={440} ry={338} fill="url(#w56w)" />
        {SW.map((s, i) => { const a0 = s.a + t * TAU * s.n, n = 20; return <path key={i} d={'M' + Array.from({length: n + 1}, (_, k) => { const u = k / n, a = a0 + u * s.l, R = s.R * (1 - u * 0.34 * s.l); return `${(CX + R * Math.cos(a)).toFixed(1)} ${(CY + R * 0.77 * Math.sin(a)).toFixed(1)}`; }).join('L')} fill="none" stroke="#fff" strokeWidth={s.w} strokeLinecap="round" opacity={s.o * (0.8 + 0.2 * wave(t, 2, i * 0.1))} />; })}
        <ellipse cx={CX} cy={CY} rx={98} ry={84} fill="#8c9ca4" /><ellipse cx={CX} cy={CY - 2} rx={92} ry={78} fill="url(#w56c)" /><ellipse cx={CX} cy={CY + 2} rx={66} ry={55} fill="url(#w56h)" />
        {CO.map((c, i) => { const u = (t + c.p) % 1, R = 455 * (1 - u) ** 0.72 * (1 - u * 0.02), a = c.a + 9.5 * u ** 1.6 + 1.6 * u, x = CX + R * Math.cos(a), y = CY + R * 0.77 * Math.sin(a), s = c.s * Math.min(1, u * 14) * (R < 62 ? Math.max(0, R / 62) ** 0.6 : 1); return {i, u, x, y, s, R, rot: c.sp + u * 900}; }).sort((a, b) => b.R - a.R).map((c) => <g key={c.i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}><ellipse cx={8} cy={13} rx={43} ry={38} fill="#1f4757" opacity={c.R < 62 ? 0 : 0.35} /><circle r={42} fill="#8f5a12" cy={4} /><circle r={42} fill="url(#w56g)" /><g transform={`rotate(${c.rot})`}><circle r={30} fill="none" stroke="#9a5f12" strokeWidth={5} /><path d="M0 -19L17 10H-17Z" fill="#c98a24" stroke="#8f5a12" strokeWidth={4} strokeLinejoin="round" /></g><path d="M-30 -14A33 33 0 0 1 -10 -32" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" fill="none" />{c.R < 74 && <circle r={43} fill="#02080b" opacity={0.75 * (1 - c.R / 74)} />}</g>)}
        <g transform={`translate(${CX} 90)`}><ellipse cx={14} cy={40} rx={120} ry={58} fill="#1f3f4a" opacity={0.25} /><rect x={-110} y={-60} width={220} height={92} rx={46} fill="url(#w56c)" /><path d="M-38 10H38L30 250a30 30 0 0 1 -60 0Z" fill="#1f3f4a" opacity={0.22} transform="translate(20 22)" /><path d="M-38 10H38L30 250a30 30 0 0 1 -60 0Z" fill="url(#w56c)" /><path d="M-14 24L-12 236" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 190} 0)`}><circle r={52} cx={8} cy={14} fill="#1f3f4a" opacity={0.25} /><circle r={50} fill="url(#w56c)" /><path d="M-34 0H34M0 -34V34" stroke="#7d9099" strokeWidth={15} strokeLinecap="round" /><circle r={13} fill={s < 0 ? '#d9534a' : '#3f8fd0'} /></g>)}</g>
        {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1; return <ellipse key={i} cx={CX} cy={356 + u * 30} rx={9 * (1 - u * 0.4)} ry={20} fill="#c9f0f8" opacity={1 - u} />; })}
      </svg>
    </AbsoluteFill>
  );
};
