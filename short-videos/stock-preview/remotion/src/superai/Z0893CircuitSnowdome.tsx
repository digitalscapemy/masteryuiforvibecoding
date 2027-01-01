// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1240, Y = 470, R = 330, FL = rg(70, (i) => [hs(i, 1), hs(i, 2), hs(i, 3), 5 + 8 * hs(i, 4), i % 4]);
/** kubah kaca dengan menara litar dan salji data: zarah berpusar di dalam kubah. */
export const Z0893CircuitSnowdome: React.FC = () => {
  const t = useT();
  const Fl = ({fr: front}) => <g>{FL.map(([p, q, s, z, k], i) => { const a = TAU * (t * (1 + (i % 2)) + p), rr = (0.35 + 0.6 * Math.sqrt(q)) * (R - 40), x = X + rr * Math.cos(a), dp = Math.sin(a), y = Y + 210 - fr(s + t) * 430 + 40 * dp, lim = Math.sqrt(Math.max(0, 1 - ((y - Y) / (R - 26)) ** 2)) * (R - 26); if ((dp > 0) !== front || Math.abs(x - X) > lim) return null; const o = Math.sin(Math.PI * fr(s + t)); return k === 0 ? <rect key={i} x={x - z} y={y - z} width={2 * z} height={2 * z} rx={z * 0.4} fill="#ffd36b" opacity={o} transform={`rotate(${p * 360 + t * 360} ${x} ${y})`} /> : <g key={i} opacity={o}><circle cx={x} cy={y} r={z * (0.85 + 0.25 * dp)} fill={k === 1 ? '#9ff5cf' : '#fff'} /><circle cx={x - z * 0.25} cy={y - z * 0.3} r={z * 0.3} fill="#fff" opacity={0.8} /></g>; })}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fbf3e2'], [1, '#ecdcc0']]} /><RG id="gi" u={[X - 60, Y - 60, 420]} s={[[0, '#e9fff6', 0.7], [0.7, '#a9e6d2', 0.6], [1, '#5fb39c', 0.75]]} /><LG id="bs" s={[[0, '#ef8f6a'], [0.5, '#d96a48'], [1, '#a8452c']]} /><LG id="tw" h s={[[0, '#3fbf92'], [0.5, '#2a9a76'], [1, '#176350']]} /><RG id="gl" s={[[0, '#fff3b0', 0.95], [0.4, '#ffd36b', 0.35], [1, '#ffd36b', 0]]} /><clipPath id="c"><circle cx={X} cy={Y} r={R - 10} /></clipPath><filter id="bl" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={12} /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={870} width={W} height={210} fill="#e3cda8" /><ellipse cx={X + 60} cy={975} rx={430} ry={44} fill="#8d6a3c" opacity={0.35} filter="url(#bl)" />
        <circle cx={X} cy={Y} r={R} fill="url(#gi)" />
        <g clipPath="url(#c)"><ellipse cx={X} cy={Y + 260} rx={330} ry={100} fill="#fffaf0" /><ellipse cx={X - 120} cy={Y + 226} rx={150} ry={46} fill="#fff" /></g><Fl fr={false} />
        {/* menara */}<g transform={`translate(${X} ${Y + 212})`}><circle cy={-330} r={170} fill="url(#gl)" opacity={0.75 + 0.25 * wave(t, 3)} /><rect x={-92} y={-60} width={184} height={70} rx={22} fill="#176350" /><rect x={-70} y={-236} width={140} height={196} rx={24} fill="url(#tw)" /><rect x={-48} y={-312} width={96} height={100} rx={20} fill="url(#tw)" /><rect x={-7} y={-372} width={14} height={66} rx={7} fill="#ef8f6a" /><circle cy={-380} r={19} fill="#ffd36b" /><circle cx={-6} cy={-386} r={6} fill="#fff" />
          {rg(6, (i) => <rect key={i} x={-44 + (i % 2) * 54} y={-212 + Math.floor(i / 2) * 54} width={34} height={34} rx={10} fill="#ffe9a8" opacity={0.45 + 0.55 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.3))} />)}<rect x={-20} y={-290} width={40} height={40} rx={12} fill="#9ff5cf" />
          {[-1, 1].map((s) => rg(4, (i) => <g key={`${s}${i}`}><path d={`M${s * 70} ${-200 + i * 42}h${s * (26 + (i % 2) * 22)}v${24}`} stroke="#ffd36b" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={s * (96 + (i % 2) * 22)} cy={-176 + i * 42} r={10} fill="#ffe9a8" opacity={0.5 + 0.5 * wave(t, 2, i * 0.2)} /></g>))}<path d="M-120 20Q-60-14 0 14T130 18V60H-120Z" fill="#fffaf0" /></g>
        {[[-190, 176, 0.9], [176, 190, 1], [-120, 216, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${X + x} ${Y + y}) scale(${s})`}><rect x={-7} y={-16} width={14} height={34} rx={6} fill="#a8653c" /><ellipse cy={-50} rx={34} ry={46} fill="#57c79a" /><ellipse cx={-9} cy={-64} rx={12} ry={18} fill="#8fe6c0" /></g>)}
        <Fl fr={true} />
        <circle cx={X} cy={Y} r={R} fill="none" stroke="#fff" strokeWidth={12} opacity={0.8} /><path d={`M${X - 258} ${Y - 90}A272 272 0 0 1 ${X - 90} ${Y - 256}`} stroke="#fff" strokeWidth={30} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={X - 32} cy={Y - 272} r={15} fill="#fff" opacity={0.85} /><path d={`M${X + 280} ${Y + 50}A286 286 0 0 1 ${X + 190} ${Y + 214}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.5} />
        <path d={`M${X - 216} ${Y + 262}Q${X} ${Y + 330} ${X + 216} ${Y + 262}L${X + 284} 940Q${X + 290} 974 ${X + 250} 978H${X - 250}Q${X - 290} 974 ${X - 284} 940Z`} fill="url(#bs)" /><path d={`M${X - 216} ${Y + 262}Q${X} ${Y + 330} ${X + 216} ${Y + 262}l12 40Q${X} ${Y + 374} ${X - 228} ${Y + 302}Z`} fill="#ffc2a4" opacity={0.75} />{rg(5, (i) => <circle key={i} cx={X - 130 + i * 65} cy={898 + 8 * Math.cos((i - 2) * 0.7)} r={17} fill={['#ffd36b', '#9ff5cf', '#fff', '#9ff5cf', '#ffd36b'][i]} opacity={0.55 + 0.45 * wave(t, 2, -i * 0.15)} />)}
      </svg>
    </AbsoluteFill>
  );
};
