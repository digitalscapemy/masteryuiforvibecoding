import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const WV = (y: number, h: number, n: number) => { const w = W / n; return seq(n + 2).map((i) => { const x = (i - 1) * w; return `M${x} ${y}C${x + w * 0.2} ${y - h * 0.2} ${x + w * 0.34} ${y - h} ${x + w * 0.62} ${y - h}C${x + w * 0.84} ${y - h} ${x + w * 0.9} ${y - h * 0.66} ${x + w * 0.76} ${y - h * 0.56}C${x + w * 0.72} ${y - h * 0.7} ${x + w * 0.6} ${y - h * 0.66} ${x + w * 0.6} ${y - h * 0.5}C${x + w * 0.62} ${y - h * 0.16} ${x + w * 0.86} ${y - h * 0.02} ${x + w} ${y}V1100H${x}Z`; }).join(''); };
const FM = (y: number, h: number, n: number) => { const w = W / n; return seq(n + 2).flatMap((i) => { const x = (i - 1) * w; return [[0.62, 1], [0.72, 0.97], [0.8, 0.88], [0.84, 0.76], [0.8, 0.64], [0.52, 0.97], [0.43, 0.86]].map(([a, b]) => [x + w * a, y - h * b]); }); };
const ST = (y: number, h: number, n: number) => { const w = W / n; return seq(n + 2).map((i) => { const x = (i - 1) * w; return [0.16, 0.3, 0.44].map((q) => `M${x + w * q * 0.5} ${y + 40 + q * 60}C${x + w * (0.2 + q * 0.3)} ${y - h * 0.1 + q * 90} ${x + w * (0.36 + q * 0.2)} ${y - h * 0.8 + q * 130} ${x + w * 0.56} ${y - h * 0.84 + q * 130}`).join(''); }).join(''); };
export const X0105SnowHareRun: React.FC = () => {
  const t = useT();

  const q = mod(t * 10), c = Math.cos(TAU * q), s = Math.sin(TAU * q), air = Math.max(0, Math.sin(TAU * q + 0.6)), y = -62 * air, st = 1 + 0.13 * c, rot = -7 * Math.cos(TAU * q + 0.6), sh = mod(t * 3), K = '#1f2f5c';
  const leg = (x: number, yy: number, a: number, b: number, L: number, f: string) => <g transform={`translate(${x} ${yy}) rotate(${a})`}><path d={`M-17 -10C-20 ${L * 0.5} -10 ${L * 0.9} -6 ${L}H10C12 ${L * 0.7} 20 ${L * 0.3} 17 -10Z`} fill={f} stroke={K} strokeWidth={4} /><g transform={`translate(2 ${L - 4}) rotate(${b})`}><path d={`M-9 -4C-12 ${L * 0.4} -8 ${L * 0.7} -4 ${L * 0.78}C10 ${L * 0.86} 26 ${L * 0.8} 30 ${L * 0.72}C20 ${L * 0.6} 12 ${L * 0.5} 11 -4Z`} fill={f} stroke={K} strokeWidth={4} /></g></g>;
  return (
    <Svg bg="#efe3c8">
      <defs><LG id="s" c={['#6f8fb4', '#c3cfcc .4', '#efe3c8 .8']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{seq(36).map((i) => <path key={i} d={`M0 ${i * 31}H1920`} stroke="#7a6a48" strokeWidth={1} opacity={0.1} />)}<circle cx={1390} cy={330} r={150} fill="#d8553c" opacity={0.9} />
      {[[0, 210, 1], [0.5, 380, 1.3], [0.25, 120, 0.8]].map(([p, yy, k], i) => <g key={i} transform={`translate(${mod(p - t) * 2700 - 400} ${yy}) scale(${k})`}><path d="M-260 0H220Q250 0 250 -20Q250 -40 220 -40H90Q60 -40 60 -60Q60 -80 30 -80H-110Q-140 -80 -140 -60Q-140 -40 -170 -40H-230Q-262 -40 -260 0Z" fill="#f6eedb" opacity={0.85} stroke={K} strokeWidth={2.5} /></g>)}
      <path d="M0 700L260 560L420 640L700 420L960 650L1180 580L1400 660L1640 560L1920 690V1080H0Z" fill="#8fa6bb" stroke={K} strokeWidth={3} /><path d="M700 420L590 508L640 500L664 540L704 490L746 548L772 500L806 514Z" fill="#fbf6ea" stroke={K} strokeWidth={2.5} />
      <g transform={`translate(${-mod(t * 2) * (W / 5)} 0)`}><path d={WV(800, 130, 5)} fill="#c6d5dd" /><path d={WV(800, 130, 5).replace(/V1100H[^Z]*Z/g, "")} fill="none" stroke={K} strokeWidth={4} />{FM(800, 130, 5).map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={15} fill="#fbf6ea" stroke={K} strokeWidth={2.5} />)}</g>
      <g transform={`translate(880 ${700 + y})`}><ellipse cx={0} cy={168 - y} rx={200 - 70 * air} ry={15} fill={K} opacity={0.18} /><g transform={`rotate(${rot}) scale(${st} ${1 / Math.sqrt(st)})`}>
        {leg(-96, 30, 46 - 66 * c, 70 + 34 * c, 74, '#d9dfe2')}{leg(92, 44, 30 * c + 24, -18 + 24 * s, 62, '#d9dfe2')}<circle cx={-158} cy={-16} r={28} fill="#fbf6ea" stroke={K} strokeWidth={4} />
        <path d="M-150 20C-164 -40 -110 -88 -40 -76C20 -66 60 -50 110 -62C150 -64 160 -20 136 20C110 54 40 70 -40 66C-100 66 -142 56 -150 20Z" fill="#fbf6ea" stroke={K} strokeWidth={5} /><path d="M-140 30C-90 56 30 60 128 24C104 54 40 70 -40 66C-96 66 -132 56 -140 30Z" fill="#c9d3da" /><path d="M-128 -10C-120 -50 -70 -56 -44 -30C-20 0 -40 44 -84 52" fill="none" stroke={K} strokeWidth={4} /><path d="M-10 -52l16 8M10 -48l16 8M30 -46l14 8M-90 -58l10 -8M-70 -66l12 -6" stroke={K} strokeWidth={3} strokeLinecap="round" />
        {leg(-112, 32, 54 - 72 * c, 74 + 34 * c, 82, '#fbf6ea')}{leg(112, 44, 40 * c + 12, -14 + 28 * s, 66, '#fbf6ea')}
        <g transform={`translate(146 -70) rotate(${-rot * 0.8})`}><g transform={`rotate(${-8 - 10 * air})`}><path d="M-22 -22C-70 -50 -130 -92 -164 -84C-172 -64 -110 -28 -40 2Z" fill="#dfe5e6" stroke={K} strokeWidth={4} /><path d="M-10 -34C-46 -76 -98 -128 -134 -126C-146 -108 -90 -50 -28 -8Z" fill="#fbf6ea" stroke={K} strokeWidth={4.5} /><path d="M-36 -42C-66 -72 -96 -98 -120 -108" stroke="#e7a08c" strokeWidth={9} fill="none" strokeLinecap="round" /></g><path d="M-40 6C-44 -34 -6 -48 26 -38C56 -28 78 -6 80 12C80 34 40 42 6 42C-22 40 -38 30 -40 6Z" fill="#fbf6ea" stroke={K} strokeWidth={5} /><ellipse cx={28} cy={-10} rx={8} ry={9} fill="#b8321f" /><circle cx={31} cy={-13} r={2.6} fill="#fff" /><path d="M74 4l10 3l-8 8M58 18q34 2 54 -6M58 22q30 10 48 10" stroke={K} strokeWidth={3} fill="none" strokeLinecap="round" /></g></g></g>
      <g transform={`translate(${-sh * (W / 4)} 0)`}><path d={WV(930, 150, 4)} fill="#f6f1e4" /><path d={WV(930, 150, 4).replace(/V1100H[^Z]*Z/g, "")} fill="none" stroke={K} strokeWidth={5} /><path d={ST(930, 150, 4)} stroke="#6f8fb4" strokeWidth={6} fill="none" strokeLinecap="round" />{FM(930, 150, 4).map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={20} fill="#fffaf0" stroke={K} strokeWidth={3} />)}</g><g transform={`translate(${-mod(t * 4) * (W / 3)} 0)`}><path d={WV(1060, 130, 3)} fill="#31497a" /><path d={WV(1060, 130, 3).replace(/V1100H[^Z]*Z/g, "")} fill="none" stroke={K} strokeWidth={5} /><path d={ST(1060, 130, 3)} stroke="#c6d5dd" strokeWidth={6} fill="none" strokeLinecap="round" />{FM(1060, 130, 3).map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={25} fill="#fffaf0" stroke={K} strokeWidth={3.5} />)}</g>
      {rg(6, 70, (r, i) => { const p = mod(r() - t * (1 + (i % 2))); return <circle key={i} cx={p * 2000 - 40} cy={mod(r() + t) * 1120 - 20} r={4 + r() * 7} fill="#fffaf0" stroke={K} strokeWidth={1.6} />; })}
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={K} strokeWidth={5} opacity={0.75} />
    </Svg>
  );
};
