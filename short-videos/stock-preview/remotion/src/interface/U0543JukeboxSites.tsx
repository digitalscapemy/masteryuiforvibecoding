// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** peti muzik memilih cakera laman | lengan mengambil piring, tiub buih | kedai makan | depan | neon | merah jambu, kuning, teal | sisi */
export const U0543JukeboxSites: React.FC = () => {
  const t = (useT() + 0.1) % 1;
  const X = 1240, q = t * 4, n = Math.floor(q + 1e-6) % 4, f = q - Math.floor(q + 1e-6), C = ['#ff4fa0', '#2fe0d0', '#ffd24a', '#8f7bff'], up = hump(f, 0.06, 0.28, 0.76, 0.96), hc = (k) => col(C[Math.floor(fr(k) * 4) % 4], C[(Math.floor(fr(k) * 4) + 1) % 4], fr(fr(k) * 4));
  const arch = (r, y) => `M${X - r} ${y}V470A${r} ${r} 0 0 1 ${X + r} 470V${y}`;
  const neon = (d, c, w = 12) => <g fill="none" strokeLinecap="round"><path d={d} stroke={c} strokeWidth={w * 3.6} opacity={0.16} /><path d={d} stroke={c} strokeWidth={w * 2} opacity={0.3} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.34} opacity={0.85} /></g>;
  const disc = (k, r) => <g><circle r={r} fill="#17121f" />{[0.9, 0.8, 0.7, 0.6].map((s) => <circle key={s} r={r * s} fill="none" stroke="#3c3350" strokeWidth={2.5} />)}<circle r={r * 0.52} fill={C[k % 4]} /><g transform={`scale(${r / 130})`}><rect x={-44} y={-34} width={88} height={68} rx={8} fill="#fff" /><rect x={-36} y={-26} width={72} height={k % 2 ? 14 : 26} rx={4} fill={C[(k + 1) % 4]} />{k % 2 ? [0, 1].map((j) => <rect key={j} x={-36 + j * 38} y={-4} width={34} height={28} rx={4} fill={C[(k + 2) % 4]} />) : [0, 1].map((j) => <rect key={j} x={-36} y={8 + j * 11} width={60 - j * 20} height={6} rx={3} fill="#b9aecd" />)}</g></g>;
  return (
    <AbsoluteFill style={{background: '#120818'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.65" cy="0.5" r="0.75" c="#4a1750,#240d33,#0e0616" /><LG id="bd" h c="#3d1536,#7a2a58,#3d1536" /><LG id="ch" h c="#6a6f80,#f3f5fa,#8a90a2,#dfe3ec,#5f6475" /><clipPath id="w"><path d={`M${X - 196} 620V470A196 196 0 0 1 ${X + 196} 470V620Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(10, (i) => <path key={i} d={`M0 ${i * 90 + 40}H1920`} stroke="#fff" strokeWidth={2} opacity={0.03} />)}<path d="M0 960H1920V1080H0Z" fill="#0a0410" />{A(18, (i) => <path key={i} d={pts([[960 + (i - 9) * 130, 960], [960 + (i - 8) * 130, 960], [960 + (i - 8) * 210, 1080], [960 + (i - 9) * 210, 1080]])} fill={i % 2 ? '#351a3f' : '#160a1e'} />)}<ellipse cx={X} cy={985} rx={460} ry={40} fill={hc(t)} opacity={0.25} />
        <path d={`${arch(330, 980)}Z`} fill="url(#bd)" /><path d={`${arch(330, 980)}Z`} fill="none" stroke="url(#ch)" strokeWidth={12} />
        {[-1, 1].map((s) => <g key={s}><rect x={X + s * 284 - 26} y={470} width={52} height={470} rx={26} fill="#1a0a22" stroke="url(#ch)" strokeWidth={6} /><rect x={X + s * 284 - 15} y={482} width={30} height={446} rx={15} fill={hc(t + (s > 0 ? 0.25 : 0))} opacity={0.7} />{A(9, (i) => { const u = fr(i / 9 + t * 2 + (s > 0 ? 0.3 : 0)); return <circle key={i} cx={X + s * 284 + 6 * Math.sin(u * 14 + i)} cy={920 - u * 430} r={4 + (i % 3) * 2} fill="#fff" opacity={0.85 * Math.sin(Math.PI * u)} />; })}</g>)}
        {neon(`M${X - 284} 462A284 284 0 0 1 ${X + 284} 462`, hc(t + 0.12), 14)}{neon(`M${X - 236} 640V470A236 236 0 0 1 ${X + 236} 470V640`, hc(t + 0.5), 11)}
        <path d={`M${X - 200} 624V470A200 200 0 0 1 ${X + 200} 470V624Z`} fill="#0d0713" stroke="url(#ch)" strokeWidth={8} /><g clipPath="url(#w)">{A(7, (i) => { const k = n + i - 2, x = X - 180 + i * 58 - 58 * ss(0.84, 1, f); return <g key={i} transform={`translate(${x} ${600 - 0}) scale(.3 1)`}><circle r={118} fill="#17121f" stroke={C[((k % 4) + 4) % 4]} strokeWidth={9} /></g>; })}<g transform={`translate(${X} ${690 - 250 * up})`}><g transform={`rotate(${360 * 3 * ss(0.2, 0.84, f)})`}>{disc(n, 130)}</g><circle r={9} fill="#f3f5fa" /></g><path d={`M${X + 176} 350L${X + 120 - 60 * up + 40 * (1 - up)} ${430}`} stroke="url(#ch)" strokeWidth={13} strokeLinecap="round" /><rect x={X + 92 - 60 * up + 40 * (1 - up)} y={418} width={40} height={24} rx={6} fill="#f3f5fa" transform={`rotate(-35 ${X + 110 - 60 * up + 40 * (1 - up)} 430)`} /><path d={`M${X - 180} 320L${X - 60} 290L${X - 160} 620H${X - 220}Z`} fill="#fff" opacity={0.06} /></g>
        <rect x={X - 210} y={660} width={420} height={96} rx={16} fill="#1a0a22" stroke="url(#ch)" strokeWidth={6} />{A(12, (i) => <rect key={i} x={X - 192 + (i % 6) * 65} y={674 + Math.floor(i / 6) * 38} width={56} height={28} rx={7} fill={(i * 5 + 1) % 12 === (n * 3 + 1) % 12 ? '#fff' : C[i % 4]} opacity={(i * 5 + 1) % 12 === (n * 3 + 1) % 12 ? 1 : 0.55} />)}
        <path d={`M${X - 190} 790H${X + 190}V950H${X - 190}Z`} fill="#1a0a22" stroke="url(#ch)" strokeWidth={6} />{neon(`M${X - 150} 920L${X} 810L${X + 150} 920M${X - 90} 926L${X} 860L${X + 90} 926`, hc(t + 0.75), 8)}
      </svg>
    </AbsoluteFill>
  );
};
