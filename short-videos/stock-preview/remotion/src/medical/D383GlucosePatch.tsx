import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Grafik pola lapisan: sensor glukosa pada kulit dibelah; filamen dalam cecair interstisial, molekul gula bergerak, gelombang ke telefon. */
const r = mulberry32(383), PX = 640;
const G = Array.from({length: 46}, () => ({y: 640 + r() * 210, p: r(), k: 1 + Math.floor(r() * 2), s: 11 + r() * 7}));
const CE = Array.from({length: 27}, (_, i) => ({x: (i % 9) * 226 + (Math.floor(i / 9) % 2) * 113 - 20, y: 905 + Math.floor(i / 9) * 76, p: r()}));
const lay = (y: number, a: number, s: number, t: number, x0 = PX) => { let d = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 24) d += `L${x} ${(y + a * Math.sin(x / 210 + s) + 0.4 * a * Math.sin(x / 90 + s) + 30 * Math.exp(-(((x - x0) / 190) ** 2)) + 2.5 * wave(t, 1, x / 1920)).toFixed(1)}`; return d + `L${W + 20} ${H + 20}Z`; };
const gl = (t: number, x: number) => 0.5 + 0.26 * Math.sin(TAU * (t * 2 + x * 1.0)) + 0.12 * Math.sin(TAU * (t * 3 + x * 2 + 0.3));

export const D383GlucosePatch: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#dff1fb" /><circle cx={PX} cy={420} r={420} fill="#cbe6f6" />
      {Array.from({length: 12}, (_, i) => Array.from({length: 5}, (_, j) => <circle key={`${i}${j}`} cx={80 + i * 160 + (j % 2) * 80} cy={50 + j * 90} r={5} fill="#fff" />))}
      {/* lapisan kulit */}
      <path d={lay(520, 12, 0, t)} fill="#ffcfae" /><path d={lay(560, 12, 0.3, t)} fill="#ffb68d" /><path d={lay(625, 20, 1.1, t)} fill="#f9927a" /><path d={lay(640, 18, 1.2, t)} fill="#ffa892" /><path d={lay(860, 14, 2.2, t)} fill="#ffd98a" />
      {Array.from({length: 34}, (_, i) => <path key={i} d={`M${i * 58} ${592 + 12 * Math.sin(i)}q14 -14 28 0q-14 14 -28 0Z`} fill="#fff" opacity={0.4} />)}
      {CE.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) scale(${1 + 0.02 * wave(t, 2, c.p)})`}><ellipse rx={106} ry={44} fill="#ffe7b3" stroke="#f0bd5a" strokeWidth={5} /><ellipse cx={62} cy={10} rx={17} ry={11} fill="#f0a53c" /></g>)}
      {/* kapilari */}
      <path d="M-40 800C240 760 420 850 700 812S1280 760 1540 812S1860 790 1980 800" stroke="#c43f4e" strokeWidth={66} fill="none" /><path d="M-40 800C240 760 420 850 700 812S1280 760 1540 812S1860 790 1980 800" stroke="#e8616b" strokeWidth={48} fill="none" /><path d="M-40 800C240 760 420 850 700 812S1280 760 1540 812S1860 790 1980 800" stroke="#ffb3b0" strokeWidth={26} fill="none" strokeDasharray="1 74" strokeLinecap="round" strokeDashoffset={-t * 75 * 8} />
      {/* gula */}
      {G.map((g, i) => { const q = (t * g.k + g.p) % 1, x = -40 + q * (W + 80), y = g.y - 40 + 12 * wave(t, 2, g.p), near = Math.exp(-(((x - PX) / 70) ** 2)); return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 240}) scale(${1 + 0.5 * near})`}><path d={Array.from({length: 6}, (_, k) => `${k ? 'L' : 'M'}${(Math.cos((k * TAU) / 6) * g.s).toFixed(1)} ${(Math.sin((k * TAU) / 6) * g.s).toFixed(1)}`).join('') + 'Z'} fill={near > 0.3 ? '#ffe15a' : '#fff'} stroke="#2f86c9" strokeWidth={4.5} strokeLinejoin="round" /><circle r={g.s * 0.3} fill="#2f86c9" /></g>; })}
      {/* filamen + sensor */}
      <path d={`M${PX} 520V${742}`} stroke="#1c4f7d" strokeWidth={17} strokeLinecap="round" /><path d={`M${PX} 520V${742}`} stroke="#7fd0f5" strokeWidth={8} strokeLinecap="round" strokeDasharray="16 16" strokeDashoffset={t * 32 * 8} />{[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <circle key={k} cx={PX} cy={728} r={18 + 62 * q} fill="none" stroke="#ffe15a" strokeWidth={7 * (1 - q)} opacity={1 - q} />; })}
      <path d={`M${PX - 236} 556Q${PX - 216} 522 ${PX - 160} 520H${PX + 160}Q${PX + 216} 522 ${PX + 236} 556Q${PX} 574 ${PX - 236} 556Z`} fill="#f3f7fa" /><path d={`M${PX - 156} 524Q${PX - 152} 424 ${PX - 80} 412H${PX + 80}Q${PX + 152} 424 ${PX + 156} 524Q${PX} 540 ${PX - 156} 524Z`} fill="#fff" /><path d={`M${PX + 20} 412H${PX + 80}Q${PX + 152} 424 ${PX + 156} 524Q${PX + 100} 532 ${PX + 40} 534Q${PX + 60} 470 ${PX + 20} 412Z`} fill="#cfe0ec" /><circle cx={PX} cy={462} r={17} fill="#2f86c9" /><circle cx={PX} cy={462} r={9} fill="#bff0ff" opacity={0.5 + 0.5 * wave(t, 4)} />
      {/* gelombang */}
      {[0, 1, 2, 3].map((k) => { const q = (t * 3 + k / 4) % 1, x = PX + 190 + q * 480; return <path key={k} d={`M${x} ${330 - 46 - 40 * q}Q${x + 44 + 20 * q} ${330} ${x} ${330 + 46 + 40 * q}`} stroke="#2f86c9" strokeWidth={13} strokeLinecap="round" fill="none" opacity={Math.sin(Math.PI * q)} />; })}
      {/* telefon */}
      <g transform={`translate(1480 270) rotate(${7 + 1.5 * wave(t, 1)})`}><rect x={-118} y={-216} width={260} height={470} rx={44} fill="#1c4f7d" opacity={0.25} transform="translate(12 16)" /><rect x={-130} y={-226} width={260} height={470} rx={44} fill="#1c4f7d" /><rect x={-114} y={-210} width={228} height={438} rx={32} fill="#fff" /><rect x={-34} y={-200} width={68} height={14} rx={7} fill="#1c4f7d" />
        <rect x={-96} y={-40} width={192} height={62} fill="#d6f3df" /><path d={Array.from({length: 39}, (_, i) => `${i ? 'L' : 'M'}${-96 + i * 5} ${(60 - 150 * gl(t, i / 38)).toFixed(1)}`).join('')} stroke="#ff8a5c" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={94} cy={60 - 150 * gl(t, 1)} r={13} fill="#ff8a5c" stroke="#fff" strokeWidth={5} />
        <circle cx={-52} cy={-136} r={32} fill="none" stroke="#e3eef5" strokeWidth={14} /><circle cx={-52} cy={-136} r={32} fill="none" stroke="#2fb87a" strokeWidth={14} strokeDasharray={`${201 * gl(t, 1)} 201`} strokeLinecap="round" transform="rotate(-90 -52 -136)" /><rect x={4} y={-156} width={84} height={14} rx={7} fill="#2f86c9" /><rect x={4} y={-130} width={56} height={12} rx={6} fill="#cfe0ec" />{[0, 1, 2].map((k) => <rect key={k} x={-96 + k * 68} y={110} width={56} height={84} rx={16} fill={['#ffe1d2', '#dff1fb', '#fff0c9'][k]} />)}{[0, 1, 2].map((k) => <circle key={k} cx={-68 + k * 68} cy={142} r={15} fill={['#ff8a5c', '#2f86c9', '#ffb92e'][k]} />)}</g>
    </svg>
  );
};
