import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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

/** Ambulans melintasi bandar basah waktu malam; tiga lapis bangunan bergerak tepat satu petak. */
type Bld = {x: number; w: number; h: number; win: [number, number, number][]};
const city = (seed: number, n: number, h0: number, h1: number, g: number): Bld[] => L(n, seed, (r, i) => {
  const w = W / n, h = h0 + r() * (h1 - h0), win: [number, number, number][] = [];
  for (let y = 22; y < h - 20; y += g) for (let x = 14; x < w - 20; x += g * 0.8) if (r() > 0.58) win.push([x, y, r()]);
  return {x: i * w, w: w - 4 + r() * 8, h, win};
});
const FAR = city(3, 15, 220, 520, 30), MID = city(9, 9, 160, 420, 42);
const RAIN = L(130, 5, (r) => [r() * 2100, r(), 26 + r() * 40, 3 + Math.floor(r() * 3), r()]);
const Row: React.FC<{b: Bld[]; s: number; y: number; c: string; lit: string[]; ww: number}> = ({b, s, y, c, lit, ww}) => (
  <g transform={`translate(${-s} 0)`}>{[0, W].map((o) => b.map((q, i) => (
    <g key={`${o}${i}`} transform={`translate(${q.x + o} ${y - q.h})`}><rect width={q.w} height={q.h} fill={c} />{i % 3 === 0 && <path d={`M${q.w * 0.5} 0v-46`} stroke={c} strokeWidth={5} />}
      {lit.map((l, k) => <path key={k} fill={l} d={q.win.filter((v) => Math.floor(v[2] * lit.length) === k).map((v) => `M${v[0]} ${v[1]}h${ww}v${ww * 1.3}h${-ww}z`).join('')} />)}</g>)))}</g>
);
export const D001NightAmbulance: React.FC = () => {
  const t = useT(), b = 0.5 + 0.5 * wave(t, 10), lamp = mod(t * 6) * 720;
  return (
    <Sv bg="#0a1230">
      <defs><G id="sky" v s="0 #060b22, .6 #16275a, 1 #3c4f8a" /><G id="road" v s="0 #1b2440, .25 #121a33, 1 #070b1a" /><R id="blue" s="0 #59b8ff .75, .4 #2f7dff .28, 1 #2f7dff 0" /><R id="amb" s="0 #ffd48a .8, .3 #ffb14a .3, 1 #ffb14a 0" /><G id="beam" s="0 #fff2c4 .6, 1 #fff2c4 0" /><G id="fade" v s="0 #121a33 .45, .55 #0b1127 .93, 1 #080d1e 1" /></defs>
      <rect width={W} height={840} fill="url(#sky)" />
      <Row b={FAR} s={mod(t) * W} y={800} c="#1b2a5a" lit={['#5b74b8', '#8597c9']} ww={9} />
      <Row b={MID} s={mod(t * 2) * W} y={810} c="#101b40" lit={['#ffcf7a', '#f79a4e', '#7fc4e8']} ww={15} />
      <rect y={790} width={W} height={36} fill="#26325c" /><rect y={822} width={W} height={260} fill="url(#road)" />
      {N(5).map((i) => { const x = i * 720 - lamp - 200; return <g key={i} transform={`translate(${x} 0)`}><path d="M0 822V420Q0 392 30 392H86" stroke="#0a1029" strokeWidth={12} fill="none" /><rect x={66} y={386} width={62} height={14} rx={6} fill="#ffe3ac" /><circle cx={98} cy={400} r={150} fill="url(#amb)" /><ellipse cx={98} cy={900} rx={64} ry={120} fill="url(#amb)" opacity={0.6} /></g>; })}
      <circle cx={1090} cy={530} r={430} fill="url(#blue)" opacity={0.35 + 0.65 * b} />
      <g transform="translate(1060 898) scale(1.35 -.92)"><Van a={mod(t * 24) * 360} b={b} /></g>
      <rect x={560} y={890} width={1000} height={190} fill="url(#fade)" />
      <ellipse cx={1070} cy={930} rx={520} ry={48} fill="url(#blue)" opacity={0.3 + 0.7 * b} />
      <path d="M1470 760L1920 690V960L1470 800Z" fill="url(#beam)" /><ellipse cx={1050} cy={892} rx={430} ry={15} fill="#04060f" opacity={0.75} />
      <g transform="translate(1060 894) scale(1.35)"><Van a={mod(t * 24) * 360} bob={wave(t, 9) * 1.6 + wave(t, 4)} b={b} /></g>
      {N(12).map((i) => <rect key={i} x={i * 240 - mod(t * 18) * 240 - 200} y={1006} width={130} height={9} rx={4} fill="#d8dff2" opacity={0.4} />)}
      {RAIN.map((q, i) => { const p = mod(q[1] + t * q[3] * 3); return <path key={i} d={`M${q[0] - p * 190} ${p * 1180 - 60}l${-q[2] * 0.17} ${q[2]}`} stroke="#b9d3ff" strokeWidth={1.8} opacity={0.18 + q[4] * 0.3} />; })}
      {L(26, 8, (r, i) => { const p = mod(r() + t * 5), x = i * 78 + r() * 40; return <ellipse key={i} cx={x} cy={900 + r() * 160} rx={4 + p * 24} ry={1 + p * 6} fill="none" stroke="#9fc4ff" strokeWidth={1.6} opacity={0.5 * (1 - p)} />; })}
    </Sv>
  );
};
