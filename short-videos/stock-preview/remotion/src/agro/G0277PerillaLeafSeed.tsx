import React, {useMemo} from 'react';
import {H, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0277PerillaLeafSeed: React.FC = () => {
  const t = useT();
  const d = useMemo(() => { const p: string[] = []; const n = 11; for (let i = 0; i <= n; i++) { const u = i / n, w = 62 * Math.pow(Math.sin(Math.PI * (0.1 + u * 0.86)), 0.75); p.push(`L${w + 7} ${64 - u * 140 - 4}L${w - 3} ${64 - u * 140 - 9}`); } const q = R(n + 1).map((i) => { const u = 1 - i / n, w = 62 * Math.pow(Math.sin(Math.PI * (0.1 + u * 0.86)), 0.75); return `L${-w + 3} ${64 - u * 140 - 9}L${-w - 7} ${64 - u * 140 - 4}`; }); return `M0 70${p.join('')}L0 -88${q.join('')}Z`; }, []);
  const A = [['#f7d4cf', '#5b2466', '#a862b8'], ['#f3e6c9', '#2f7d4f', '#8fce86'], ['#dff0d8', '#7a2e78', '#d08fd0'], ['#4a1d56', '#8fce86', '#2f7d4f'], ['#2a6b48', '#f3b8c4', '#a84a78']];
  return (
    <Svg bg="#fff6ee">
      {R(6).map((j) => R(10).map((i) => { const ph = fr(t * 1 - (i + j) / 16 + 0.0), f = ss(0.08, 0.2, ph) + ss(0.56, 0.68, ph), a = f * Math.PI, k = Math.cos(a), side = Math.round(f) % 2, c = A[(i * 2 + j * 3 + side * 2) % 5], rot = ((i + j) % 4) * 90, x = i * 200 + 60, y = j * 200 + 40, lf = Math.abs(Math.sin(a)); return (
        <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><rect x={-90} y={-90} width={180} height={180} rx={18} fill="#d9b9b4" opacity={0.5} transform={`translate(${lf * 14} ${6 + lf * 18}) scale(${Math.max(0.04, Math.abs(k))} 1)`} />
          <g transform={`translate(0 ${-lf * 16}) scale(${Math.max(0.03, Math.abs(k))} 1)`}><rect x={-90} y={-90} width={180} height={180} rx={18} fill={c[0]} /><g transform={`rotate(${rot}) scale(.94)`}><path d={d} fill={c[1]} /><path d="M0 84V-74M0 46L44 14M0 46L-44 14M0 14L46 -18M0 14L-46 -18M0 -20L36 -48M0 -20L-36 -48" stroke={c[2]} strokeWidth={6} strokeLinecap="round" fill="none" /></g>{(i + j) % 3 === 0 ? [[-70, -70], [70, -70], [-70, 70], [70, 70]].map(([a2, b], q) => <circle key={q} cx={a2} cy={b} r={6} fill={c[2]} />) : null}<rect x={-90} y={-90} width={180} height={180} rx={18} fill="#000" opacity={lf * 0.16} /></g></g>); }))}
    </Svg>
  );
};
