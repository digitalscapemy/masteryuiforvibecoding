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
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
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

/** Garisan kontur bertingkat: ambulans mendaki jalan berliku pada waktu fajar, lampunya menyala di setiap selekoh. */
const KN: [number, number][] = [[260, 1130], [700, 1010], [1330, 1000], [1500, 930], [1330, 860], [640, 850], [470, 785], [640, 725], [1220, 715], [1350, 662], [1220, 612], [760, 602], [650, 560], [760, 520], [1080, 512], [1160, 476], [1080, 444], [900, 436]];
const CV = (() => { const o: [number, number][] = []; for (let i = 0; i < KN.length - 1; i++) { const p = [KN[Math.max(0, i - 1)], KN[i], KN[i + 1], KN[Math.min(KN.length - 1, i + 2)]]; for (let k = 0; k < 14; k++) { const s = k / 14, f = (a: number) => 0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * s + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * s * s + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * s ** 3); o.push([f(0), f(1)]); } } return o; })();
const wd = (y: number) => 10 + Math.pow(Math.max(0, (y - 400) / 700), 1.15) * 74;
const edge = (g: number) => { const A: [number, number][] = [], B: [number, number][] = []; CV.forEach((p, i) => { const a = CV[Math.max(0, i - 1)], b = CV[Math.min(CV.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (wd(p[1]) + g) / 2, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; A.push([p[0] + nx * w * 0.9, p[1] + ny * w * 0.62]); B.push([p[0] - nx * w * 0.9, p[1] - ny * w * 0.62]); }); return P([...A, ...B.reverse()]); };
const cont = (cx: number, top: number, w: number, k: number, n: number) => { const s = k / n, y = top + Math.pow(s, 1.1) * (1180 - top), hw = w * (0.2 + s * 0.86); const j = (q: number) => 16 * Math.sin(k * 1.9 + q * 2.6); return `M${cx - hw - 260 * s} 1100L${cx - hw} ${y + 190 + j(1)}L${cx - hw * 0.62} ${y + 118 + j(2)}L${cx - hw * 0.3} ${y + 44 + j(3)}L${cx - 6} ${y - 10}L${cx + hw * 0.24} ${y + 50 + j(4)}L${cx + hw * 0.58} ${y + 104 + j(5)}L${cx + hw} ${y + 196 + j(6)}L${cx + hw + 280 * s} 1100Z`; };
export const D044HairpinRoad: React.FC = () => {
  const t = useT(), n = 15, RD = React.useMemo(() => edge(8), []), RI = React.useMemo(() => edge(0), []);
  const at = (u: number) => { const f = Math.min(CV.length - 1.001, Math.max(0, u * (CV.length - 1))), i = Math.floor(f), k = f - i; return {x: CV[i][0] + (CV[i + 1][0] - CV[i][0]) * k, y: CV[i][1] + (CV[i + 1][1] - CV[i][1]) * k, dx: CV[i + 1][0] - CV[i][0], dy: CV[i + 1][1] - CV[i][1]}; };
  return (
    <Sv bg="#f8b888">
      <defs><G id="sk" v s="0 #234a78, .4 #6b86a6, .7 #f3ab85, 1 #ffd59a" /><R id="sun" s="0 #fff4cf, .13 #ffe2a4, .18 #ffca86 .6, 1 #ffb070 0" /><R id="hl" s="0 #fff6d0 .95, .3 #ffe08a .45, 1 #ffe08a 0" /><R id="bl" s="0 #8fd0ff .9, 1 #58b4ff 0" /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={500} r={430} fill="url(#sun)" />
      {[[330, 330, 760, '#8f7f9c', '#b78f98'], [1650, 300, 800, '#7a7698', '#a88696']].map(([c, tp, w, a, b], j) => <g key={j}>{N(9).map((k) => <path key={k} d={cont(c as number, tp as number, w as number, k, 9)} fill={mix(b as string, a as string, k / 9)} stroke="#fbd6b4" strokeOpacity={0.5} strokeWidth={2} />)}</g>)}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={mod(i / 4 + t) * 2700 - 390} cy={650 + (i % 2) * 40} rx={420} ry={34} fill="#ffe3c4" opacity={0.5} />)}
      {N(n).map((k) => <path key={k} d={cont(950, 330, 900, k, n)} fill={mix('#f0a878', '#1d3f66', Math.pow(k / (n - 1), 0.7))} stroke="#ffd9ae" strokeOpacity={0.55 - 0.3 * (k / n)} strokeWidth={2.5} strokeLinejoin="round" />)}
      <path d={RD} fill="#ffe6c4" /><path d={RI} fill="#33435f" /><path d={'M' + CV.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#ffe6c4" strokeWidth={3} strokeDasharray="16 16" strokeDashoffset={0} fill="none" opacity={0.8} />
      {L(60, 7, (r, i) => { const y = 470 + Math.pow(r(), 0.8) * 560, x = 950 + (r() - 0.5) * (y - 300) * 2.1, near = CV.some((p) => Math.abs(p[1] - y + 4) < wd(p[1]) * 0.75 && Math.abs(p[0] - x) < wd(p[1]) * 1.2), s = 0.3 + ((y - 440) / 600) * 0.8; return near ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -92L-28 0H28Z" fill="#17375c" /><path d="M0 -92L-28 0H-8Z" fill="#3f6286" /></g>; })}
      {[0, 0.5].map((o) => { const u = mod(t + o), q = at(u), s = (wd(q.y) / 84) * 0.62, f = Math.min(1, u * 14, (1 - u) * 10), l = Math.hypot(q.dx, q.dy), dir = q.dx >= 0 ? 1 : -1, b = 0.5 + 0.5 * wave(t, 10, o); return <g key={o} opacity={f}><ellipse cx={q.x + (q.dx / l) * 270 * s} cy={q.y + (q.dy / l) * 170 * s} rx={240 * s} ry={110 * s} fill="url(#hl)" /><circle cx={q.x} cy={q.y - 110 * s} r={430 * s} fill="url(#bl)" opacity={0.2 + 0.65 * b} /><g transform={`translate(${q.x} ${q.y + 8 * s}) rotate(${Math.max(-14, Math.min(14, ((q.dy / l) * 18 * dir)))}) scale(${dir * s * Math.max(0.45, Math.abs(q.dx / l))} ${s})`}><Van a={mod(t * 20) * 360} b={b} /></g></g>; })}
      <path d="M0 1080V960Q150 900 330 1010Q420 1060 460 1080ZM1920 1080V900Q1760 930 1690 1010Q1640 1060 1600 1080Z" fill="#12294a" />
    </Sv>
  );
};
