import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 620;
const T3 = [[196, 360, 118], [320, 520, 184], [470, 710, 258]].map(([a, b, w]) => `M${CX} ${a}L${CX + w - 18} ${b - 24}Q${CX + w} ${b} ${CX + w - 28} ${b}H${CX - w + 28}Q${CX - w} ${b} ${CX - w + 18} ${b - 24}Z`);
const Tube: React.FC<{d: string; c: string; k: number; w?: number}> = ({d, c, k, w = 11}) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#0b0812" strokeWidth={w + 7} opacity={0.6} transform="translate(8 12)" />{[80, 54, 34, 20].map((q, i) => <path key={q} d={d} stroke={c} strokeWidth={w + q} opacity={k * (0.05 + i * 0.045)} />)}<path d={d} stroke={mix('#3a3344', c, 0.25 + 0.75 * k)} strokeWidth={w} /><path d={d} stroke={mix('#5c5566', '#ffffff', k)} strokeWidth={w * 0.36} opacity={0.3 + 0.65 * k} /></g>;
const BR = rg(8, 480, (r, i) => { const row = Math.floor(i / 24), x = (i % 24) * 88 - (row % 2) * 44 - 40; return {x, y: row * 46, c: ['#2a1a2e', '#331f33', '#2f1c2c', '#251729'][Math.floor(r() * 4)]}; });
export const X0012NeonTree: React.FC = () => {
  const t = useT();

  const on = (i: number) => { const a = i * 0.07; return 0.1 + 0.9 * (mod(t) < 0.5 ? cl(1 - hold(t, 0.06, 0.07, a + 0.1, a + 0.105)) * (1 - 0.5 * pulse(t, a + 0.125, 0.008)) : 0.78 + 0.22 * wave(t, 4 + i * 2, 0.25)); };
  const all = (on(0) + on(1) + on(2)) / 3;
  const Sign = <g><Tube d={T3[2]} c="#25f59a" k={on(0)} /><Tube d={T3[1]} c="#25f59a" k={on(1)} /><Tube d={T3[0]} c="#25f59a" k={on(2)} /><Tube d={`M${CX - 30} 722V790H${CX + 30}V722`} c="#ffb347" k={on(0)} /><Tube d={`M${CX - 180} 640Q${CX} 560 ${CX + 196} 660`} c="#ff3fa4" k={on(1)} w={9} /><Tube d={`M${CX - 120} 462Q${CX} 400 ${CX + 134} 478`} c="#ff3fa4" k={on(2)} w={9} /><Tube d={star(CX, 146, 56, 24)} c="#ffe14d" k={on(3)} /></g>;
  return (
    <Svg bg="#160e1c">
      <defs><RG id="g" c={['#27e39a 0 .36', '#a13fd0 .5 .12', '#160e1c 1 0']} /><RG id="p" c={['#ff3fa4 0 .28', '#ff3fa4 1 0']} /><LG id="fl" c={['#0f0a18', '#1b1226']} /><LG id="fd" c={['#0f0a18 0 .35', '#0f0a18 1 .96']} /><LG id="sh" h c={['#0b0612 0 0', '#0b0612 .5 .1', '#0b0612 1 .65']} /></defs>
      {BR.map((b, i) => <rect key={i} x={b.x} y={b.y} width={84} height={42} rx={3} fill={b.c} />)}
      <ellipse cx={CX} cy={470} rx={780} ry={620} fill="url(#g)" opacity={0.25 + 0.75 * all} /><ellipse cx={CX} cy={560} rx={420} ry={300} fill="url(#p)" opacity={on(1)} /><rect width={W} height={H} fill="url(#sh)" />
      {Sign}
      {[[CX - 210, 712], [CX + 210, 712], [CX - 150, 522], [CX + 150, 522], [CX - 92, 362], [CX + 92, 362]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 9}v20`} stroke="#9c93ad" strokeWidth={7} strokeLinecap="round" />)}
      <path d={`M${CX + 30} 790C${CX + 120} 850 ${CX + 240} 800 ${CX + 300} 900`} stroke="#07050c" strokeWidth={6} fill="none" />
      <rect y={890} width={W} height={190} fill="url(#fl)" /><path d={`M0 890H${W}`} stroke="#4a3560" strokeWidth={3} />
      <g transform="translate(0 1560) scale(1 -0.84)" opacity={0.42} clipPath="inset(0)">{[T3[2]].map((d, i) => <path key={i} d={d} fill="none" stroke="#25f59a" strokeWidth={26} opacity={on(0) * 0.7} />)}<path d={`M${CX - 30} 722V790H${CX + 30}V722`} fill="none" stroke="#ffb347" strokeWidth={20} opacity={on(0)} /><path d={`M${CX - 180} 640Q${CX} 560 ${CX + 196} 660`} fill="none" stroke="#ff3fa4" strokeWidth={22} opacity={on(1)} /></g>
      <path d={`M0 870H${W}V892H0Z`} fill="#160e1c" opacity={0} /><rect y={892} width={W} height={188} fill="url(#fd)" />
      {rg(6, 46, (r, i) => { const y = 905 + r() * 165, x = CX + (r() - 0.5) * 1200; return <rect key={i} x={x + 10 * wave(t, 2, r())} y={y} width={60 + r() * 160} height={3} rx={1.5} fill={['#25f59a', '#ff3fa4', '#ffb347'][i % 3]} opacity={0.22 * all * (0.5 + 0.5 * wave(t, 3, r()))} />; })}
      {rg(9, 34, (r, i) => { const p = mod(r() + t * 2), x = r() * W, y = 915 + r() * 150; return <ellipse key={i} cx={x} cy={y} rx={p * 46} ry={p * 9} fill="none" stroke="#b9a5e0" strokeWidth={2} opacity={(1 - p) * 0.4} />; })}
    </Svg>
  );
};
