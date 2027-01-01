import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const Heart: React.FC<{s: number; n: number; k: number; A: string; B: string}> = ({s, n, k, A, B}) => {
  const w = s / n, out = (1 - k) * (s + 60), half = (c: string, d: string, v: boolean) => { const r = s / 2; return v ? <g><path d={`M0 0V${-r * 0 - 0}A${r} ${r} 0 0 1 ${s} 0Z`} fill={c} /><path d={`M${w * 0.5} -6A${r - w * 0.5} ${r - w * 0.5} 0 0 1 ${s - w * 0.5} -6`} stroke={d} strokeWidth={3} fill="none" opacity={0.5} /></g> : <g><path d={`M0 0A${r} ${r} 0 0 0 0 ${s}Z`} fill={c} /><path d={`M-6 ${w * 0.5}A${r - w * 0.5} ${r - w * 0.5} 0 0 0 -6 ${s - w * 0.5}`} stroke={d} strokeWidth={3} fill="none" opacity={0.5} /></g>; };
  return <g transform="rotate(45)"><g transform={`translate(${-s / 2 + 12} ${-s / 2 + 20})`} opacity={0.22} fill="#4a2a12"><path d={`M0 ${-out}A${s / 2} ${s / 2} 0 0 1 ${s} ${-out}V${s - out}H0Z`} /><path d={`M${-out} 0A${s / 2} ${s / 2} 0 0 0 ${-out} ${s}H${s - out}V0Z`} /></g><g transform={`translate(${-s / 2} ${-s / 2})`}>
    <g transform={`translate(0 ${-out})`}>{half(A, mix(A, '#3a0a10', 0.3), true)}</g><g transform={`translate(${-out} 0)`}>{half(B, mix(B, '#3a0a10', 0.3), false)}</g>
    {seq(n).map((i) => <rect key={`v${i}`} x={i * w + 1.5} y={-out - 1} width={w - 3} height={s} fill={A} />)}
    {seq(n).map((j) => <g key={`h${j}`}><rect x={-out - 1} y={j * w + 1.5} width={s} height={w - 3} fill={B} /><path d={`M${-out} ${j * w + w - 2}H${s - out}`} stroke="#3a0a10" strokeWidth={2} opacity={0.16} /></g>)}
    {seq(n).map((i) => seq(n).map((j) => { if ((i + j) % 2) return null; const y0 = j * w, a = Math.max(y0 - 1, -out), b = Math.min(y0 + w + 1, s - out); return b > a && i * w < s - out + w && <g key={`${i}-${j}`}><rect x={i * w + 1.5} y={a} width={w - 3} height={b - a} fill={A} />{b - a > w && <><path d={`M${i * w + 1.5} ${y0 - 1}h${w - 3}M${i * w + 1.5} ${y0 + w + 1}h${w - 3}`} stroke="#3a0a10" strokeWidth={3} opacity={0.22} /><path d={`M${i * w + 4} ${y0}v${w}`} stroke="#fff" strokeWidth={2} opacity={0.25} /></>}</g>; }))}
  </g></g>;
};
export const X0096WovenHearts: React.FC = () => {
  const t = useT();

  const k = (p: number) => 1 - hold(mod(t + p), 0.4, 0.54, 0.6, 0.84);
  return (
    <Svg bg="#e6cda8">
      <defs><RG id="v" c={['#fff 0 .35', '#fff .5 0', '#6b4420 1 .32']} x={0.45} y={0.35} r={0.85} /></defs>
      {seq(6).map((i) => <g key={i}><rect y={i * 184} width={W} height={182} fill={['#ead3b0', '#e2c79e', '#eed9b8'][i % 3]} /><path d={`M0 ${i * 184 + 182}H1920`} stroke="#b08a58" strokeWidth={4} />{seq(5).map((j) => <path key={j} d={`M0 ${i * 184 + 20 + j * 34}C600 ${i * 184 + 8 + j * 36} 1200 ${i * 184 + 34 + j * 32} 1920 ${i * 184 + 18 + j * 34}`} stroke="#c49f6c" strokeWidth={2} fill="none" opacity={0.45} />)}</g>)}<rect width={W} height={H} fill="url(#v)" />
      {[[250, 190, 30, '#2f7656'], [700, 950, -40, '#c9343a'], [180, 860, 70, '#c9343a'], [760, 130, -20, '#fdf8ee']].map(([x, y, a, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${+a + 2 * wave(t, 1, i / 4)})`}><rect x={-120} y={-14} width={250} height={30} fill="#4a2a12" opacity={0.2} /><rect x={-126} y={-22} width={250} height={30} fill={c as string} /></g>)}
      <g transform={`translate(1330 560) rotate(${1.5 * wave(t, 1)})`}><g transform="translate(0 30)"><Heart s={430} n={5} k={k(0)} A="#c9343a" B="#fdf8ee" /></g></g>
      <g transform={`translate(880 420) rotate(${-14 + 2 * wave(t, 1, 0.3)}) scale(.5)`}><Heart s={400} n={4} k={k(0.1)} A="#fdf8ee" B="#2f7656" /></g><g transform={`translate(1740 250) rotate(${16 + 2 * wave(t, 1, 0.6)}) scale(.46)`}><Heart s={400} n={4} k={k(0.18)} A="#c9343a" B="#f3c9a0" /></g>
    </Svg>
  );
};
