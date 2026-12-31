import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gelung benang bulu baru dicelup bergantung pada galah di lorong merah jambu, menitis ke pasu tanah liat; gaya gouache. */
const SK = [
  {x: 830, l: 430, c: ['#e2a21c', '#f7c948', '#b87a0c']}, {x: 1010, l: 480, c: ['#c23a22', '#e8633f', '#8d2412']}, {x: 1190, l: 420, c: ['#1f4b8f', '#3f78c9', '#142f5e']}, {x: 1370, l: 490, c: ['#7a2458', '#ad4784', '#4f1238']}, {x: 1550, l: 440, c: ['#2f7f5a', '#58ab7e', '#1b5238']}, {x: 1730, l: 475, c: ['#e07a2a', '#f9a659', '#a8500f']},
];
const PL = (() => { const r = mulberry32(8); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 860, w: 60 + r() * 260, h: 8 + r() * 34, o: 0.05 + r() * 0.1, c: r() > 0.5, a: r() * 14 - 7})); })();
const rope = (x: number) => 150 + 34 * Math.sin((Math.PI * (x - 640)) / 1300);

export const M182DyedSkeins: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9937c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#e8957d" />
        {PL.map((p, i) => <rect key={i} x={p.x - 60} y={p.y} width={p.w} height={p.h} rx={p.h / 2} fill={p.c ? '#f6b7a0' : '#d57a63'} opacity={p.o * 2.2} transform={`rotate(${p.a} ${p.x} ${p.y})`} />)}
        {/* pintu biru kiri */}
        <path d="M-40 900V420C-40 260 60 190 150 190S340 260 340 420V900Z" fill="#c86d57" /><path d="M-10 900V424C-10 290 76 222 150 222S310 290 310 424V900Z" fill="#2a6f9b" /><path d="M150 222V900" stroke="#1b4c70" strokeWidth={7} />{[40, 95, 205, 260].map((x) => [420, 520, 620, 720, 820].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={8} fill="#f0c46a" />))}<circle cx={122} cy={620} r={15} fill="none" stroke="#f0c46a" strokeWidth={7} /><circle cx={178} cy={620} r={15} fill="none" stroke="#f0c46a" strokeWidth={7} />
        {/* lantai */}
        <path d={`M0 890C400 880 900 900 ${W} 884V1080H0Z`} fill="#d9a56a" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 173) % 1960 - 30} ${914 + ((i * 47) % 160)}q46 -12 92 0`} stroke={i % 2 ? '#f0c58c' : '#b77f47'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
        <path d={`M690 890V130`} stroke="#6b3f22" strokeWidth={22} strokeLinecap="round" /><path d="M684 880V140" stroke="#a8693e" strokeWidth={6} strokeLinecap="round" /><path d="M1870 890V130" stroke="#6b3f22" strokeWidth={22} strokeLinecap="round" /><path d="M1864 880V140" stroke="#a8693e" strokeWidth={6} strokeLinecap="round" />
        {/* bayang */}
        <g opacity={0.2} transform="translate(-54 40)">{SK.map((s, i) => <path key={i} transform={`rotate(${wave(t, 1, i * 0.11) * 3.6} ${s.x} ${rope(s.x)})`} d={`M${s.x - 40} ${rope(s.x)}C${s.x - 84} ${rope(s.x) + 200} ${s.x - 80} ${rope(s.x) + s.l} ${s.x} ${rope(s.x) + s.l}S${s.x + 84} ${rope(s.x) + 200} ${s.x + 40} ${rope(s.x)}Z`} fill="#7a2a1c" />)}</g>
        <path d={`M650 ${rope(690) - 6}${Array.from({length: 30}, (_, i) => { const x = 690 + i * 41; return `L${x} ${rope(x).toFixed(1)}`; }).join('')}`} stroke="#5a3018" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M690 ${rope(690) - 4}${Array.from({length: 29}, (_, i) => { const x = 700 + i * 41; return `L${x} ${(rope(x) - 4).toFixed(1)}`; }).join('')}`} stroke="#c08654" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* pasu */}
        {SK.map((s, i) => { const y = 900 + (i % 2) * 34; return <g key={i} transform={`translate(${s.x} ${y})`}><ellipse cx={-14} cy={92} rx={96} ry={18} fill="#8a5228" opacity={0.5} /><path d="M-78 0C-84 50 -58 92 -40 94H40C58 92 84 50 78 0Z" fill="#a3512c" /><path d="M-78 0C-84 50 -58 92 -40 94H-14C-40 80 -50 40 -46 0Z" fill="#cf7a4c" /><ellipse rx={82} ry={20} fill="#c56d42" /><ellipse cy={2} rx={68} ry={14} fill={s.c[0]} />{[0, 1].map((k) => { const p = (t * 3 + i * 0.17 + k / 2) % 1; return <ellipse key={k} cy={2} rx={66 * p} ry={13 * p} fill="none" stroke={s.c[1]} strokeWidth={4} opacity={(1 - p) * Math.min(1, p * 6)} />; })}</g>; })}
        {/* gelung */}
        {SK.map((s, i) => { const y0 = rope(s.x), sw = wave(t, 1, i * 0.11) * 3.6, tw = wave(t, 1, i * 0.17 + 0.25), y = 900 + (i % 2) * 34; return (
          <g key={i}>
            <g transform={`translate(${s.x} ${y0}) rotate(${sw})`}>
              {Array.from({length: 17}, (_, k) => { const u = (k - 8) / 8, w0 = 34, w1 = 74 + 10 * tw, b = wave(t, 2, k * 0.06 + i * 0.2) * 5; return <path key={k} d={`M${u * w0} -8C${u * w1 * 1.12 + b} ${s.l * 0.36} ${u * w1 + b} ${s.l * 0.74} ${u * 34 + b * 0.6} ${s.l - Math.abs(u) * 26}`} stroke={s.c[k % 3 === 1 ? 1 : k > 11 ? 2 : k % 4 === 3 ? 2 : 0]} strokeWidth={12} fill="none" strokeLinecap="round" />; })}
              <path d={`M-34 ${s.l - 24}Q0 ${s.l + 16} 34 ${s.l - 24}`} stroke={s.c[2]} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M-22 ${s.l - 30}Q-4 ${s.l - 4} 18 ${s.l - 30}`} stroke={s.c[1]} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d="M-38 -10C-30 -30 30 -30 38 -10C30 0 -30 0 -38 -10Z" fill={s.c[1]} /><path d={`M-60 ${s.l * 0.3}C-20 ${s.l * 0.34} 20 ${s.l * 0.34} 60 ${s.l * 0.3}`} stroke="#fbe9cf" strokeWidth={11} fill="none" strokeLinecap="round" />
            </g>
            {[0, 1, 2].map((k) => { const p = (t * 3 + i * 0.17 + k / 3 + 0.02) % 1, q = Math.max(0, (p - 0.3) / 0.7), a = (sw * Math.PI) / 180, bx = s.x - Math.sin(a) * s.l, by = y0 + Math.cos(a) * s.l + 6, dy = by + (y - by) * q * q; return <path key={k} transform={`translate(${bx + (k - 1) * 12 * (1 - q)} ${dy}) scale(${(p < 0.3 ? p / 0.3 : 1) * (q > 0.97 ? (1 - q) / 0.03 : 1)})`} d="M0 -14C8 -2 10 4 10 8A10 10 0 0 1 -10 8C-10 4 -8 -2 0 -14Z" fill={s.c[0]} />; })}
          </g>); })}
        <g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
