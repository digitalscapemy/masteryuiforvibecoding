import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buaian berhias bunga di bawah pokok rendang, gaya cat air: sapuan lut sinar berlapis dan kelopak luruh. */
const blob = (r: () => number, R: number, n = 11, j = 0.3) => { const p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = R * (1 - j / 2 + r() * j); return [Math.cos(a) * q, Math.sin(a) * q * 0.86]; }); return p.map((v, i) => { const m = p[(i + 1) % n], x = (v[0] + m[0]) / 2, y = (v[1] + m[1]) / 2; return i === 0 ? `M${(p[n - 1][0] + v[0]) / 2} ${(p[n - 1][1] + v[1]) / 2}Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}` : `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join('') + 'Z'; };
type Bl = {x: number; y: number; d: string; c: string; o: number; p: number};
const CAN: Bl[] = (() => { const r = mulberry32(51); return Array.from({length: 120}, (_, i) => { const a = Math.PI + r() * Math.PI, q = 0.25 + r() * 0.75; return {x: 560 + Math.cos(a) * 700 * q + (r() - 0.5) * 120, y: 330 + Math.sin(a) * 340 * q + (r() - 0.5) * 120, d: blob(r, 60 + r() * 100), c: ['#7fae6a', '#5b9469', '#a9c77a', '#3f7c62', '#cfdc8e', '#f2b8b5'][Math.floor(r() * (i > 60 ? 6 : 4))], o: 0.2 + r() * 0.22, p: r()}; }); })();
const GRD: Bl[] = (() => { const r = mulberry32(17); return Array.from({length: 46}, () => ({x: r() * W, y: 940 + r() * 130, d: blob(r, 90 + r() * 130, 12, 0.35), c: ['#b9d08a', '#8fb877', '#d9dc9b', '#a3c9a1'][Math.floor(r() * 4)], o: 0.22 + r() * 0.2, p: r()})); })();
const SKY: Bl[] = (() => { const r = mulberry32(3); return Array.from({length: 26}, () => ({x: 500 + r() * 1500, y: r() * 760, d: blob(r, 160 + r() * 240, 12, 0.4), c: ['#cfe6ea', '#fbe3d3', '#e3eef0', '#fff0dc'][Math.floor(r() * 4)], o: 0.3 + r() * 0.2, p: r()})); })();
const PET = (() => { const r = mulberry32(91); return Array.from({length: 44}, () => ({x: 60 + r() * 1300, y: r(), s: 0.7 + r() * 0.9, p: r(), k: 1 + Math.floor(r() * 2), c: ['#f3a6a8', '#f8c9c4', '#ee8f97'][Math.floor(r() * 3)]})); })();
const FL = (() => { const r = mulberry32(23); return Array.from({length: 26}, () => ({x: (r() - 0.5) * 36, a: r() * 360, s: 0.55 + r() * 0.75, c: Math.floor(r() * 4)})); })();
const Flower: React.FC<{s: number; c: number; a: number}> = ({s, c, a}) => { const C = [['#f0959b', '#fbd3cf'], ['#fff6ea', '#f3dcc8'], ['#f6b26b', '#fde0b4'], ['#c793c9', '#ecd2ec']][c]; return <g transform={`scale(${s}) rotate(${a})`}>{[0, 72, 144, 216, 288].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M0 0C-17 -12 -16 -36 0 -38C16 -36 17 -12 0 0Z" fill={C[1]} opacity={0.95} /><path d="M0 0C-9 -10 -8 -26 0 -30C8 -26 9 -10 0 0Z" fill={C[0]} opacity={0.6} /></g>)}<circle r={7} fill="#e9a53f" /></g>; };
const Leaf: React.FC<{x: number; y: number; a: number; s: number; c: string}> = ({x, y, a, s, c}) => <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0C14 -14 40 -14 54 0C40 14 14 14 0 0Z" fill={c} opacity={0.8} />;

export const M469FlowerSwing: React.FC = () => {
  const t = useT(), PX = 730, PY = 236, L = 520, a = 19 * wave(t, 3);
  const Bs: React.FC<{b: Bl[]; m: number}> = ({b, m}) => <g>{b.map((q, i) => <g key={i} transform={`translate(${q.x + m * wave(t, 1, q.p)} ${q.y + m * 0.4 * wave(t, 2, q.p)})`}><path d={q.d} fill={q.c} opacity={q.o} /><path d={q.d} fill="none" stroke={q.c} strokeWidth={3} opacity={q.o * 0.9} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#fdf8ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Bs b={SKY} m={14} />
        <g opacity={0.55}><path d="M900 900Q1100 760 1320 840T1920 780V960H900Z" fill="#a9cbbf" opacity={0.6} /><path d="M1100 910Q1400 820 1600 868T1920 850V960H1100Z" fill="#86b39f" opacity={0.6} />{[[1560, 846, 1], [1640, 852, 0.8], [1490, 850, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0L-2 -90H3L5 0Z" fill="#6c8f7a" />{[-160, -120, -80, -45, -15, 190].map((q) => <path key={q} transform={`translate(0 -90) rotate(${q + 3 * wave(t, 1, i * 0.2)})`} d="M0 0Q30 -20 62 6Q30 -4 0 0Z" fill="#6c9a83" />)}</g>)}</g>
        <Bs b={GRD} m={0} />
        <ellipse cx={PX - Math.sin((a * Math.PI) / 180) * 260} cy={968} rx={150} ry={20} fill="#4f7d5a" opacity={0.28} />
        {/* batang */}
        <path d="M180 990C250 880 240 700 262 560C280 420 220 330 150 250L200 232C260 290 300 330 318 390C340 320 420 250 640 214C740 200 860 196 960 226L956 250C860 232 740 236 650 258C480 300 396 400 398 560C400 720 420 880 520 990Q350 950 180 990Z" fill="#a9805f" opacity={0.75} /><path d="M300 980C320 820 300 640 330 520C350 430 440 320 640 250C480 300 396 400 398 560C400 720 420 880 520 990Q410 960 300 980Z" fill="#7a5640" opacity={0.5} />
        <path d="M262 900C280 760 270 640 290 540M340 930C350 800 332 680 352 560M232 940C262 860 262 780 268 700" stroke="#5f4030" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />
        <Bs b={CAN.slice(0, 64)} m={8} />
        {/* buaian */}
        <g transform={`rotate(${a} ${PX} ${PY})`}>
          {[-118, 118].map((x, k) => <g key={k}><path d={`M${PX + x * 0.86} ${PY - 14}L${PX + x} ${PY + L}`} stroke="#8a6446" strokeWidth={9} strokeLinecap="round" /><path d={`M${PX + x * 0.86} ${PY - 14}L${PX + x} ${PY + L}`} stroke="#d9b48c" strokeWidth={3} strokeDasharray="9 8" />
            {FL.slice(k * 13, k * 13 + 13).map((f, i) => { const y = 60 + i * 33, xx = PX + x * (0.86 + 0.14 * (y / L)) + f.x * 0.6; return <g key={i}><Leaf x={xx} y={PY + y} a={f.a} s={0.8} c={i % 2 ? '#6fa06a' : '#93b876'} /><Leaf x={xx} y={PY + y} a={f.a + 170} s={0.65} c="#5b9469" /><g transform={`translate(${xx} ${PY + y})`}><Flower s={f.s} c={f.c} a={f.a + 10 * wave(t, 3, i * 0.08)} /></g></g>; })}</g>)}
          <path d={`M${PX - 150} ${PY + L - 6}H${PX + 150}L${PX + 162} ${PY + L + 20}H${PX - 162}Z`} fill="#c4946a" /><path d={`M${PX - 162} ${PY + L + 20}H${PX + 162}V${PY + L + 36}H${PX - 162}Z`} fill="#8a5f41" />
          <path d={`M${PX - 100} ${PY + L - 8}C${PX - 112} ${PY + L - 52} ${PX - 60} ${PY + L - 62} ${PX} ${PY + L - 58}C${PX + 62} ${PY + L - 62} ${PX + 112} ${PY + L - 50} ${PX + 100} ${PY + L - 8}Z`} fill="#f6d9b8" /><path d={`M${PX - 92} ${PY + L - 22}Q${PX} ${PY + L - 2} ${PX + 92} ${PY + L - 22}`} stroke="#e58f86" strokeWidth={6} fill="none" opacity={0.7} />{[-60, -20, 20, 60].map((x, i) => <path key={i} transform={`translate(${PX + x} ${PY + L - 36})`} d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill="#e58f86" opacity={0.8} />)}
          {[-130, -96, 100, 134].map((x, i) => <g key={i}><path d={`M${PX + x} ${PY + L + 30}q${10 * wave(t, 3, 0.2 + i * 0.05)} 40 ${16 * wave(t, 3, 0.15 + i * 0.05)} ${66 + (i % 2) * 24}`} stroke="#7fae6a" strokeWidth={4} fill="none" /><g transform={`translate(${PX + x + 16 * wave(t, 3, 0.15 + i * 0.05)} ${PY + L + 96 + (i % 2) * 24})`}><Flower s={0.5} c={i % 4} a={i * 40} /></g></g>)}
        </g>
        <Bs b={CAN.slice(64)} m={11} />
        {PET.map((p, i) => { const u = (p.y + t) % 1, y = 260 + u * 760, x = p.x + 90 * u + 34 * wave(t, p.k * 2, p.p); return <path key={i} transform={`translate(${x} ${y}) rotate(${360 * (p.k * t + p.p)}) scale(${p.s} ${p.s * (0.4 + 0.6 * Math.abs(wave(t, p.k, p.p * 3)))})`} d="M0 -13C11 -10 13 6 0 14C-13 6 -11 -10 0 -13Z" fill={p.c} opacity={0.9 * Math.min(1, u * 8, (1 - u) * 6)} />; })}
        <g>{Array.from({length: 40}, (_, i) => { const x = (i * 383) % 1900, y = 1000 + ((i * 57) % 70), h = 34 + (i * 13) % 40, s = 8 * wave(t, 2, x / 1900); return <g key={i} opacity={0.75}><path d={`M${x} ${y}q${s * 0.3} ${-h * 0.6} ${s} ${-h}`} stroke="#5b9469" strokeWidth={4} fill="none" strokeLinecap="round" />{i % 4 === 0 && <g transform={`translate(${x + s} ${y - h})`}><Flower s={0.42} c={i % 3} a={i * 30} /></g>}</g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
