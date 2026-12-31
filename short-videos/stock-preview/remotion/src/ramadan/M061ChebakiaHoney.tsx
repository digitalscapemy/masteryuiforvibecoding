import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro chebakia Maghribi: madu dituang, menyaluti kelopak dan menitis dari jaring dawai. */
const CX = 640, CY = 520;
const SES = (() => { const r = mulberry32(13); return Array.from({length: 84}, (_, n) => {
  if (n < 20) { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 80, y: -26 + Math.sin(a) * d * 46, r: r() * 180}; }
  const ly = n % 3 ? 1 : 0, L = 385 - ly * 95, w = 52 - ly * 8, a = ((Math.floor(r() * 8) + ly * 0.5) / 8) * TAU + 0.1, f = 0.15 + r() * 0.7, g = 1 - f, s = r() > 0.5 ? 1 : -1;
  const d = g * g * g * 20 + 3 * g * g * f * L * 0.45 + 3 * g * f * f * L * 0.95 + f * f * f * L, m = s * (g * g * g * w * 0.5 + 3 * g * g * f * w * 1.9 + 3 * g * f * f * w * 1.5) + (r() - 0.5) * 22;
  return {x: Math.cos(a) * d - Math.sin(a) * m, y: (Math.sin(a) * d + Math.cos(a) * m) * 0.72 - ly * 34 + 16, r: r() * 180}; }); })();
const DR = [[-330, 0.02, 1.1], [-214, 0.55, 0.8], [-96, 0.3, 1.25], [36, 0.78, 0.9], [150, 0.14, 1.15], [262, 0.62, 0.95], [352, 0.4, 0.75]];
const petal = (a: number, L: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), q = (d: number, n: number) => `${(c * d - s * n).toFixed(1)} ${((s * d + c * n) * 0.72).toFixed(1)}`; return `M${q(20, -w * 0.5)}C${q(L * 0.45, -w * 1.9)} ${q(L * 0.95, -w * 1.5)} ${q(L, 0)}C${q(L * 0.95, w * 1.5)} ${q(L * 0.45, w * 1.9)} ${q(20, w * 0.5)}`; };

export const M061ChebakiaHoney: React.FC = () => {
  const t = useT();
  const sw = (y: number) => wave(t, 2, y / 900) * 7;
  let L = '', R = '';
  for (let y = -20; y <= 470; y += 14) { const w = 21 - y * 0.014 + wave(t, 4, -y / 260) * 3.4; L += `${L ? 'L' : 'M'}${CX + sw(y) - w} ${y}`; R = `L${CX + sw(y) + w} ${y}` + R; }
  return (
    <AbsoluteFill style={{background: '#f6d9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.4" r="0.9"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.5" stopColor="#f8cf83" /><stop offset="1" stopColor="#d98a35" /></radialGradient>
          <linearGradient id="ho" x1="0" x2="1"><stop offset="0" stopColor="#a34b04" /><stop offset="0.25" stopColor="#f09a16" /><stop offset="0.45" stopColor="#ffe07a" /><stop offset="0.65" stopColor="#ee9410" /><stop offset="1" stopColor="#8f3d02" /></linearGradient>
          <radialGradient id="dr" cx="0.38" cy="0.4" r="0.75"><stop offset="0" stopColor="#ffd35c" /><stop offset="0.6" stopColor="#e88a0e" /><stop offset="1" stopColor="#8f3d02" /></radialGradient>
          <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6a520" /><stop offset="1" stopColor="#a44e06" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#6b2c04" stopOpacity="0.55" /><stop offset="1" stopColor="#6b2c04" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1500, 260, 190], [1750, 620, 260], [1260, 130, 110], [1480, 860, 150], [90, 150, 130]].map((b, i) => <circle key={i} cx={b[0]} cy={b[1] + wave(t, 1, i * 0.2) * 14} r={b[2]} fill="#fff6d8" opacity={0.2} />)}
        {/* kolam madu */}
        <path d={`M0 978C300 ${960 + wave(t, 1) * 4} 700 ${986 + wave(t, 1, 0.4) * 4} 1920 968V1080H0Z`} fill="url(#pool)" /><path d={`M0 978C300 ${960 + wave(t, 1) * 4} 700 ${986 + wave(t, 1, 0.4) * 4} 1920 968`} stroke="#ffe9a0" strokeWidth={5} fill="none" opacity={0.8} />
        {DR.map((d, i) => { const p = (((t * 1 + d[1]) % 1) + 0.0), q = (p - 0.92 + 1) % 1; return q < 0.4 ? <ellipse key={i} cx={CX + d[0]} cy={1000} rx={20 + q * 330} ry={5 + q * 42} fill="none" stroke="#ffe08a" strokeWidth={5 * (1 - q / 0.4)} opacity={1 - q / 0.4} /> : null; })}
        {/* jaring dawai belakang */}
        {[690, 770, 846].map((y, i) => <rect key={i} x={0} y={y} width={W} height={7 + i * 2} fill="#7d6a58" opacity={0.5 + i * 0.2} />)}
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M${CX + (i - 8) * 130} 690L${CX + (i - 8) * 176} 850`} stroke="#8d7a66" strokeWidth={7} />)}
        <ellipse cx={CX + 24} cy={CY + 214} rx={470} ry={96} fill="url(#sh)" />
        {/* chebakia */}
        <g transform={`translate(${CX} ${CY + 40})`}>
          {[0, 1].map((ly) => Array.from({length: 8}, (_, i) => { const a = ((i + ly * 0.5) / 8) * TAU + 0.1, d = petal(a, 385 - ly * 95, 52 - ly * 8); return <g key={`${ly}${i}`} transform={`translate(0 ${-ly * 34})`}>
            <path d={d} transform="translate(5 26)" stroke="#5c2604" strokeWidth={48} fill="none" strokeLinecap="round" opacity={0.85} />
            <path d={d} stroke="#a4560f" strokeWidth={47} fill="none" strokeLinecap="round" /><path d={d} transform="translate(-1 -5)" stroke="#d98420" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={d} transform="translate(-3 -11)" stroke="#ffbf52" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
            <path d={d} transform="translate(-4 -14)" stroke="#fffbe0" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="0.09 0.91" strokeDashoffset={-((t * 1 + i * 0.13) % 1)} opacity={0.95} />
          </g>; }))}
          <ellipse cx={0} cy={-46} rx={104} ry={70} fill="#8f3d02" /><ellipse cx={0} cy={-52} rx={96} ry={60} fill="url(#dr)" />
          {[0, 1, 2].map((i) => { const p = (t * 3 + i / 3) % 1; return <ellipse key={i} cx={sw(470)} cy={-54} rx={20 + p * 72} ry={11 + p * 44} fill="none" stroke="#fff0a8" strokeWidth={5} opacity={(1 - p) * 0.8} />; })}
          {SES.map((s, i) => <ellipse key={i} rx={9} ry={5} transform={`translate(${s.x} ${s.y - 24}) rotate(${s.r})`} fill="#fff4d0" stroke="#b9782a" strokeWidth={1.4} />)}
        </g>
        {/* titisan */}
        {DR.map((d, i) => { const p = (t + d[1]) % 1, x = CX + d[0], y0 = 850, s = d[2]; const g = Math.min(1, p / 0.7), fall = Math.max(0, (p - 0.7) / 0.22), len = 26 + g * g * 46 * s; const back = p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.18) : 0;
          return <g key={i}>
            <path d={p <= 0.7 ? `M${x - 26} ${y0}C${x - 16} ${y0 + 16} ${x - 7 - 8 * (1 - g)} ${y0 + len * 0.5} ${x - 15 * s} ${y0 + len}A${15 * s} ${17 * s} 0 0 0 ${x + 15 * s} ${y0 + len}C${x + 7 + 8 * (1 - g)} ${y0 + len * 0.5} ${x + 16} ${y0 + 16} ${x + 26} ${y0}Z` : `M${x - 26} ${y0}Q${x - 5} ${y0 + 12} ${x} ${y0 + 26 + back * 34 * s}Q${x + 5} ${y0 + 12} ${x + 26} ${y0}Z`} fill="url(#ho)" />
            {fall > 0 && fall < 1 && <g transform={`translate(${x} ${y0 + len + fall * fall * (985 - y0 - len)})`}><path d={`M0 ${-40 * s}C${10 * s} ${-14 * s} ${18 * s} 0 ${16 * s} ${8 * s}A${16 * s} ${17 * s} 0 0 1 ${-16 * s} ${8 * s}C${-18 * s} 0 ${-10 * s} ${-14 * s} 0 ${-40 * s}Z`} fill="url(#dr)" /><ellipse cx={-5} cy={2} rx={4} ry={7} fill="#fff8d8" /></g>}
            {p <= 0.7 && <ellipse cx={x - 5 * s} cy={y0 + len} rx={4} ry={8} fill="#fff8d8" />}
          </g>; })}
        <path d={L + R + 'Z'} fill="url(#ho)" /><path d={`M${CX - 6 + sw(0)} -20C${CX - 8 + sw(150)} 150 ${CX - 6 + sw(300)} 300 ${CX - 5 + sw(440)} 450`} stroke="#fffbe0" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
