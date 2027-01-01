// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const HXS = (() => { const L = []; const r0 = 104; for (let j = -1; j < 9; j++) for (let i = -1; i < 12; i++) L.push([i * r0 * 1.732 + (j & 1 ? r0 * 0.866 : 0) + 27, j * r0 * 1.5 - 30, hs(i, j), hs(j, i + 20)]); return L; })(), HP = (r0) => pl(rg(6, (i) => pol(0, 0, r0, i * TAU / 6 + Math.PI / 6)));
const GL = ({d, f, id, w = 13}) => <g><path d={d} fill={f} /><path d={d} fill="url(#sh)" opacity={0.5} /><path d={d} fill="none" stroke="#17141c" strokeWidth={w} strokeLinejoin="round" /><path d={d} fill="none" stroke="#6b6878" strokeWidth={w * 0.25} strokeLinejoin="round" opacity={0.8} /></g>;
/** lebah kaca berplumbum dengan badan teras: sayap bergetar, cahaya berubah. */
export const Z0992LeadedBee: React.FC = () => {
  const t = useT();
  const wg = 5 * wave(t, 10) + 3 * wave(t, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="sh" u={[0, 0, 300, 300]} s={[[0, '#fff', 0.35], [0.5, '#fff', 0], [1, '#000', 0.3]]} /><RG id="cr" s={[[0, '#fffbe0'], [0.5, '#ffd24a'], [1, '#e8862a']]} /><RG id="g" s={[[0, '#fff0b0', 0.9], [0.4, '#ffd060', 0.35], [1, '#ffd060', 0]]} /><RG id="vg" u={[960, 540, 1150]} s={[[0.4, '#000', 0], [1, '#050814', 0.65]]} /></defs>
        <rect width={W} height={H} fill="#17141c" />{HXS.map(([x, y, a, b], i) => { const d = Math.hypot(x - 960, (y - 540) * 1.2), am = d < 560 ? 0.5 : 0, k = a < 0.34 + am * 0.6 ? ['#f0a52f', '#f7c04a', '#d98522'][i % 3 < 0 ? 0 : Math.abs(i) % 3] : ['#2f6fc0', '#4f9fe0', '#1f4f9a', '#7fc4ee'][Math.floor(b * 4)], lt = 0.5 + 0.5 * wave(t, 1 + (Math.abs(i) % 2), a - d / 900); return <g key={i} transform={`translate(${x} ${y})`}><path d={HP(103)} fill={k} /><path d={HP(103)} fill="#fff" opacity={0.3 * lt} /><path d={`M-60 ${-70 + 20 * b}Q0 ${-40 - 30 * a} 70 ${-50}L50 -20Q-10 -10 -64 -34Z`} fill="#fff" opacity={0.16} /><path d={HP(103)} fill="none" stroke="#17141c" strokeWidth={13} /><path d={HP(103)} fill="none" stroke="#6b6878" strokeWidth={3} opacity={0.7} /></g>; })}
        <circle cx={960} cy={560} r={520} fill="url(#g)" opacity={0.75 + 0.25 * wave(t, 2)} />
        <g transform={`translate(960 ${540 + 9 * wave(t, 2)})`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><g transform={`rotate(${wg} 50 -60)`}><GL d="M50 -60C160 -250 380 -330 500 -250C560 -190 500 -90 380 -40C260 0 130 0 50 -60Z" f="#bfe6fa" /><GL d="M50 -60C190 -160 330 -220 500 -250M130 -116C200 -60 290 -40 380 -40M250 -180C330 -140 420 -130 528 -150" f="none" w={9} /><path d="M220 -210C300 -270 400 -290 470 -250C400 -250 320 -230 250 -190Z" fill="#fff" opacity={0.5} /><path d="M50 -60C160 -250 380 -330 500 -250L250 -180Z" fill="#7fd0f5" opacity={0.45} /></g><g transform={`rotate(${-wg * 0.8} 50 0)`}><GL d="M50 -10C180 -20 340 20 370 110C370 180 270 190 180 130C110 90 70 50 50 -10Z" f="#8fd0f0" /><GL d="M50 -10C170 30 270 70 370 110M140 20C170 70 210 110 250 168" f="none" w={9} /></g>
            <path d="M60 60Q140 110 130 200M60 110Q130 170 110 270M50 0Q120 0 150 60" stroke="#17141c" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M26 -220Q60 -300 ${110 + 6 * wave(t, 3)} -320`} stroke="#17141c" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={112 + 6 * wave(t, 3)} cy={-322} r={13} fill="#ffd24a" stroke="#17141c" strokeWidth={8} /></g>)}
          <GL d="M-70 -170C-70 -240 70 -240 70 -170C70 -130 40 -120 0 -120S-70 -130 -70 -170Z" f="#c9702a" />{[-44, 44].map((x) => <g key={x}><ellipse cx={x} cy={-178} rx={19} ry={27} fill="#1f4f9a" stroke="#17141c" strokeWidth={9} /><ellipse cx={x - 5} cy={-188} rx={5} ry={8} fill="#fff" /></g>)}
          <GL d="M-84 -66C-84 -130 84 -130 84 -66C84 -10 50 10 0 10S-84 -10 -84 -66Z" f="#f0a52f" /><circle cy={-58} r={37} fill="url(#cr)" stroke="#17141c" strokeWidth={9} /><circle cy={-58} r={90} fill="url(#g)" opacity={0.7 + 0.3 * wave(t, 2, 0.2)} />
          {[[10, 84, 98, 70, '#f7c04a'], [70, 98, 100, 132, '#3a2a3f'], [132, 100, 88, 194, '#f7b03a'], [194, 88, 62, 250, '#3a2a3f'], [250, 62, 0, 318, '#f0a52f']].map(([y0, a, b, y1, k], i) => <g key={i}><GL d={`M${-a} ${y0}Q0 ${y0 + 20} ${a} ${y0}L${b} ${y1}Q0 ${y1 + (b ? 20 : 0)} ${-b} ${y1}Z`} f={k} />{i % 2 === 0 && <path d={`M${-a} ${y0}Q0 ${y0 + 20} ${a} ${y0}L${b} ${y1}Q0 ${y1 + 20} ${-b} ${y1}Z`} fill="#fff6c0" opacity={0.3 + 0.3 * wave(t, 2, -i * 0.12)} />}</g>)}</g>
        <rect width={W} height={H} fill="url(#vg)" />{[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 560 + 90 * wave(t, 1, i / 3)} -20h170l-420 1120h-170Z`} fill="#fff" opacity={0.06} />)}
      </svg>
    </AbsoluteFill>
  );
};
