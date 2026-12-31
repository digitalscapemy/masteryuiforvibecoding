import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: 11 tabung uji di rak kayu, paras cecair beralun seperti gelombang bunyi, buih kecil. */
const r = mulberry32(362), N = 11;
const COL = ['#d9566a', '#e8834f', '#eab23f', '#a9b84a', '#5fae6e', '#3fa79a', '#3f94c0', '#5673c8', '#7d60bd', '#a957ab', '#cc5488'];
const blob = (seed: number, R: number, j: number) => { const q = mulberry32(seed), n = 13, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = R * (1 - j / 2 + q() * j); return [Math.cos(a) * d * 1.3, Math.sin(a) * d]; }); return 'M' + p.map(([x, y], i) => { const [nx, ny] = p[(i + 1) % n], m = `${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`; return i ? `Q${x.toFixed(1)} ${y.toFixed(1)} ${m}` : m; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`; };
const WASH = Array.from({length: 9}, (_, i) => ({x: 160 + i * 205, y: 420 + r() * 260, d: blob(i + 3, 190 + r() * 90, 0.5), c: COL[(i * 5) % 11]}));
const SPL = Array.from({length: 80}, () => [r() * W, r() * H, 2 + r() * r() * 13, Math.floor(r() * 11)]);
const FIB = Array.from({length: 340}, () => [r() * W, r() * H, (r() - 0.5) * 20, (r() - 0.5) * 20]);
const EDGE = Array.from({length: N}, () => Array.from({length: 4}, () => (r() - 0.5) * 6));

export const D362TubeEqualizer: React.FC = () => {
  const t = useT(), TOP = 340, BOT = 890, w = 50;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p" cx="0.5" cy="0.4" r="0.9"><stop offset="0" stopColor="#fffefb" /><stop offset="1" stopColor="#f1ebdf" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d2a673" /><stop offset="1" stopColor="#9a6c40" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#p)" />{WASH.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y})`} opacity={0.13}><path d={q.d} fill={q.c} /><path d={q.d} transform="scale(.8)" fill={q.c} /></g>)}
      <path d="M40 955Q960 925 1880 960L1900 1000Q960 1040 30 1000Z" fill="#8a7a66" opacity={0.2} />
      {/* rak belakang */}
      <path d="M150 905H1772V968Q960 980 150 966Z" fill="url(#wd)" opacity={0.92} /><path d="M176 420H206V910H176ZM1716 420H1746V910H1716Z" fill="#b98552" opacity={0.95} />
      {COL.map((c, i) => {
        const x = 290 + i * 134, l = 640 - 190 * (0.62 * wave(t, 2, -i / 11) + 0.38 * wave(t, 3, i / 7)), e = EDGE[i], s = 5 * wave(t, 4, i * 0.13);
        const liq = `M${x - w + 5} ${l + s}Q${x} ${l - s * 1.6} ${x + w - 5} ${l - s}V${BOT - w}A${w - 5} ${w - 5} 0 0 1 ${x - w + 5} ${BOT - w}Z`;
        return (
          <g key={i}>
            <path d={`M${x - w} ${TOP}V${BOT - w}A${w} ${w} 0 0 0 ${x + w} ${BOT - w}V${TOP}Z`} fill="#dbe8ea" opacity={0.42} />
            <path d={liq} fill={c} opacity={0.42} /><path d={liq} fill={c} opacity={0.3} transform={`translate(${e[0] * 0.5} ${3 + Math.abs(e[1])})`} /><path d={`M${x + 8} ${l + 26}Q${x + w - 8} ${l + 90} ${x + w - 9} ${BOT - w}A${w - 9} ${w - 9} 0 0 1 ${x - 6} ${BOT - 10}Z`} fill={c} opacity={0.36} /><path d={liq} fill="none" stroke={c} strokeWidth={4} opacity={0.75} />
            <ellipse cx={x} cy={l} rx={w - 8} ry={9} fill="#fff" opacity={0.5} /><ellipse cx={x} cy={l} rx={w - 8} ry={9} fill={c} opacity={0.3} />
            {[0, 1, 2, 3, 4].map((k) => { const q = (t * (1 + (k % 2)) + k / 5 + i * 0.17) % 1, y = BOT - 34 - q * (BOT - 44 - l); return <circle key={k} cx={x + [-22, 14, -6, 24, 4][k] + 4 * wave(t, 3, k * 0.2)} cy={y} r={(4 + k * 1.6) * Math.min(1, q * 6) * Math.min(1, (1 - q) * 8)} fill="#fff" fillOpacity={0.55} stroke={c} strokeWidth={1.8} />; })}
            <path d={`M${x - w + e[0] * 0.4} ${TOP}C${x - w + e[1]} ${TOP + 180} ${x - w - e[1]} ${BOT - 200} ${x - w} ${BOT - w}A${w} ${w} 0 0 0 ${x + w} ${BOT - w}C${x + w + e[2]} ${BOT - 220} ${x + w - e[2]} ${TOP + 160} ${x + w} ${TOP}`} fill="none" stroke="#5f7f8a" strokeWidth={4} opacity={0.7} /><ellipse cx={x} cy={TOP} rx={w + 9} ry={12} fill="#f4fafa" stroke="#5f7f8a" strokeWidth={4} opacity={0.9} />
            <path d={`M${x - w + 17} ${TOP + 34}C${x - w + 14} ${TOP + 200} ${x - w + 18} ${BOT - 240} ${x - w + 17} ${BOT - 110}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
          </g>
        );
      })}
      {/* rel depan */}
      <path d="M150 470Q960 462 1772 472V528Q960 520 150 530Z" fill="url(#wd)" opacity={0.93} /><path d="M160 484Q960 476 1762 486" stroke="#f0d3a6" strokeWidth={5} fill="none" opacity={0.8} /><path d="M200 506q220 -8 420 2t380 -2t360 4t330 -4" stroke="#7a5230" strokeWidth={3} fill="none" opacity={0.5} />
      <path d="M150 905Q960 896 1772 907V930Q960 920 150 930Z" fill="#e0b98a" opacity={0.8} />
      {COL.map((c, i) => { const q = (t * 2 + i * 0.29) % 1; return <circle key={i} cx={290 + i * 134 + 24 * wave(t, 2, i * 0.3)} cy={330 - q * 250} r={(8 + (i % 4) * 5) * Math.sin(Math.PI * q)} fill={c} opacity={0.3} />; })}
      {SPL.map(([x, y, s, c], i) => <circle key={i} cx={x} cy={y} r={s} fill={COL[c]} opacity={0.2} />)}{FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#9a8f7c' : '#fff'} strokeWidth={1.1} opacity={0.2} />)}
    </svg>
  );
};
