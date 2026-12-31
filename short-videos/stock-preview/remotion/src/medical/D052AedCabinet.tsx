import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Kabinet AED pada dinding lobi: pintu kaca berayun buka tutup, hati dan petir berdenyut. */
export const D052AedCabinet: React.FC = () => {
  const t = useT(), o = win(t, 0.1, 0.36, 0.64, 0.9), a = o * 1.95, c = Math.cos(a), d = Math.sin(a), b = mod(t * 10), bt = 1 + 0.09 * (Math.exp(-((b - 0.15) ** 2) / 0.005) + 0.6 * Math.exp(-((b - 0.38) ** 2) / 0.006));
  const x0 = 420, y0 = 210, w = 620, h = 690, m = y0 + h / 2, q = (u: number, v: number): [number, number] => { const k = 1 + 0.24 * d * u; return [x0 + w * c * u, m + (h * v - h / 2) * k]; };
  const heart = 'M0 54C-78 -4 -76 -66 -34 -66C-14 -66 -4 -54 0 -40C4 -54 14 -66 34 -66C76 -66 78 -4 0 54Z';
  return (
    <Sv bg="#e6f1ea">
      <defs><G id="wl" d="0 0 1 1" s="0 #f7fbf6, 1 #c3dccd" /><G id="fl" v s="0 #a5c4b2, 1 #7fa692" /><G id="in" v s="0 #1c4a3c, 1 #0f3027" /><G id="cs" v s="0 #ffcb3d, 1 #eda21c" /><R id="gw" s="0 #c9ffe0 .9, 1 #7dffb4 0" /><R id="sh" s="0 #2c5a48 .45, 1 #2c5a48 0" /></defs>
      <rect width={W} height={H} fill="url(#wl)" /><path d="M1240 0L1920 0V640L1500 900H700Z" fill="#fff" opacity={0.32} /><rect y={960} width={W} height={120} fill="url(#fl)" /><rect y={944} width={W} height={18} fill="#fff" />
      <g transform="translate(1660 958)"><ellipse rx={170} ry={20} fill="url(#sh)" /><path d="M-70 0L-88 -170H88L70 0Z" fill="#f3efe4" /><path d="M20 0L30 -170H88L70 0Z" fill="#d9d2bf" />{[-70, -46, -24, 0, 26, 48, 70].map((g, i) => <path key={i} transform={`translate(0 -166) rotate(${g + 2.4 * wave(t, 2, i / 7)})`} d={`M0 0Q-56 ${-160 - (i % 3) * 40} 0 ${-300 - (i % 3) * 50}Q56 ${-160 - (i % 3) * 40} 0 0Z`} fill={i % 2 ? '#2f8f63' : '#4fb27f'} />)}</g>
      <rect x={x0 + 26} y={y0 + 34} width={w + 20} height={h + 16} rx={40} fill="#2c5a48" opacity={0.22} /><circle cx={730} cy={560} r={620} fill="url(#gw)" opacity={0.6 * o} />
      <rect x={x0 - 30} y={y0 - 30} width={w + 60} height={h + 60} rx={44} fill="#1f9d6b" /><rect x={x0 - 30} y={y0 - 30} width={w + 60} height={26} rx={13} fill="#5fd3a0" opacity={0.6} /><rect x={x0} y={y0} width={w} height={h} rx={22} fill="url(#in)" /><rect x={x0 + 24} y={y0 + 18} width={w - 48} height={12} rx={6} fill={mix('#3f6a5a', '#eafff2', o)} />
      <path d={`M${x0} ${y0 + 590}H${x0 + w}V${y0 + 616}H${x0}Z`} fill="#3a7a64" />
      <g transform={`translate(${x0 + w / 2} ${y0 + 360})`}><path d="M-84 -196Q-84 -250 -40 -250H40Q84 -250 84 -196" stroke="#2b2b2b" strokeWidth={26} fill="none" /><rect x={-210} y={-200} width={420} height={430} rx={52} fill="url(#cs)" /><rect x={-210} y={-200} width={420} height={60} rx={30} fill="#fff" opacity={0.22} /><rect x={-172} y={-150} width={344} height={240} rx={28} fill="#fff8e2" />
        <g transform={`translate(0 -22) scale(${1.35 * bt})`}><path d={heart} fill="#e0483a" /><path d="M10 -40L-22 4H-3L-12 38L24 -10H4Z" fill="#fff" /></g>
        <rect x={-170} y={120} width={150} height={76} rx={14} fill="#1d2b27" /><path d="M-160 160h30l10 -26l16 48l12 -22h50" pathLength={1} stroke="#6dffb8" strokeWidth={6} fill="none" strokeDasharray=".5 .5" strokeDashoffset={-t * 10} /><circle cx={52} cy={158} r={30} fill="#1f9d6b" /><circle cx={136} cy={158} r={36} fill="#c9371f" /><circle cx={136} cy={154} r={30} fill={mix('#e0483a', '#ff9a70', Math.max(0, bt - 1) * 10)} /><path d="M140 138L126 158H137L132 174L148 152H137Z" fill="#fff" /></g>
      <path d={P([q(0, 0), q(1, 0), q(1, 1), q(0, 1)])} fill="#dff7ea" opacity={0.2} /><path d={P([q(0.08, 0.05), q(0.42, 0.05), q(0.2, 0.95), q(0.08, 0.95)])} fill="#fff" opacity={0.24} />
      <path d={P([q(0, 0), q(1, 0), q(1, 1), q(0, 1)]) + P([q(0.07, 0.06), q(0.07, 0.94), q(0.93, 0.94), q(0.93, 0.06)])} fillRule="evenodd" fill={c > 0 ? '#f4fbf7' : '#cfe2d8'} stroke="#a9cbb9" strokeWidth={3} /><path d={P([q(0.945, 0.44), q(0.985, 0.44), q(0.985, 0.56), q(0.945, 0.56)])} fill="#1f9d6b" />{[0.12, 0.88].map((v) => <rect key={v} x={x0 - 16} y={y0 + h * v - 30} width={26} height={60} rx={8} fill="#7f9b8d" />)}
      <g transform={`translate(${x0 + w / 2} 108)`}><rect x={-150} y={-74} width={300} height={124} rx={26} fill="#1f9d6b" /><g transform="translate(-60 -8) scale(.72)"><path d={heart} fill="#fff" /><path d="M10 -40L-22 4H-3L-12 38L24 -10H4Z" fill="#1f9d6b" /></g><path d={plus(66, -12, 38)} fill="#fff" /></g>
      {[0, 1, 2].map((i) => { const p = mod(i / 3 + t * 3); return <circle key={i} cx={x0 + w / 2} cy={96} r={150 + p * 130} fill="none" stroke="#1f9d6b" strokeWidth={5 * (1 - p)} opacity={0.4 * (1 - p)} />; })}
    </Sv>
  );
};
