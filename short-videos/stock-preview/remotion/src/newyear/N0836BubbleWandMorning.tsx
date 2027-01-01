import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gelung sabun meniup buih besar: filem sabun mengembang jadi buih. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0836BubbleWandMorning: React.FC = () => {
  const t = useT();
const cy = (n: number, i: number) => md(t * n + i);
const bub = (x: number, y: number, r: number, k: number, o = 1) => { const wq = 1 + 0.05 * wave(t, 3, k * 0.3); return <g key={k} transform={`translate(${x} ${y}) scale(${r / 100 * wq} ${r / 100 / wq})`} opacity={o}><circle r={100} fill="url(#b)" /><circle r={98} fill="none" stroke="url(#e)" strokeWidth={5} /><path d="M-70 -34A78 78 0 0 1 -24 -74" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={-76} cy={-12} r={6} fill="#fff" /><path d="M46 66A80 80 0 0 0 76 30" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /><path d={`M-60 ${30 + 9 * wave(t, 2, k * 0.2)}C-20 6 30 58 72 ${20 - 9 * wave(t, 2, k * 0.2)}`} stroke="#9fe0e6" strokeWidth={13} fill="none" opacity={0.28} strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill style={{background: '#f4c9b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8fa6bb #c9bdc0:0.4 #f6cdb2:0.72 #ffe6cd" /><RG id="b" s="#ffffff@0.03 #ffffff@0.05:0.62 #ffc9e6@0.34:0.86 #a9e6f2@0.55" /><LG id="e" s="#ffd6ec #a9f0f2:0.35 #fff3b0:0.65 #d0b8ff" a={35} /><RG id="g" s="#fff6e0@0.95 #ffe3c0@0.4:0.4 #ffe3c0@0" /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={620} cy={720} r={560} fill="url(#g)" />
<path d="M0 800C300 740 560 780 900 760S1500 720 1920 790V1080H0Z" fill="#c3a5a6" opacity={0.6} /><path d="M0 860C400 800 800 880 1200 830S1700 820 1920 860V1080H0Z" fill="#94869a" opacity={0.7} /><g fill="#6b6f87"><path d="M0 940C500 890 1300 950 1920 920V1080H0Z" />{rep(70, (i) => { const x = i * 28, h = 50 + (i * 37) % 70, l = 13 * wave(t, 2, x / 1400); return <path key={i} d={`M${x - 6} 946Q${x} ${946 - h * 0.6} ${x + l} ${946 - h}Q${x + 7} ${946 - h * 0.5} ${x + 7} 946Z`} />; })}</g>
{rep(14, (i) => { const k = cy(1, i / 14), x = 760 + k * (640 + (i * 97) % 560) + 50 * Math.sin(TAU * (k + i * 0.3)), y = 560 - k * (260 + (i * 61) % 330) + 30 * Math.sin(TAU * (k * 2 + i * 0.17)); return bub(x, y, (44 + (i * 29) % 84) * Math.min(1, k * 7), i + 3, Math.sin(Math.PI * Math.min(1, k * 1.0)) ** 0.5); })}
{(() => { const k = cy(2, 0), g = ss(0, 0.62, k), s = 60 + 130 * g, off = ss(0.66, 1, k); return <>{k < 0.66 && <path d={`M560 470C${600 + 200 * g} ${430 - 80 * g} ${640 + 330 * g} ${500 - 40 * g} ${640 + 300 * g} ${560}S${600 + 180 * g} ${720 + 30 * g} 560 680Z`} fill="url(#b)" stroke="url(#e)" strokeWidth={7} transform={`translate(0 ${5 * wave(t, 6)})`} />}{k >= 0.66 && bub(760 + off * 300, 560 - off * 170, s + 8 * Math.sin(off * 20) * (1 - off), 40, 1 - ss(0.72, 1, off))}</>; })()}
<g transform={`translate(560 575) rotate(${3 * wave(t, 2)})`}><path d="M-16 100L-56 470H-20L16 104Z" fill="#4f5570" /><ellipse rx={44} ry={124} fill="url(#b)" /><ellipse rx={44} ry={124} fill="none" stroke="#4f5570" strokeWidth={17} />{rep(15, (i) => <circle key={i} cx={Math.cos(i * 0.419) * 52} cy={Math.sin(i * 0.419) * 133} r={7} fill="#4f5570" />)}<ellipse rx={35} ry={114} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} /></g>
<g transform="translate(500 1000)"><path d="M-70 -90H70L62 70H-62Z" fill="#4f5570" /><ellipse cy={-90} rx={70} ry={15} fill="#7a809a" />{rep(5, (i) => <circle key={i} cx={-40 + i * 20} cy={-94 - 5 * wave(t, 3, i * 0.2)} r={13} fill="#fff" opacity={0.65} />)}</g>
{rep(18, (i) => { const k = cy(1, i * 0.131); return <circle key={i} cx={(i * 271) % 1900} cy={960 - k * 900} r={3 + (i % 3) * 2} fill="#fff" opacity={0.5 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
