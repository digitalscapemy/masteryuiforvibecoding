import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: rumah kaca Victoria simetri, tingkap bumbung membuka dan menutup, cahaya bergerak merentasi kepingan kaca. */
const LEAD = '#17191f';
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const mix = (h: string, k: number) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => (k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c.map((v) => Math.round(v)).join(',')})`; };
const rnd = mulberry32(284);
// latar: keping radial dari matahari
const SUN = {x: 960, y: 250};
type Pc = {d: string; c: string; cx: number; cy: number; p: number};
const BG: Pc[] = (() => { const out: Pc[] = [], RR = [130, 260, 420, 600, 800, 1040, 1300], NA = 22, col = [['#ffd666', '#ffc13d'], ['#ffb347', '#ff9f55'], ['#f58a6b', '#f7a37a'], ['#d9709a', '#c65f9e'], ['#8a62b8', '#7a58b5'], ['#4d62b8', '#3f58ab']]; const j = Array.from({length: 8 * 23}, () => (rnd() - 0.5) * 0.09); const P = (r: number, a: number) => [SUN.x + Math.cos(a) * r, SUN.y + Math.sin(a) * r]; for (let k = 0; k < 6; k++) for (let i = 0; i < NA; i++) { const a0 = (i / NA) * TAU + j[k * 22 + i], i2 = (i + 1) % NA, a1 = ((i + 1) / NA) * TAU + j[k * 22 + i2], p = [P(RR[k], a0), P(RR[k + 1], a0), P(RR[k + 1], a1), P(RR[k], a1)]; const cx = (p[0][0] + p[2][0]) / 2, cy = (p[0][1] + p[2][1]) / 2; if (cy > 1150 || cy < -140) continue; out.push({d: `M${p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`, c: col[k][(i + k) % 2], cx, cy, p: rnd()}); } return out; })();
const GND: Pc[] = Array.from({length: 20}, (_, i) => { const x = i * 100 - 40; return {d: `M${x} 930L${x + 104} ${922 + (i % 3) * 8}L${x + 150 - (i % 2) * 60} 1090H${x - 20 + (i % 2) * 30}Z`, c: ['#3f9a55', '#2f8450', '#5fb35a', '#1f6b4a'][i % 4], cx: x + 50, cy: 1000, p: rnd()}; });

export const F284GlasshouseVents: React.FC = () => {
  const t = useT();
  const sh = (x: number, y: number, p: number) => 0.2 * wave(t, 1, -(x * 0.55 + y) / 1500) + 0.09 * wave(t, 2, p);
  const G: React.FC<{pts: number[][]; c: string; p?: number; w?: number}> = ({pts, c, p = 0, w = 8}) => { const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length; return <path d={`M${pts.map((q) => q.join(' ')).join('L')}Z`} fill={mix(c, sh(cx, cy, p))} stroke={LEAD} strokeWidth={w} strokeLinejoin="round" />; };
  const vent = (i: number) => ss((((t * 1 + 0.12 - Math.abs(i) * 0.05) % 1) - 0.05) / 0.22) * (1 - ss((((t + 0.12 - Math.abs(i) * 0.05) % 1) - 0.55) / 0.25));
  const AQ = ['#a8e6df', '#86d3d8', '#c4f0e2', '#73c2d0'];
  const plant = (x: number, y: number, s: number, k: number) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, k * 0.17) * 2.5})`}>{(k % 3 === 0 ? [-60, -30, 0, 30, 60] : [-50, -18, 18, 50]).map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0 0C-26 -40 -24 -96 0 -140C24 -96 26 -40 0 0Z" fill={mix(['#2f8f4e', '#54b35a', '#1f7348', '#86c94f'][(i + k) % 4], sh(x, y - 60, k * 0.2 + i * 0.1))} stroke={LEAD} strokeWidth={7} />)}{k % 3 === 1 && <g transform="translate(0 -118)">{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-20 -14 -18 -42 0 -48C18 -42 20 -14 0 0Z" fill={mix('#e8466b', sh(x, y, a / 360))} stroke={LEAD} strokeWidth={6} />)}<circle r={11} fill="#ffd34d" stroke={LEAD} strokeWidth={5} /></g>}</g>;
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g284"><stop offset="0" stopColor="#fff6cf" stopOpacity=".85" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="t284" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient></defs>
        {BG.map((b, i) => <path key={i} d={b.d} fill={mix(b.c, sh(b.cx, b.cy, b.p))} stroke={LEAD} strokeWidth={7} strokeLinejoin="round" />)}
        <circle cx={SUN.x} cy={SUN.y} r={130} fill={mix('#ffe98a', 0.25 + 0.15 * wave(t, 2))} stroke={LEAD} strokeWidth={9} /><circle cx={SUN.x} cy={SUN.y} r={420} fill="url(#g284)" opacity={0.42 + 0.12 * wave(t, 2)} />
        {GND.map((b, i) => <path key={i} d={b.d} fill={mix(b.c, sh(b.cx, b.cy, b.p))} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" />)}
        {/* pokok sipres sisi */}
        {[[330, 1], [210, 0.75], [1590, 1], [1712, 0.75]].map(([x, s], i) => <g key={i} transform={`translate(${x} 940) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 1.2})`}><rect x={-12} y={-40} width={24} height={46} fill="#7a4a2a" stroke={LEAD} strokeWidth={8} />{[0, 1, 2, 3].map((k) => { const y0 = -30 - k * 96, w = 66 - k * 13; return <g key={k}>{[-1, 1].map((q) => <path key={q} d={`M0 ${y0}C${q * w} ${y0} ${q * w} ${y0 - 70} ${q * w * 0.4} ${y0 - 110}L0 ${y0 - 96}Z`} fill={mix(q > 0 ? '#1f7348' : '#3f9a55', sh(x, 900 + y0, k * 0.2))} stroke={LEAD} strokeWidth={8} strokeLinejoin="round" />)}</g>; })}</g>)}
        {/* sayap kiri kanan */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}>
          {Array.from({length: 4}, (_, i) => { const x = 210 + i * 78; return <g key={i}><G pts={[[x, 620], [x + 78, 620], [x + 78, 700], [x, 700]]} c={AQ[i % 4]} p={i * 0.1} /><G pts={[[x, 700], [x + 78, 700], [x + 78, 890], [x, 890]]} c={AQ[(i + 2) % 4]} p={i * 0.2} />{(() => { const q = (i / 4), top0 = 470 + q * 30, top1 = 470 + (i + 1) * 7.5; return <G pts={[[x - 12 + i * 2, top0], [x + 60 + i * 5, top1 + 10], [x + 78, 620], [x, 620]]} c={['#5fb9c9', '#8fd8d2', '#4aa3bd', '#79cbd0'][i]} p={i * 0.15} />; })()}</g>; })}
          <path d="M198 470L542 508L528 624H206" stroke={LEAD} strokeWidth={13} fill="none" strokeLinejoin="round" />
          {plant(290, 890, 1.02, 0)}{plant(448, 890, 1.12, 1)}
          <path d="M200 890H530V932H200Z" fill={mix('#b5523b', 0.06 * wave(t, 1))} stroke={LEAD} strokeWidth={10} />{[270, 350, 430].map((x) => <path key={x} d={`M${x} 890v42`} stroke={LEAD} strokeWidth={7} />)}
        </g>)}
        {/* dewan tengah: dinding + kubah */}
        <path d="M738 890V430C738 300 830 170 960 150C1090 170 1182 300 1182 430V890Z" fill="#2a5b62" stroke={LEAD} strokeWidth={14} />
        {[-2, -1, 0, 1].map((i) => { const x = 960 + i * 108; return <g key={i}><G pts={[[x + 3, 430], [x + 105, 430], [x + 105, 560], [x + 3, 560]]} c={AQ[(i + 2) % 4]} p={i * 0.2 + 0.4} /><G pts={[[x + 3, 560], [x + 105, 560], [x + 105, 890], [x + 3, 890]]} c={AQ[(i + 4) % 4]} p={i * 0.3 + 0.4} /></g>; })}
        {[-3, -2, -1, 0, 1, 2].map((i) => { const X = (k: number, y: number) => { const w = y < 200 ? 60 : y < 300 ? 152 : 216; return 960 + (k / 3) * w; }; const c2 = ['#ffd666', '#8fd8d2', '#f58a9b', '#f58a9b', '#8fd8d2', '#ffd666'][i + 3]; return <g key={i}><G pts={[[X(i, 310), 310], [X(i + 1, 310), 310], [X(i + 1, 430), 430], [X(i, 430), 430]]} c={i % 2 ? '#5fb9c9' : '#a8e6df'} p={i * 0.2} /><G pts={[[X(i, 199), 192], [X(i + 1, 199), 192], [X(i + 1, 299), 310], [X(i, 299), 310]]} c={c2} p={i * 0.13} /></g>; })}
        {/* tingkap bumbung (awning) yang terbuka keluar */}
        {[-1.5, -0.5, 0.5, 1.5].map((i, k) => { const o = vent(i), x = 960 + i * 104, w = 92, h = 92, y = 326; return <g key={k}><rect x={x - w / 2} y={y} width={w} height={h} fill={mix('#10333a', 0.08)} stroke={LEAD} strokeWidth={8} /><path d={`M${x - w / 2 + 14} ${y + h}L${x - w / 2 - 4 * o} ${y + h - 34 * o + 0}M${x + w / 2 - 14} ${y + h}L${x + w / 2 + 4 * o} ${y + h - 34 * o}`} stroke="#c9a24a" strokeWidth={6} opacity={o} /><path d={`M${x - w / 2} ${y}H${x + w / 2}L${x + w / 2 + 16 * o} ${y + h - 46 * o}H${x - w / 2 - 16 * o}Z`} fill={mix('#d8fff2', -0.05 + 0.3 * o + sh(x, y, 0))} stroke={LEAD} strokeWidth={9} strokeLinejoin="round" /><path d={`M${x} ${y}V${y + h - 46 * o}`} stroke={LEAD} strokeWidth={6} /></g>; })}
        {plant(840, 890, 1.25, 1)}{plant(1080, 890, 1.25, 4)}{plant(960, 890, 1.55, 3)}
        <path d="M738 890H1182V936H738Z" fill={mix('#b5523b', 0.05)} stroke={LEAD} strokeWidth={11} />{[820, 900, 980, 1060, 1130].map((x) => <path key={x} d={`M${x} 890v46`} stroke={LEAD} strokeWidth={7} />)}
        <path d="M738 430V890M1182 430V890M730 430H1190" stroke={LEAD} strokeWidth={15} /><path d="M960 150V70M936 112H984M960 70l-14 22h28Z" stroke={LEAD} strokeWidth={13} fill="#ffd666" strokeLinejoin="round" />
        <rect width={W} height={H} fill="url(#t284)" /><rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={LEAD} strokeWidth={28} />
      </svg>
    </AbsoluteFill>
  );
};
