import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelayan dalam gelembung kaca iridesen; jarum logam menekan kulitnya lalu membengkok dan berpaling. */
const X = 690, Y = 520, RD = 345, ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const ND = [{a: -28, h: 0.12}, {a: 32, h: 0.45}, {a: -156, h: 0.62}, {a: 158, h: 0.28}, {a: -82, h: 0.82}];

export const Y290BubbleServer: React.FC = () => {
  const t = (useT() + 0.13) % 1;
  const nd = ND.map((n) => { let d = t - n.h; d -= Math.round(d); const press = ss((d + 0.09) / 0.09) * (1 - ss((d - 0.05) / 0.09)), gap = 150 * (1 - ss((d + 0.13) / 0.12)) + 150 * ss((d - 0.07) / 0.14), ring = d > 0.05 && d < 0.3 ? Math.exp(-(d - 0.05) * 22) * Math.sin((d - 0.05) * 130) : 0; return {...n, press, gap, ring}; });
  const rad = (a: number) => { let r = RD + 5 * Math.sin(3 * a + TAU * t) + 4 * Math.sin(5 * a - TAU * 2 * t); for (const n of nd) { let q = a - (n.a * Math.PI) / 180; q = Math.atan2(Math.sin(q), Math.cos(q)); r -= Math.exp(-((q / 0.27) ** 2)) * (46 * n.press + 12 * n.ring) - Math.exp(-((q / 0.62) ** 2)) * 9 * n.press; } return r; };
  const ring = (k: number, dx = 0, dy = 0) => 'M' + Array.from({length: 144}, (_, i) => { const a = (i / 144) * TAU, r = rad(a) * k; return `${(X + dx + Math.cos(a) * r).toFixed(1)} ${(Y + dy + Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
  const arc = (a0: number, a1: number, k: number) => 'M' + Array.from({length: 40}, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 39) * Math.PI) / 180, r = rad(a) * k; return `${(X + Math.cos(a) * r).toFixed(1)} ${(Y + Math.sin(a) * r).toFixed(1)}`; }).join('L');
  const D = ring(1), bob = 9 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#ece6fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fdf0f7" /><stop offset="0.5" stopColor="#e9e6fd" /><stop offset="1" stopColor="#cfe6fb" /></linearGradient>
          <linearGradient id="ir" gradientUnits="userSpaceOnUse" x1={X - 340} y1={Y - 340} x2={X + 340} y2={Y + 340} gradientTransform={`rotate(${t * 360} ${X} ${Y})`}><stop offset="0" stopColor="#ff9ed6" /><stop offset="0.22" stopColor="#b79bff" /><stop offset="0.45" stopColor="#6fd6ff" /><stop offset="0.65" stopColor="#8dffd8" /><stop offset="0.82" stopColor="#ffe59a" /><stop offset="1" stopColor="#ff9ed6" /></linearGradient>
          <radialGradient id="bd" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r={RD + 10}><stop offset="0.5" stopColor="#fff" stopOpacity="0.02" /><stop offset="0.84" stopColor="#c3b1ff" stopOpacity="0.2" /><stop offset="0.96" stopColor="#8fdcff" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9ed6" stopOpacity="0.55" /></radialGradient>
          <linearGradient id="nl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f4f6fb" /><stop offset="0.35" stopColor="#aab2c6" /><stop offset="0.7" stopColor="#5a6380" /><stop offset="1" stopColor="#8f98b2" /></linearGradient>
          <linearGradient id="sv" x1="0" x2="1"><stop offset="0" stopColor="#5b57c9" /><stop offset="0.3" stopColor="#827df0" /><stop offset="1" stopColor="#3f3b9e" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a4fa8" stopOpacity="0.42" /><stop offset="1" stopColor="#5a4fa8" stopOpacity="0" /></radialGradient><radialGradient id="ca"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#9fe8ff" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9ed6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850Q960 790 1920 850V1080H0Z" fill="#fff" opacity={0.35} />
        <ellipse cx={X} cy={960} rx={390} ry={52} fill="url(#sh)" /><ellipse cx={X + 40} cy={962} rx={210 + 14 * wave(t, 2)} ry={22} fill="url(#ca)" />
        {/* gelembung kecil */}
        {[[1400, 260, 46, 0], [1620, 640, 30, 0.3], [1300, 820, 22, 0.6], [1760, 330, 18, 0.8], [150, 820, 34, 0.5], [210, 180, 24, 0.15]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x + 12 * wave(t, 1, p + 0.25)} ${y + 22 * wave(t, 1, p)})`}><circle r={r} fill="#fff" fillOpacity={0.18} stroke="#b79bff" strokeWidth={2.5} strokeOpacity={0.7} /><path d={`M${-r * 0.72} ${-r * 0.1}A${r * 0.74} ${r * 0.74} 0 0 1 ${-r * 0.05} ${-r * 0.73}`} stroke="#fff" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" /><circle cx={r * 0.45} cy={r * 0.45} r={r * 0.1} fill="#fff" /></g>)}
        {/* pelayan */}
        <g transform={`translate(${X} ${Y + bob})`}><ellipse cy={196} rx={150} ry={26} fill="#5a4fa8" opacity={0.2} />{[2, 1, 0].map((i) => <g key={i} transform={`translate(0 ${-116 + i * 104})`}><path d="M-134 -26V40A134 38 0 0 0 134 40V-26Z" fill="url(#sv)" /><ellipse cy={-26} rx={134} ry={38} fill="#a5a1ff" /><ellipse cy={-27} rx={112} ry={29} fill="#8e89f5" /><path d="M-88 34Q-58 46 -16 48" stroke="#d8d6ff" strokeWidth={8} fill="none" strokeLinecap="round" />{[36, 66, 94].map((x, j) => <circle key={x} cx={x} cy={46 - (x / 134) ** 2 * 18} r={8} fill={j === 2 ? '#ffe59a' : '#8dffd8'} opacity={0.6 + 0.4 * wave(t, 3, i * 0.23 + j * 0.3)} />)}</g>)}</g>
        {/* kulit gelembung */}
        <path d={D} fill="url(#bd)" /><path d={D} fill="url(#ir)" opacity={0.17} />
        <path d={ring(0.975)} fill="none" stroke="url(#ir)" strokeWidth={15} opacity={0.42} /><path d={D} fill="none" stroke="url(#ir)" strokeWidth={6} /><path d={ring(0.94)} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.45} />
        <path d={arc(196, 252, 0.87)} fill="none" stroke="#fff" strokeWidth={25} strokeLinecap="round" opacity={0.85} /><path d={arc(262, 269, 0.87)} fill="none" stroke="#fff" strokeWidth={21} strokeLinecap="round" opacity={0.8} /><path d={arc(20, 74, 0.88)} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        {/* jarum */}
        {nd.map((n, i) => { const tip = rad((n.a * Math.PI) / 180) + 3 + n.gap, b = n.press * 62 * (i % 2 ? 1 : -1), L = 310; const c = (u: number, w: number, s: number) => { const x = tip + u * L, y = b * Math.sin(Math.PI * Math.min(1, u * 1.25)) * (1 - u * 0.2); return `${x.toFixed(1)} ${(y + w * s).toFixed(1)}`; }; const up = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]; const w = (u: number) => 1 + 9 * Math.min(1, u * 1.6); return <g key={i} transform={`translate(${X} ${Y}) rotate(${n.a})`}><path d={'M' + up.map((u) => c(u, w(u), -1)).join('L') + 'L' + up.slice().reverse().map((u) => c(u, w(u), 1)).join('L') + 'Z'} fill="url(#nl)" stroke="#48506c" strokeWidth={1.5} /><path d={`M${tip + L - 4} -15H${tip + L + 26}V15H${tip + L - 4}Z`} fill="#e8475f" /><circle cx={tip + L + 32} r={26} fill="#e8475f" /><circle cx={tip + L + 25} cy={-9} r={7} fill="#fff" opacity={0.7} />{n.press > 0.3 ? [-1, 1].map((s) => <path key={s} d={`M${tip + 8} ${s * 26}Q${tip + 34} ${s * 54} ${tip + 20} ${s * 84}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={(n.press - 0.3) * 1.3} />) : null}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
