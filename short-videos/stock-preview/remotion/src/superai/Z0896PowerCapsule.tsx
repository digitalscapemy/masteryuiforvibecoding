// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X0 = 560, X1 = 1360, Y = 620, R = 130, TW = (k, s) => rg(61, (i) => i / 60);
/** kapsul tenaga dua cecair berpusar di dok: cecair berpilin, cincin menyala. */
export const Z0896PowerCapsule: React.FC = () => {
  const t = useT();
  const M = 60, sx = (i) => X0 + (X1 - X0) * i / M, ph = (i) => TAU * (i / M * 2.5 - t * 2), rib = (o) => { const S = []; for (let i = 0; i < M; i++) { const a = ph(i) + o, b = ph(i + 1) + o, hw = 0.95, y = (p) => Y - Math.cos(p) * (R - 10); const z = Math.sin(a + 0.0); S.push([i, [[sx(i), y(a - hw)], [sx(i + 1) + 0.8, y(b - hw)], [sx(i + 1) + 0.8, y(b + hw)], [sx(i), y(a + hw)]], z]); } return S; }, A = rib(0), B = rib(Math.PI);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#e9eef5'], [0.6, '#cdd7e4'], [1, '#98a7bb']]} /><LG id="mt" s={[[0, '#ffffff'], [0.3, '#dbe3ec'], [0.7, '#9aa8ba'], [1, '#5f6d82']]} /><LG id="dk" s={[[0, '#4a566a'], [0.5, '#2b3444'], [1, '#161c28']]} /><LG id="gs" s={[[0, '#fff', 0.85], [0.14, '#fff', 0.35], [0.3, '#fff', 0.04], [0.75, '#fff', 0], [0.92, '#cfe6ff', 0.35], [1, '#fff', 0.55]]} /><RG id="g" u={[960, Y, 760]} s={[[0, '#8fc8ff', 0.5], [0.5, '#ffb37a', 0.18], [1, '#ffb37a', 0]]} /><clipPath id="c"><rect x={X0} y={Y - R + 8} width={X1 - X0} height={2 * R - 16} rx={30} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(13, (i) => <path key={i} d={`M${i * 160} 0V${H}`} stroke="#fff" strokeWidth={3} opacity={0.35} />)}{rg(5, (i) => <path key={i} d={`M0 ${90 + i * 110}H${W}`} stroke="#fff" strokeWidth={2} opacity={0.25} />)}<rect width={W} height={H} fill="url(#g)" opacity={0.8 + 0.2 * wave(t, 3)} />
        <path d="M240 900H1680L1760 1080H160Z" fill="url(#dk)" /><path d="M240 900H1680L1686 916H234Z" fill="#6b7a92" />
        {[420, 1500].map((x, i) => <g key={x}><path d={`M${x - 120} 900V${Y + 60}Q${x - 120} ${Y - 190} ${x} ${Y - 190}T${x + 120} ${Y + 60}V900Z`} fill="url(#mt)" /><path d={`M${x - 120} 900V${Y + 60}Q${x - 120} ${Y - 190} ${x} ${Y - 190}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} /><circle cx={x} cy={Y} r={98} fill="url(#dk)" /><g transform={`rotate(${t * 180 * (i ? -1 : 1)} ${x} ${Y})`}>{rg(8, (j) => <rect key={j} x={x - 9} y={Y - 88} width={18} height={30} rx={5} fill="#8fa0b8" transform={`rotate(${j * 45} ${x} ${Y})`} />)}</g><circle cx={x} cy={Y} r={46} fill={i ? '#ff8a3c' : '#3fa4ff'} /><circle cx={x} cy={Y} r={46} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} /><circle cx={x - 14} cy={Y - 16} r={11} fill="#fff" opacity={0.8} /></g>)}
        <ellipse cx={960} cy={895} rx={430} ry={22} fill="#0a0f18" opacity={0.5} /><path d={`M${X0 - 40} ${Y - R - 8}h60v${2 * R + 16}h-60Z`} fill="url(#mt)" /><path d={`M${X1 - 20} ${Y - R - 8}h60v${2 * R + 16}h-60Z`} fill="url(#mt)" />
        <g clipPath="url(#c)"><rect x={X0} y={Y - R} width={X1 - X0} height={2 * R} fill="#0f1c34" />{[...A.map((q) => [...q, 0]), ...B.map((q) => [...q, 1])].sort((a, b) => a[2] - b[2]).map(([i, P, z, k]) => { const d = 0.5 + 0.5 * z; return <path key={`${k}${i}`} d={pl(P)} fill={k ? mix('#7a2a08', '#ffb06b', d) : mix('#0a2f7a', '#8fd0ff', d)} />; })}
          {rg(40, (i) => { const u = fr(hs(i, 1) + t * 2), a = TAU * (u * 2.5 * 1 - t * 2 * 1 + (i % 2) * 0.5) , x = X0 + u * (X1 - X0), y = Y - Math.cos(a) * (R - 30) * (0.4 + 0.6 * hs(i, 2)); return <circle key={i} cx={x} cy={y} r={3 + 5 * hs(i, 3)} fill={i % 2 ? '#ffe3c4' : '#e0f2ff'} opacity={Math.sin(Math.PI * u)} />; })}</g>
        <rect x={X0} y={Y - R} width={X1 - X0} height={2 * R} rx={34} fill="url(#gs)" stroke="#fff" strokeWidth={5} /><rect x={X0 + 40} y={Y - R + 20} width={X1 - X0 - 80} height={17} rx={8} fill="#fff" opacity={0.75} />
        {[0.25, 0.5, 0.75].map((k, i) => <g key={k}><rect x={X0 + (X1 - X0) * k - 17} y={Y - R - 14} width={34} height={2 * R + 28} rx={10} fill="url(#mt)" /><rect x={X0 + (X1 - X0) * k - 5} y={Y - R + 22} width={10} height={2 * R - 44} rx={5} fill={['#3fa4ff', '#fff', '#ff8a3c'][i]} opacity={0.4 + 0.6 * (0.5 + 0.5 * wave(t, 3, -i * 0.2))} /></g>)}
        {rg(14, (i) => <rect key={i} x={440 + i * 76} y={960} width={54} height={16} rx={8} fill="#5fe0ff" opacity={0.15 + 0.85 * Math.pow(0.5 + 0.5 * wave(t, 2, -i / 14), 2)} />)}
      </svg>
    </AbsoluteFill>
  );
};
