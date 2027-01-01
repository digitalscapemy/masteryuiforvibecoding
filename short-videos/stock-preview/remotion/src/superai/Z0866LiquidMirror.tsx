// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const PX = 960, PY = 250, r = mulberry32(8), TR = rg(190, () => [60 + Math.sqrt(r()) * 1150, r() * 360, 14 + r() * 34, r()]);
/** cermin raksa berputar memantul bintang: dulang berputar, bintang beredar. */
export const Z0866LiquidMirror: React.FC = () => {
  const t = useT();
  const rot = t * 360, MY = 800;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[PX, PY, 1250]} s={[[0, '#2c3a86'], [0.5, '#171f55'], [1, '#090c26']]} /><RG id="me" c={[0.42, 0.3, 0.85]} s={[[0, '#ffffff'], [0.2, '#d4dcec'], [0.5, '#7685a6'], [0.78, '#d9e2f0'], [1, '#4b5878']]} /><LG id="st" h s={[[0, '#2b3352'], [0.45, '#8c99bd'], [1, '#232a47']]} /><clipPath id="m"><ellipse cx={PX} cy={MY} rx={520} ry={118} /></clipPath><clipPath id="sl"><path d="M300 620Q360 60 960 20T1620 620Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`rotate(${-rot} ${PX} ${PY})`}>{TR.map(([R, a, l, p], i) => { const A = pol(PX, PY, R, a / 57.3), B = pol(PX, PY, R, (a + l) / 57.3); return <path key={i} d={`M${A[0]} ${A[1]}A${R} ${R} 0 0 1 ${B[0]} ${B[1]}`} stroke={['#fff', '#bcd0ff', '#ffe3b0'][i % 3]} strokeWidth={1.5 + 2.6 * p} fill="none" strokeLinecap="round" opacity={0.35 + 0.5 * p} />; })}</g><circle cx={PX} cy={PY} r={5} fill="#fff" />
        {/* kubah terbuka */}<path d="M-20 1080V520Q60 240 330 60Q200 300 196 640L210 1080ZM1940 1080V520Q1860 240 1590 60Q1720 300 1724 640L1710 1080Z" fill="#141a3a" /><path d="M330 60Q200 300 196 640L236 640Q236 320 350 76ZM1590 60Q1720 300 1724 640L1684 640Q1684 320 1570 76Z" fill="#46548c" />{rg(4, (i) => <path key={i} d={`M${30 + i * 48} 1080V${470 - i * 90}M${1890 - i * 48} 1080V${470 - i * 90}`} stroke="#0c1030" strokeWidth={6} opacity={0.7} />)}
        <path d="M0 960H1920V1080H0Z" fill="#0d1230" /><path d="M0 960H1920" stroke="#3a477f" strokeWidth={5} />
        {/* pinggan berputar */}<ellipse cx={PX} cy={1010} rx={420} ry={40} fill="#04061a" opacity={0.7} /><path d={`M${PX - 90} 900h180l60 110h-300Z`} fill="url(#st)" /><path d={`M${PX - 560} ${MY}Q${PX - 380} 950 ${PX} 950T${PX + 560} ${MY}Z`} fill="url(#st)" />{rg(13, (i) => { const k = fr(i / 13 + t * 2), x = PX - 560 * Math.cos(Math.PI * k); return <path key={i} d={`M${x} ${MY + 10}Q${PX + (x - PX) * 0.85} 900 ${PX + (x - PX) * 0.3} 948`} stroke="#111733" strokeWidth={5} fill="none" opacity={0.6 * Math.sin(Math.PI * k)} />; })}
        <ellipse cx={PX} cy={MY} rx={560} ry={136} fill="#1b2243" /><ellipse cx={PX} cy={MY} rx={560} ry={136} fill="none" stroke="#aebbe0" strokeWidth={7} /><ellipse cx={PX} cy={MY} rx={520} ry={118} fill="url(#me)" />
        <g clipPath="url(#m)"><ellipse cx={PX} cy={MY + 30} rx={430} ry={80} fill="#1b2660" opacity={0.55} /><g transform={`translate(${PX} ${MY + 16}) scale(1 0.24)`}><g transform={`rotate(${rot})`}>{TR.slice(0, 56).map(([R, a, l, p], i) => { const q = R * 0.42, A = pol(0, 0, q, a / 57.3), B = pol(0, 0, q, (a + l) / 57.3); return <path key={i} d={`M${A[0]} ${A[1]}A${q} ${q} 0 0 1 ${B[0]} ${B[1]}`} stroke={['#fff', '#cfdcff', '#ffe9c4'][i % 3]} strokeWidth={4 + 5 * p} fill="none" strokeLinecap="round" opacity={0.9} />; })}</g>{rg(3, (i) => { const k = fr(t * 2 + i / 3); return <circle key={i} r={520 * k} fill="none" stroke="#fff" strokeWidth={6} opacity={0.3 * (1 - k)} />; })}</g><path d={`M${PX - 460} ${MY - 30}Q${PX - 200} ${MY - 112} ${PX + 80} ${MY - 104}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.75} /></g>
        {/* alur fokus */}<path d={`M${PX - 420} ${MY - 20}L${PX} 430L${PX + 420} ${MY - 20}Z`} fill="#bcd0ff" opacity={0.07 + 0.03 * wave(t, 2)} /><path d={`M${PX - 430} ${MY}L${PX - 34} 440M${PX + 430} ${MY}L${PX + 34} 440`} stroke="#8c99bd" strokeWidth={6} /><rect x={PX - 46} y={396} width={92} height={54} rx={10} fill="#39457a" /><rect x={PX - 46} y={396} width={92} height={12} rx={6} fill="#93a3d6" /><circle cx={PX} cy={452} r={15} fill="#8fe0ff" opacity={0.7 + 0.3 * wave(t, 4)} />
      </svg>
    </AbsoluteFill>
  );
};
