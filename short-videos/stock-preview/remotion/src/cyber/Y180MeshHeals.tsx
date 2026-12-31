import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Neumorphic: satu nod mesh rosak, trafik mencari laluan baharu, kemudian nod pulih. */
const ND: [number, number, number][] = [[760, 300, 46], [1040, 200, 54], [1370, 240, 46], [1650, 330, 54], [900, 560, 60], [1230, 500, 78], [1560, 610, 58], [780, 830, 48], [1090, 850, 56], [1400, 890, 48], [1720, 870, 46]];
const EG: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [1, 5], [2, 5], [4, 5], [5, 6], [2, 6], [3, 6], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 8], [8, 9], [9, 10]];
const BAD = 5, OLD = [7, 4, 5, 6, 3], NEW = [7, 8, 9, 6, 3];
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const pathAt = (p: number[], u: number): [number, number] => { const L = p.slice(1).map((n, i) => Math.hypot(ND[n][0] - ND[p[i]][0], ND[n][1] - ND[p[i]][1])), T = L.reduce((a, b) => a + b, 0); let d = u * T, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; } const a = ND[p[i]], b = ND[p[i + 1]], f = Math.min(1, d / L[i]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };

export const Y180MeshHeals: React.FC = () => {
  const t = useT();
  const down = ss(0.2, 0.25, t) - ss(0.78, 0.84, t), re = ss(0.32, 0.42, t) - ss(0.84, 0.92, t);
  const draw = (p: number[]) => 'M' + p.map((n) => `${ND[n][0]} ${ND[n][1]}`).join('L');
  const pk = (p: number[], o: number, k: string) => o > 0.01 && Array.from({length: 7}, (_, i) => { const u = (i / 7 + t * 2) % 1, [x, y] = pathAt(p, u); return <g key={k + i} opacity={o * Math.min(1, u * 12, (1 - u) * 12)}><circle cx={x} cy={y} r={24} fill="url(#gg)" /><circle cx={x} cy={y} r={9.5} fill="#1fbf83" /><circle cx={x - 3} cy={y - 3} r={3} fill="#fff" /></g>; });
  return (
    <AbsoluteFill style={{background: '#e6ebf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f5f9" /><stop offset="1" stopColor="#d5dce7" /></linearGradient><linearGradient id="up" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset="1" stopColor="#d6dde8" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3ccda" /><stop offset="1" stopColor="#f6f9fc" /></linearGradient>
          <radialGradient id="ds"><stop offset=".5" stopColor="#8f9db5" stopOpacity=".55" /><stop offset="1" stopColor="#8f9db5" stopOpacity="0" /></radialGradient><radialGradient id="ls"><stop offset=".5" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="gg"><stop offset="0" stopColor="#1fbf83" stopOpacity=".5" /><stop offset="1" stopColor="#1fbf83" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff4b4b" stopOpacity=".5" /><stop offset="1" stopColor="#ff4b4b" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {EG.map(([a, b], i) => { const x = a === BAD || b === BAD ? down : 0, d = draw([a, b]); return <g key={i} strokeLinecap="round" fill="none"><path d={d} stroke="#fff" strokeWidth={19} transform="translate(-4 -4)" opacity={1 - x * 0.7} /><path d={d} stroke="#aab6c9" strokeWidth={19} transform="translate(5 5)" opacity={0.6 * (1 - x * 0.7)} /><path d={d} stroke="#dbe2ec" strokeWidth={17} opacity={1 - x * 0.45} />{x > 0.01 && <path d={d} stroke="#ff8a86" strokeWidth={5} strokeDasharray="4 19" opacity={x} />}</g>; })}
        <path d={draw(OLD)} fill="none" stroke="#1fbf83" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" opacity={(1 - down) * (1 - re) * 0.65} /><path d={draw(NEW)} fill="none" stroke="#1fbf83" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${re} 2`} opacity={re > 0.005 ? 0.75 : 0} />
        {pk(OLD, (1 - ss(0.17, 0.22, t)) + ss(0.86, 0.94, t), 'o')}{pk(NEW, ss(0.38, 0.45, t) * (1 - ss(0.82, 0.87, t)), 'n')}
        {ND.map(([x, y, r], i) => {
          const bad = i === BAD ? down : 0, act = (OLD.includes(i) ? 1 - Math.max(down, re) : 0) + (NEW.includes(i) ? re : 0), s = 1 - bad * 0.1 + 0.02 * wave(t, 2, i * 0.13);
          return <g key={i} transform={`translate(${x + bad * wave(t, 30) * 1.6} ${y}) scale(${s})`}>
            <circle cx={r * 0.3} cy={r * 0.34} r={r * 1.42} fill="url(#ds)" opacity={1 - bad * 0.7} /><circle cx={-r * 0.24} cy={-r * 0.26} r={r * 1.36} fill="url(#ls)" opacity={1 - bad * 0.6} />{bad > 0.01 && <circle r={r * 2.2} fill="url(#rg)" opacity={bad * (0.6 + 0.4 * wave(t, 6))} />}
            <circle r={r} fill="url(#up)" /><circle r={r * 0.68} fill="url(#in)" /><circle r={r * 0.58} fill="#e4e9f1" />
            <circle r={r * 0.84} fill="none" stroke={bad > 0.5 ? '#ff5b58' : '#1fbf83'} strokeWidth={5} opacity={Math.max(bad, act * 0.9)} pathLength={1} strokeDasharray={bad > 0.5 ? '.08 .045' : `${Math.min(1, act)} 2`} transform={`rotate(${-90 + (bad > 0.5 ? t * 360 : 0)})`} strokeLinecap="round" />
            {bad > 0.5 ? <path d={`M${-r * 0.24} ${-r * 0.24}L${r * 0.24} ${r * 0.24}M${r * 0.24} ${-r * 0.24}L${-r * 0.24} ${r * 0.24}`} stroke="#ff5b58" strokeWidth={r * 0.14} strokeLinecap="round" /> : <g>{[-1, 0, 1].map((k) => <rect key={k} x={-r * 0.3} y={k * r * 0.23 - r * 0.08} width={r * 0.6} height={r * 0.15} rx={r * 0.06} fill={act > 0.4 ? '#1fbf83' : '#9aa8bd'} opacity={0.55 + 0.4 * Math.max(0, wave(t, 3, i * 0.2 + k * 0.3))} />)}</g>}
          </g>;
        })}
        {re > 0.02 && t > 0.8 && <circle cx={ND[BAD][0]} cy={ND[BAD][1]} r={78 + (t - 0.8) * 900} fill="none" stroke="#1fbf83" strokeWidth={8 * Math.max(0, 1 - (t - 0.8) * 7)} />}
      </svg>
    </AbsoluteFill>
  );
};
