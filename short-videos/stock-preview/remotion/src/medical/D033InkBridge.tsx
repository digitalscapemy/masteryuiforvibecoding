import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Ambulans van dari sisi, menghadap kanan. Asal di tanah tengah, ~620 x 290. */
const Van: React.FC<{a: number; bob?: number; b?: number; body?: string; sh?: string; band?: string; band2?: string; glass?: string; cross?: string; lamp?: string}> = ({a, bob = 0, b = 0, body = '#f4f7f8', sh = '#c3ced6', band = '#f2c230', band2 = '#1f9d76', glass = '#26394d', cross = '#1f9d76', lamp = '#4db4ff'}) => (
  <g>
    <g transform={`translate(0 ${bob})`}>
      <path d="M-300 -52V-236Q-300 -262 -274 -262H88Q122 -262 144 -240L214 -160L284 -138Q306 -130 308 -104V-52Q308 -40 296 -40H-288Q-300 -40 -300 -52Z" fill={body} />
      <path d="M-300 -100H308V-52Q308 -40 296 -40H-288Q-300 -40 -300 -52Z" fill={sh} />
      <path d="M-300 -128H306Q308 -116 308 -100H-300Z" fill={band} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-300 + i * 56} -128h28v28h-28z`} fill={band2} />)}
      <path d="M96 -238H112Q124 -238 132 -228L188 -164Q190 -152 178 -152H96Q88 -152 88 -160V-230Q88 -238 96 -238Z" fill={glass} /><path d="M104 -230L150 -160H128L100 -204Z" fill="#fff" opacity={0.18} />
      <path d="M80 -250V-48M196 -150V-48M-60 -250V-48" stroke={sh} strokeWidth={3} fill="none" /><rect x={92} y={-92} width={26} height={7} rx={3} fill="#5d6b76" /><rect x={-50} y={-92} width={26} height={7} rx={3} fill="#5d6b76" />
      <rect x={-268} y={-232} width={96} height={54} rx={8} fill={glass} /><path d="M-258 -226L-232 -226L-256 -184H-264V-216Z" fill="#fff" opacity={0.16} />
      <path d={`M-124 -230h28v24h24v28h-24v24h-28v-24h-24v-28h24z`} fill={cross} transform="translate(98 0)" />
      <path d="M276 -128L306 -118V-100H280Q270 -112 276 -128Z" fill="#fff3c4" /><rect x={-300} y={-160} width={10} height={34} fill="#e2503f" />
      <rect x={300} y={-66} width={14} height={20} rx={4} fill="#59656f" /><rect x={-308} y={-66} width={14} height={20} rx={4} fill="#59656f" />
      <rect x={40} y={-282} width={74} height={20} rx={8} fill={lamp} opacity={0.45 + 0.55 * b} /><rect x={-282} y={-280} width={52} height={18} rx={8} fill={lamp} opacity={1 - 0.55 * b} />
      <path d="M150 -40A62 62 0 0 1 274 -40ZM-256 -40A62 62 0 0 1 -132 -40Z" fill="#11161c" />
    </g>
    {[212, -194].map((x) => <g key={x} transform={`translate(${x} -46)`}><circle r={48} fill="#1b2027" /><circle r={30} fill="#c9d2da" /><g transform={`rotate(${a})`}>{[0, 60, 120, 180, 240, 300].map((q) => <path key={q} transform={`rotate(${q})`} d="M-5 -11L-7 -26H7L5 -11Z" fill="#3b4650" />)}</g><circle r={8} fill="#3b4650" /></g>)}
  </g>
);

/** Dakwat sumi-e: jambatan gantung dalam kabus, satu ambulans merah kecil melintas. */
const spl = (seed: number) => L(40, seed, (r) => { const a = r() * TAU, d = r() ** 2 * 90; return [Math.cos(a) * d, Math.sin(a) * d * 0.6, 1 + r() * 5]; });
const SPL = spl(5);
export const D033InkBridge: React.FC = () => {
  const t = useT(), y0 = 700, x = mod(t) * 2500 - 290, K = '#23262b';
  const cable = (dy: number) => `M-200 ${430 + dy}Q60 ${690 + dy} 420 ${210 + dy}Q960 ${1060 + dy * 0.4} 1500 ${210 + dy}Q1860 ${690 + dy} 2120 ${430 + dy}`;
  const cy = (q: number) => { const f = (a: number, b: number, c: number, x0: number, x1: number, x2: number) => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2, xx = (1 - m) ** 2 * x0 + 2 * m * (1 - m) * x1 + m * m * x2; if (xx < q) lo = m; else hi = m; } return (1 - lo) ** 2 * a + 2 * lo * (1 - lo) * b + lo * lo * c; }; return q < 420 ? f(430, 690, 210, -200, 60, 420) : q < 1500 ? f(210, 1060, 210, 420, 960, 1500) : f(210, 690, 430, 1500, 1860, 2120); };
  const Mist: React.FC<{y: number; k: number; o: number; s: number; h: number}> = ({y, k, o, s, h}) => <g>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={mod(i / 5 + s + t * k) * 3000 - 540} cy={y + ((i * 47) % 60)} rx={560} ry={h} fill="url(#ms)" opacity={o} />)}</g>;
  const mt = (seed: number, y: number, a: number) => 'M-20 1080L' + L(17, seed, (r, i) => `${i * 122 - 20} ${y - Math.pow(Math.sin((i / 16) * Math.PI * 2.3 + seed) * 0.5 + 0.5, 1.6) * a - r() * a * 0.22}`).join('L') + 'L1960 1080Z';
  return (
    <Sv bg="#efece2">
      <defs><R id="bg" cx={0.55} cy={0.3} r={0.9} s="0 #fbf9f1, .6 #ebe7da, 1 #cfcabb" /><G id="m1" v s="0 #7d8388 .5, .5 #a9adad .2, .8 #a9adad 0" /><G id="m2" v s="0 #4b5157 .65, .4 #7d8388 .28, .75 #7d8388 0" /><R id="ms" s="0 #f7f4ea .95, .5 #f4f0e5 .6, 1 #f4f0e5 0" /><R id="sun" s="0 #d8402c, .9 #cf3a28, 1 #cf3a28 0" /><G id="tw" s="0 #15171a, .3 #3c4147, .6 #1c1f23, 1 #4b5157" /><G id="wt" v s="0 #9aa1a2 0, .4 #7f888b .4, 1 #3d454a .8" /><pattern id="pp" width={260} height={260} patternUnits="userSpaceOnUse">{L(90, 3, (r, i) => <path key={i} d={`M${r() * 260} ${r() * 260}q${r() * 16 - 8} ${r() * 9} ${r() * 26 - 13} ${r() * 14}`} stroke="#8a8370" strokeWidth={0.9} fill="none" opacity={0.22} />)}</pattern></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={1130} cy={230} r={92} fill="url(#sun)" opacity={0.9} />
      <path d={mt(2, 560, 330)} fill="url(#m1)" /><Mist y={500} k={1} o={0.8} s={0} h={80} /><path d={mt(5, 640, 300)} fill="url(#m2)" /><Mist y={610} k={-1} o={0.9} s={0.3} h={90} />
      <rect y={800} width={W} height={280} fill="url(#wt)" />{L(30, 8, (r, i) => { const y = 830 + r() * 230, w = 60 + r() * 260, xx = r() * W; return <path key={i} d={`M${xx + 26 * wave(t, 1, r())} ${y}q${w * 0.5} ${-6 + r() * 12} ${w} 0q${-w * 0.5} 8 ${-w} 0z`} fill={K} opacity={0.14 + r() * 0.3} />; })}
      {[420, 1500].map((q, i) => <g key={q}><path d={`M${q - 34} 960L${q - 22} 196H${q - 4}L${q - 8} 960ZM${q + 10} 960L${q + 6} 200H${q + 24}L${q + 36} 960Z`} fill="url(#tw)" /><path d={`M${q - 30} 330h62v15h-62zM${q - 30} 480h64v15h-64zM${q - 26} 190h54v18h-54z`} fill={K} /><g transform={`translate(${q + 50} ${300 + i * 90})`} opacity={0.5}>{SPL.slice(0, 20).map((s, j) => <circle key={j} cx={s[0] * 0.6} cy={s[1]} r={s[2] * 0.6} fill={K} />)}</g></g>)}
      <path d={cable(0)} stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={cable(-8)} stroke={K} strokeWidth={3} fill="none" opacity={0.5} />
      {N(52).map((i) => { const q = i * 38 - 20, c = cy(q); return Math.abs(q - 420) > 28 && Math.abs(q - 1500) > 28 && c < y0 - 4 ? <path key={i} d={`M${q} ${c}V${y0}`} stroke={K} strokeWidth={2.2 + (i % 3) * 0.5} opacity={0.7} /> : null; })}
      <g transform={`translate(${x} ${y0 - 4 + 1.2 * wave(t, 9)}) scale(.36)`}><Van a={mod(t * 20) * 360} b={0.5 + 0.5 * wave(t, 10)} body="#d8402c" sh="#a52c1c" band="#f7f2e4" band2="#23262b" glass="#23262b" cross="#f7f2e4" lamp="#f7f2e4" /></g>
      <path d={`M-20 ${y0}Q960 ${y0 - 10} 1940 ${y0 + 2}L1940 ${y0 + 26}Q960 ${y0 + 12} -20 ${y0 + 30}Z`} fill={K} /><path d={`M-20 ${y0 + 40}H1940`} stroke={K} strokeWidth={3} strokeDasharray="60 14 120 20" opacity={0.6} />
      <Mist y={850} k={1} o={0.95} s={0.1} h={76} /><Mist y={960} k={-2} o={0.6} s={0.55} h={90} />
      {[0, 1, 2, 3, 4].map((i) => { const bx = mod(i * 0.045 + t) * 2300 - 190, by = 330 - i * 26 + 18 * wave(t, 2, i / 5), f = 11 * wave(t, 8, i / 5); return <path key={i} d={`M${bx - 26} ${by - f}Q${bx - 10} ${by - 7} ${bx} ${by}Q${bx + 10} ${by - 7} ${bx + 26} ${by - f}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
      <rect width={W} height={H} fill="url(#pp)" />
    </Sv>
  );
};
