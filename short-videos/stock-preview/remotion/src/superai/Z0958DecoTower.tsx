// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 960;
/** menara art deco dengan pancaran cahaya: pancaran menyapu, lif cahaya naik. */
export const Z0958DecoTower: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, 420, 1150]} s={[[0, '#2b2413'], [0.5, '#14110b'], [1, '#080706']]} /><LG id="gd" h s={[[0, '#8a6420'], [0.3, '#f9e3a0'], [0.5, '#fff6d0'], [0.7, '#dba945'], [1, '#6d4c14']]} /><LG id="g2" s={[[0, '#fff0b8'], [0.5, '#d9a845'], [1, '#7a5518']]} /><LG id="dk" h s={[[0, '#17130c'], [0.5, '#2e2716'], [1, '#100d08']]} /><RG id="gl" s={[[0, '#fff6d0', 1], [0.3, '#ffdf8a', 0.5], [1, '#ffdf8a', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {rg(28, (i) => { const a = -Math.PI + (i + 0.5) * Math.PI / 28, w = 0.018 + 0.006 * Math.sin(i), k = 0.16 + 0.5 * Math.pow(0.5 + 0.5 * wave(t, 2, i / 14), 3); return <path key={i} d={`M${X} 250L${pol(X, 250, 1500, a - w).join(' ')}L${pol(X, 250, 1500, a + w).join(' ')}Z`} fill="#dba945" opacity={k * 0.75} />; })}{[-1, 1].map((s) => rg(2, (i) => { const a = -Math.PI / 2 + s * (0.55 + 0.35 * i + 0.16 * wave(t, 1, i * 0.5)); return <path key={`${s}${i}`} d={`M${X + s * (330 + i * 220)} 1000L${pol(X + s * (330 + i * 220), 1000, 1400, a - 0.05).join(' ')}L${pol(X + s * (330 + i * 220), 1000, 1400, a + 0.05).join(' ')}Z`} fill="#fff0b8" opacity={0.13} />; }))}
        {/* bandar */}{[-1, 1].map((s) => rg(6, (i) => { const w = 110 - i * 4, h = [430, 300, 380, 240, 320, 200][i], x = X + s * (300 + i * 120) - w / 2; return <g key={`${s}${i}`}><path d={`M${x} 1080V${1060 - h}H${x + w * 0.2}V${1030 - h}H${x + w * 0.35}V${1000 - h}H${x + w * 0.65}V${1030 - h}H${x + w * 0.8}V${1060 - h}H${x + w}V1080Z`} fill={i % 2 ? '#1b170e' : '#231d11'} stroke="#8a6420" strokeWidth={3} />{rg(4, (j) => <path key={j} d={`M${x + w * (0.2 + j * 0.2)} ${1090 - h}V1080`} stroke="#8a6420" strokeWidth={2.5} opacity={0.6} />)}{rg(Math.floor(h / 44), (j) => <rect key={`w${j}`} x={x + w * (0.25 + 0.2 * (j % 3)) + 2} y={1090 - h + j * 40} width={w * 0.1} height={20} fill="#ffdf8a" opacity={0.25 + 0.65 * (0.5 + 0.5 * wave(t, 1 + (j % 2), hs(i * s + 9, j)))} />)}</g>; }))}
        {/* menara utama */}{[[250, 1080, 640], [200, 1080, 520], [150, 1080, 420], [104, 1080, 330]].map(([w, b, y], i) => <g key={i}><rect x={X - w} y={y} width={2 * w} height={b - y} fill="url(#dk)" stroke="url(#gd)" strokeWidth={5} /><rect x={X - w - 7} y={y - 9} width={2 * w + 14} height={16} fill="url(#gd)" />{[-1, 1].map((s) => <path key={s} d={`M${X + s * (w - 22)} ${y + 20}V1080`} stroke="url(#g2)" strokeWidth={8} opacity={0.9} />)}</g>)}
        {rg(9, (i) => <rect key={i} x={X - 92 + i * 23} y={352} width={i % 2 ? 4 : 9} height={728} fill="url(#g2)" opacity={i % 2 ? 0.5 : 0.95} />)}{[0, 1, 2, 3].map((k) => <path key={k} d={`M${X - 88 + k * 2} ${470 + k * 150}L${X} ${410 + k * 150}L${X + 88 - k * 2} ${470 + k * 150}V${486 + k * 150}L${X} ${426 + k * 150}L${X - 88 + k * 2} ${486 + k * 150}Z`} fill="#fff0b8" />)}
        {[-176, -126, 126, 176].map((x, i) => rg(3, (j) => { const k = fr(t * 2 + j / 3 + i * 0.21), y = 1080 - (Math.abs(x) > 150 ? 530 : 630) * k; return <g key={`${i}${j}`} opacity={Math.min(1, k * 8, (1 - k) * 8)}><circle cx={X + x} cy={y} r={34} fill="url(#gl)" /><rect x={X + x - 8} y={y - 17} width={16} height={34} rx={4} fill="#fff6d0" /></g>; }))}
        <path d={`M${X - 84} 330L${X - 60} 268H${X + 60}L${X + 84} 330Z`} fill="url(#gd)" /><path d={`M${X - 54} 268A54 54 0 0 1 ${X + 54} 268Z`} fill="url(#dk)" stroke="url(#gd)" strokeWidth={5} />{rg(7, (i) => { const a = pol(X, 268, 50, -Math.PI + (i + 0.5) * Math.PI / 7); return <path key={i} d={`M${X} 268L${a[0]} ${a[1]}`} stroke="#f9e3a0" strokeWidth={4} />; })}<path d={`M${X - 9} 216L${X} 60L${X + 9} 216Z`} fill="url(#gd)" /><circle cx={X} cy={214} r={150 + 16 * wave(t, 3)} fill="url(#gl)" /><circle cx={X} cy={214} r={17} fill="#fff" /><circle cx={X} cy={58} r={40} fill="url(#gl)" opacity={0.6 + 0.4 * wave(t, 4)} />
        {[[40, 40, 1, 1], [1880, 40, -1, 1], [40, 1040, 1, -1], [1880, 1040, -1, -1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} fill="none" stroke="#dba945" strokeWidth={5}><path d="M0 170V0H170M18 140V18H140M0 90Q60 90 60 60T90 60Q90 0 90 0" /><path d="M36 36L74 74" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
