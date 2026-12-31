import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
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

/** Jam randik tanpa angka: ambulans kecil berlumba di sepanjang tepi muka jam bersama jarum. */
export const D038StopwatchRace: React.FC = () => {
  const t = useT(), cx = 1220, cy = 590, a = t * 360, arc = (r: number, a0: number, a1: number) => { const p = (q: number) => `${cx + r * Math.sin((q * Math.PI) / 180)} ${cy - r * Math.cos((q * Math.PI) / 180)}`; return `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`; };
  return (
    <Sv bg="#d8402f">
      <defs><R id="bg" cx={0.62} cy={0.5} r={0.8} s="0 #f4695a, .5 #dd4636, 1 #a3271f" /><G id="mt" d="0 0 1 1" s="0 #fffaf0, .3 #c9b698, .5 #fff6e4, .75 #a8926f, 1 #ecdcbd" /><R id="fc" cx={0.42} cy={0.36} r={0.75} s="0 #fffdf5, .7 #f6ecd6, 1 #dcc9a2" /><R id="sh" s="0 #5a0f0c .6, .7 #5a0f0c .3, 1 #5a0f0c 0" /><G id="gs" d="0 0 1 1" s="0 #fff .5, .35 #fff .06, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {N(30).map((i) => <path key={i} transform={`rotate(${i * 12 + t * 12} ${cx} ${cy})`} d={`M${cx - 26} ${cy - 1400}L${cx} ${cy}L${cx + 26} ${cy - 1400}Z`} fill="#fff" opacity={0.055} />)}
      {[0, 1, 2, 3, 4].map((i) => { const p = mod(i / 5 + t * 5), y = 300 + i * 120; return <path key={i} d={`M${620 - p * 420} ${y}H${620 - p * 420 - 190 * Math.sin(Math.PI * p)}`} stroke="#ffd9c8" strokeWidth={11} strokeLinecap="round" opacity={0.55 * Math.sin(Math.PI * p)} />; })}
      <ellipse cx={cx + 40} cy={cy + 56} rx={480} ry={470} fill="url(#sh)" />
      <g transform={`rotate(${1.2 * wave(t, 10)} ${cx} ${cy})`}>
        <rect x={cx - 42} y={cy - 556} width={84} height={130} fill="url(#mt)" /><rect x={cx - 74} y={cy - 566 + 9 * pulse(mod(t * 5), 0.1, 0.06)} width={148} height={58} rx={15} fill="url(#mt)" />{N(9).map((i) => <rect key={i} x={cx - 62 + i * 15} y={cy - 560 + 9 * pulse(mod(t * 5), 0.1, 0.06)} width={5} height={46} fill="#6d5a3a" opacity={0.45} />)}
        {[-42, 42].map((q) => <g key={q} transform={`rotate(${q} ${cx} ${cy})`}><rect x={cx - 19} y={cy - 494} width={38} height={76} fill="url(#mt)" /><rect x={cx - 34} y={cy - 510} width={68} height={34} rx={10} fill="url(#mt)" /></g>)}
        <circle cx={cx} cy={cy} r={436} fill="url(#mt)" /><circle cx={cx} cy={cy} r={404} fill="#5b4a30" /><circle cx={cx} cy={cy} r={396} fill="url(#fc)" />
        <path d={arc(334, 0, 359.9)} stroke="#e9dabb" strokeWidth={96} fill="none" /><path d={arc(334, 0, 359.9)} stroke="#fff" strokeWidth={5} strokeDasharray="34 18.46" fill="none" />
        {N(20).map((i) => { const w = 4.6, e = a - 14 - i * w; return <path key={i} d={arc(334, e - w, e)} stroke="#e0483a" strokeWidth={88 * (1 - i / 24)} fill="none" opacity={0.5 * (1 - i / 20)} />; })}
        {N(60).map((i) => <path key={i} transform={`rotate(${i * 6} ${cx} ${cy})`} d={`M${cx} ${cy - 276}v${i % 5 ? 16 : 36}`} stroke={i % 5 ? '#7d6a4a' : '#33291a'} strokeWidth={i % 5 ? 4 : 9} />)}
        <circle cx={cx} cy={cy + 126} r={74} fill="#f1e3c4" stroke="#7d6a4a" strokeWidth={4} />{N(12).map((i) => <path key={i} transform={`rotate(${i * 30} ${cx} ${cy + 126})`} d={`M${cx} ${cy + 62}v10`} stroke="#7d6a4a" strokeWidth={4} />)}<path transform={`rotate(${t * 360 * 5} ${cx} ${cy + 126})`} d={`M${cx - 4} ${cy + 140}L${cx} ${cy + 66}L${cx + 4} ${cy + 140}Z`} fill="#1f9d76" />
        <path d={plus(cx, cy - 130, 48)} fill="#1f9d76" />
        <g transform={`rotate(${a} ${cx} ${cy})`}><path d={`M${cx - 9} ${cy + 80}L${cx - 4} ${cy - 262}H${cx + 4}L${cx + 9} ${cy + 80}Z`} fill="#33291a" /><circle cx={cx} cy={cy + 66} r={18} fill="#33291a" /></g><circle cx={cx} cy={cy} r={24} fill="#e0483a" /><circle cx={cx} cy={cy} r={9} fill="#fff" />
        <g transform={`rotate(${a} ${cx} ${cy}) translate(${cx} ${cy - 298 + 1.5 * wave(t, 20)}) scale(.36)`}><Van a={mod(t * 12) * 360} b={0.5 + 0.5 * wave(t, 10)} /></g>
        <path d={`M${cx - 300} ${cy - 200}A360 360 0 0 1 ${cx + 60} ${cy - 356}Q${cx - 150} ${cy - 230} ${cx - 280} ${cy + 60}Q${cx - 350} ${cy - 60} ${cx - 300} ${cy - 200}Z`} fill="url(#gs)" />
      </g>
    </Sv>
  );
};
