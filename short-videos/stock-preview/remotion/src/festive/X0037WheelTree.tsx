import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const CX = 640;
const WH = [[640, 292, 72, 1], [556, 452, 92, -1], [738, 454, 92, 1], [450, 640, 108, 1], [655, 640, 104, -1], [856, 642, 106, 1], [332, 850, 114, -1], [550, 852, 110, 1], [764, 852, 110, -1], [974, 850, 112, 1]];
const Wl: React.FC<{x: number; y: number; r: number; s: number; t: number; i: number}> = ({x, y, r, s, t, i}) => <g transform={`translate(${x} ${y})`}><ellipse cx={16} cy={18} rx={r} ry={r} fill="none" stroke="#1b1b20" strokeWidth={12} opacity={0.08} /><circle r={r} fill="none" stroke="#1b1b20" strokeWidth={11} /><circle r={r - 11} fill="none" stroke={i % 3 === 0 ? '#d8382f' : '#1b1b20'} strokeWidth={4} /><g transform={`rotate(${s * t * 360 * (i % 2 ? 2 : 1)})`}><path d={seq(24).map((k) => { const a = (k / 24) * TAU, b = a + (k % 2 ? 0.75 : -0.75); return `M${(Math.cos(b) * 11).toFixed(1)} ${(Math.sin(b) * 11).toFixed(1)}L${(Math.cos(a) * (r - 12)).toFixed(1)} ${(Math.sin(a) * (r - 12)).toFixed(1)}`; }).join('')} stroke="#1b1b20" strokeWidth={1.8} /><path d={`M${r - 32} -9L${r - 14} 0L${r - 32} 9Z`} fill="#d8382f" /><circle cx={-(r - 34)} r={8} fill="#f2b632" /><path d={`M0 ${r - 12}v-15`} stroke="#1b1b20" strokeWidth={5} /></g><circle r={13} fill="#fff" stroke="#1b1b20" strokeWidth={5} /><circle r={4} fill="#1b1b20" /></g>;
export const X0037WheelTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f4f3f0">
      <defs><LG id="b" c={['#ffffff', '#efeeea']} /><LG id="f" c={['#dcdad5', '#f0efec']} /><LG id="sp" c={['#fffbe9 0 .9', '#fffbe9 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={poly([[CX - 60, -10], [CX + 60, -10], [CX + 620, 980], [CX - 620, 980]])} fill="url(#sp)" /><rect y={975} width={W} height={105} fill="url(#f)" /><path d={`M0 975H${W}`} stroke="#1b1b20" strokeWidth={4} /><path d={`M0 958H${W}`} stroke="#1b1b20" strokeWidth={1.5} opacity={0.4} />
      <path d={`M${CX - 30} 0v20h60v-20`} fill="#1b1b20" /><path d={`M${CX - 24} 20l-10 34h68l-10 -34z`} fill="#1b1b20" />
      <ellipse cx={CX + 20} cy={1006} rx={470} ry={18} fill="#1b1b20" opacity={0.12} />
      <path d={poly([[640, 292], [556, 452], [450, 640], [332, 850]], false) + poly([[640, 292], [738, 454], [856, 642], [974, 850]], false) + poly([[556, 452], [655, 640], [764, 852]], false) + poly([[738, 454], [655, 640], [550, 852]], false)} stroke="#d8382f" strokeWidth={9} fill="none" strokeLinejoin="round" /><path d={`M332 850V990M974 850V990M655 640V990M270 990H394M912 990H1036M580 990H730`} stroke="#1b1b20" strokeWidth={9} strokeLinecap="round" />
      {WH.map(([x, y, r, s], i) => <Wl key={i} x={x} y={y} r={r} s={s} t={t} i={i} />)}
      <g transform={`translate(${CX} 158)`}><path d="M0 62V20" stroke="#1b1b20" strokeWidth={8} /><g transform={`rotate(${t * 120})`}>{seq(3).map((i) => <path key={i} transform={`rotate(${i * 120})`} d="M0 0V-52" stroke="#f2b632" strokeWidth={11} strokeLinecap="round" />)}{seq(3).map((i) => <path key={i} transform={`rotate(${i * 120 + 60})`} d="M0 0V-34" stroke="#f2b632" strokeWidth={8} strokeLinecap="round" />)}</g><circle r={13} fill="#fff" stroke="#1b1b20" strokeWidth={5} /></g>
      <g transform="translate(1540 800)" fill="none" stroke="#1b1b20" strokeWidth={5}><rect x={-170} y={50} width={340} height={26} fill="#fff" /><path d="M-140 76V175M140 76V175" /></g>
      <g transform="translate(1250 965)"><path d="M0 0V-90M-26 0H26" stroke="#1b1b20" strokeWidth={5} /><circle cy={-96} r={8} fill="#1b1b20" /><path d="M0 -84Q300 20 600 -84" stroke="#d8382f" strokeWidth={5} fill="none" /><path d="M600 0V-90M574 0H626" stroke="#1b1b20" strokeWidth={5} /><circle cx={600} cy={-96} r={8} fill="#1b1b20" /></g>
      {rg(4, 40, (r, i) => { const p = mod(r() + t * (1 + (i % 2))), x = CX + (r() - 0.5) * (200 + p * 1050); return <circle key={i} cx={x} cy={60 + p * 900} r={1.5 + r() * 2.5} fill="#c9b98a" opacity={0.5 * Math.sin(p * Math.PI)} />; })}
    </Svg>
  );
};
