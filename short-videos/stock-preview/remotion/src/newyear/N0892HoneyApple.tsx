import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** madu menitis atas hirisan epal: madu melilit penceduk. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0892HoneyApple: React.FC = () => {
  const t = useT();
const dr = (x: number, y0: number, l: number, p: number, w: number) => { const k = md(t * 2 + p), h = l * (0.5 + 0.5 * k); return <path key={`${x}${p}`} d={`M${x - w} ${y0}C${x - w * 0.7} ${y0 + h * 0.5} ${x - w * 0.34} ${y0 + h * 0.8} ${x - w * 0.4} ${y0 + h}a${w * 0.4} ${w * 0.5} 0 0 0 ${w * 0.8} 0C${x + w * 0.34} ${y0 + h * 0.8} ${x + w * 0.7} ${y0 + h * 0.5} ${x + w} ${y0}Z`} fill="url(#h)" />; };
const y1 = 392, x0 = 1130, strand = Array.from({length: 31}, (_, i) => { const u = i / 30; return [x0 + 26 * u * Math.sin(TAU * (u * 2.4 - t * 3)) * (u > 0.72 ? (u - 0.72) * 5 : 0), y1 + u * 352]; });
  return (
    <AbsoluteFill style={{background: '#f2f0ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#fbfaf6 #e6e2d8" a={50} /><LG id="h" s="#ffd25a #f0a11f:0.5 #c26a0a" /><LG id="g" s="#fff2b0 #ffc43a:0.3 #e48f12:0.7 #b9600a" a={0} /><RG id="a" s="#ff8a76 #d92f34:0.45 #8f1420" cx={0.36} cy={0.3} r={0.8} /><LG id="d" s="#e0a868 #a8683a:0.5 #7a4622" /><RG id="p" s="#fffdf0 #fbeec2:0.8 #ecd48a" /><LG id="m" s="#ffffff #dcdcd8" /></defs>
<rect {...R(W, H)} fill="url(#w)" />{rep(9, (i) => <path key={i} d={`M${-100 + i * 260} -20C${40 + i * 260} 300 ${-60 + i * 250} 640 ${140 + i * 260} 1100`} stroke="#cfcac0" strokeWidth={i % 3 ? 3 : 9} fill="none" opacity={0.5} />)}
<path d="M0 820H1920V1080H0Z" fill="url(#m)" /><path d="M0 820H1920V834H0Z" fill="#fff" />{rep(7, (i) => <path key={i} d={`M${i * 300 - 60} 834C${i * 300 + 80} 900 ${i * 300 + 20} 980 ${i * 300 + 180} 1080`} stroke="#c3c1ba" strokeWidth={i % 2 ? 3 : 8} fill="none" opacity={0.6} />)}
<Sh x={1130} y={936} rx={440} ry={40} o={0.4} /><ellipse cx={1120} cy={904} rx={420} ry={64} fill="#dfe6ea" /><ellipse cx={1120} cy={894} rx={420} ry={62} fill="#fff" /><ellipse cx={1120} cy={890} rx={350} ry={44} fill="#edf1f3" /><ellipse cx={1120} cy={896} rx={250 + 10 * wave(t, 1)} ry={32} fill="#e89a1c" /><ellipse cx={1100} cy={890} rx={190} ry={18} fill="#ffd25a" opacity={0.7} />
{[[930, 800, -24, 1], [1330, 806, 22, 1], [1130, 790, 0, 1.22]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-176 -40C-176 70 -90 110 0 110S176 70 176 -40C120 -66 -120 -66 -176 -40Z" fill="url(#a)" stroke="#8f1420" strokeWidth={3} /><path d="M-176 -40C-120 -92 120 -92 176 -40C120 10 -120 10 -176 -40Z" fill="url(#p)" stroke="#e0c070" strokeWidth={3} /><path d="M-60 -42C-40 -62 40 -62 60 -42C40 -22 -40 -22 -60 -42Z" fill="#f2dc9a" />{[-26, 26].map((q) => <path key={q} d="M0 -12C9 -6 9 6 0 12C-9 6 -9 -6 0 -12Z" transform={`translate(${q} -42) rotate(70)`} fill="#5b2c14" />)}</g>)}
<path d={`M970 752C1010 712 1250 712 1290 752C1296 776 1270 782 1262 776H1000C984 782 960 776 970 752Z`} fill="url(#h)" />{[[1000, 766, 92, 0.1, 13], [1066, 770, 126, 0.45, 16], [1196, 770, 108, 0.7, 14], [1256, 764, 80, 0.25, 11]].map(([x, y, l, p, w]) => dr(x, y, l, p, w))}<ellipse cx={1090} cy={738} rx={80} ry={9} fill="#fff6c8" opacity={0.9} />
<path d={'M' + strand.map(([x, y], i) => `${(x - 17 + 8 * (i / 30)).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'L' + [...strand].reverse().map(([x, y], i) => `${(x + 17 - 8 * (1 - i / 30)).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z'} fill="url(#g)" /><path d={'M' + strand.map(([x, y]) => `${(x - 5).toFixed(1)} ${y.toFixed(1)}`).join('L')} stroke="#fff6c8" strokeWidth={4} fill="none" opacity={0.85} />
{[0, 1, 2].map((i) => <ellipse key={i} cx={1130 + 8 * wave(t, 3, i * 0.3)} cy={738 - i * 12} rx={54 - i * 15} ry={11 - i * 2} fill={i % 2 ? '#ffd25a' : '#f5ae2a'} />)}
<g transform={`rotate(${1.6 * wave(t, 1)} 1130 250)`}><path d="M1160 220L1640 -40L1662 -2L1184 262Z" fill="url(#d)" /><path d="M1172 226L1644 -30" stroke="#f6d3a0" strokeWidth={7} opacity={0.7} /><g transform="translate(1130 250) rotate(-28)">{rep(7, (i) => { const x = -90 + i * 30, h = 84 - Math.abs(i - 3) * 9; return <g key={i}><rect x={x - 13} y={-h} width={26} height={h * 2} rx={13} fill="url(#d)" stroke="#6b3a18" strokeWidth={3} /><ellipse cx={x - 4} cy={-h * 0.5} rx={5} ry={h * 0.3} fill="#ffe7b8" opacity={0.45} /></g>; })}</g><path d="M1016 306C1010 220 1090 140 1190 140C1250 170 1236 260 1200 320C1180 400 1150 420 1128 420C1104 420 1096 380 1070 370C1040 366 1022 350 1016 306Z" fill="url(#h)" opacity={0.72} /><path d="M1046 300C1046 240 1100 184 1160 172" stroke="#fff6c8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.8} /></g>
{rep(7, (i) => { const k = md(t + i / 7); return <circle key={i} cx={260 + i * 90 + 30 * wave(t, 1, i * 0.2)} cy={760 - k * 620} r={4 + (i % 3) * 3} fill="#f6c04a" opacity={0.45 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
