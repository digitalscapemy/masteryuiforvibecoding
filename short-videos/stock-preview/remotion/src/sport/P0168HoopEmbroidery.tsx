import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Jahitan satin muncul satu demi satu mengikut jarum, kemudian terurai semula; benang mengekor jarum. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
type St = [number, number, number, number, string, number];
const SS: St[] = (() => { const o: St[] = []; for (let i = 0; i < 74; i++) { const x = -250 + i * 6.8, k = Math.sqrt(Math.max(0, 1 - ((x) / 262) ** 2)); o.push([x, 200 - 42 * k, x + 5, 204 + 52 * k, i % 3 ? '#5fa860' : '#7cc274', 8]); } for (let i = 0; i < 26; i++) { const y = 190 - i * 17.5; o.push([-6 + (i % 2), y, 4 - (i % 2), y - 15, '#8a5a34', 9]); } for (let i = 0; i < 40; i++) { const u = i / 39, x = 10 + u * 190, h = 120 * (1 - u); o.push([x, -256 + 60 * u, x + 1, -256 + 60 * u + h + 3, i % 4 ? '#d9483c' : '#ee6a58', 7]); } for (let i = 0; i < 20; i++) { const u = (i / 19) * 2 - 1, h = 40 * Math.sqrt(Math.max(0.02, 1 - u * u)); o.push([-130 + u * 40, 142 - h, -129 + u * 40, 142 + h, i % 3 ? '#ffffff' : '#e3e9ec', 6]); } for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const x = [-290, 250, -226][k], y = [150, 130, 250][k] - i * 15, s = i % 2 ? 1 : -1; o.push([x, y, x + s * 26, y - 22, ['#3f8a5c', '#e0a83a', '#6fb5a0'][k], 8]); } return o; })();

export const P0168HoopEmbroidery: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.52), N = SS.length, p = (ss(0, 0.05, u) * 0 + cl(u / 0.62)) * (1 - ss(0.72, 0.98, u)) * N, n = Math.min(N - 1, Math.floor(p)), f = p - n, s = SS[n], going = p > 0.02 && p < N, sw = f * 2, nx = lp(s[0], s[2], cl(sw - 0.5)), ny = lp(s[1], s[3], cl(sw - 0.5)), lift = 26 * Math.abs(Math.sin(Math.PI * f)), rest = ss(0.6, 0.64, u) * (1 - ss(0.7, 0.74, u)), X = lp(nx, 330, rest), Y = lp(ny - lift, 330, rest); void going;
  return (
    <AbsoluteFill style={{background: '#d9c3a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.4} cy={0.4} r={0.9} c={['#ecd9b8', '#d3b88c', '#a88a5c']} /><RG id="li" r={0.55} c={['#fffaf0', '#f4ead6', '#dfcfae']} /><LG id="w" x={1} c={['#f0cc94', '#c9935a', '#a06c38']} /><LG id="n" x={1} y={0} c={['#8f9aa4', '#ffffff', '#8f9aa4']} /><pattern id="lp" width={10} height={10} patternUnits="userSpaceOnUse"><path d="M0 2H10M2 0V10" stroke="#c9b48c" strokeWidth={2} opacity={0.4} /></pattern></defs><rect width={W} height={H} fill="url(#b)" />{A(9, (i) => <path key={i} d={`M${i * 240} 0V1080`} stroke="#8a6a40" strokeWidth={4} opacity={0.25} />)}
        <g transform="translate(760 560)"><circle cx={14} cy={22} r={478} fill="#5a3f1c" opacity={0.28} /><path d="M-60 -520H60V-440H-60Z" fill="url(#w)" /><path d="M-90 -505H90V-481H-90Z" fill="#d9a53a" /><circle cx={100} cy={-493} r={22} fill="#f4d078" /><circle r={470} fill="url(#w)" /><circle r={452} fill="#a06c38" /><circle r={440} fill="url(#li)" /><circle r={440} fill="url(#lp)" /><path d={`M-290 150V40M250 130V10M-226 250V130`} stroke="#3f8a5c" strokeWidth={4} opacity={0.25} /><path d="M10 -256L204 -196L10 -136Z" fill="none" stroke="#8f9fb5" strokeWidth={3} strokeDasharray="7 7" /><ellipse cy={204} rx={262} ry={50} fill="none" stroke="#8f9fb5" strokeWidth={3} strokeDasharray="7 7" /><circle cx={-130} cy={142} r={42} fill="none" stroke="#8f9fb5" strokeWidth={3} strokeDasharray="7 7" />
          {SS.map((q, i) => { const k = cl(p - i); return k > 0 && <g key={i}><path d={`M${q[0] + 2} ${q[1] + 3}L${lp(q[0], q[2], k) + 2} ${lp(q[1], q[3], k) + 3}`} stroke="#00000030" strokeWidth={q[5]} strokeLinecap="round" /><path d={`M${q[0]} ${q[1]}L${lp(q[0], q[2], k)} ${lp(q[1], q[3], k)}`} stroke={q[4]} strokeWidth={q[5]} strokeLinecap="round" /></g>; })}
          <path d={`M${s[0]} ${s[1]}Q${(s[0] + X) / 2 + 60} ${(s[1] + Y) / 2 + 90} ${X + 92} ${Y - 92}`} stroke={s[4]} strokeWidth={5} fill="none" strokeLinecap="round" /><g transform={`translate(${X} ${Y}) rotate(45)`}><path d="M0 0L7 -22V-136Q0 -150 -7 -136V-22Z" fill="url(#n)" transform="translate(4 6)" opacity={0.3} /><path d="M0 0L7 -22V-136Q0 -150 -7 -136V-22Z" fill="url(#n)" stroke="#6f7c86" strokeWidth={1.500} /><path d="M0 -118V-136" stroke="#3a434a" strokeWidth={4} strokeLinecap="round" /></g></g>
        {[['#d9483c', 1440, 850], ['#5fa860', 1610, 900], ['#e0a83a', 1540, 740]].map(([c, x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30 - 20})`}><ellipse cx={8} cy={14} rx={76} ry={48} fill="#5a3f1c" opacity={0.25} /><path d="M-76 -40H76V40H-76Z" fill={String(c)} />{A(14, (k) => <path key={k} d={`M${-70 + k * 10.6} -40l8 80`} stroke="#fff" strokeWidth={2.500} opacity={0.35} />)}<path d="M-94 -50Q-70 0 -94 50H-74V-50ZM94 -50Q70 0 94 50H74V-50Z" fill="#f0cc94" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
