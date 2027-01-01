import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** tangga pilin dari bilik mesin lama ke cahaya awan. */
export const U0645MainframeStairwell: React.FC = () => { const t = useT(); const n = 40, rise = 30, stp = 14, cx = 800; const el: {z: N; g: React.ReactNode}[] = []; for (let i = -3; i < n + 3; i++) { const u = i + md(t * stp), a = u * TAU / stp + Math.PI * 2 * 0 - md(t * stp) * TAU / stp + 0, y = 1120 - (i + 0) * rise, a0 = (i / stp) * TAU + t * TAU, a1 = a0 + TAU / stp * 1.02, R0 = 150, R1 = 430, ky = 0.3; const P = (r: N, an: N, dy = 0) => [cx + Math.cos(an) * r, y + Math.sin(an) * r * ky + dy]; const z = Math.sin(a0 + TAU / stp / 2), lit = 0.5 + 0.5 * Math.cos(a0 - 0.6), c = mx('#8f3f2b', '#e58a63', lit); const top = mx(c, '#fff1e0', cl(0.25 + i / n * 0.5)); const fade = cl((y + 40) / 120) ; el.push({z: z * 1000 - i * 0.01, g: <g key={i}><path d={pg([P(R0, a0), P(R1, a0), P(R1, a1), P(R0, a1)])} fill={top} /><path d={pg([P(R1, a0), P(R1, a1), P(R1, a1, 24), P(R1, a0, 24)])} fill={mx(c, '#3a1420', 0.3)} /><path d={Math.cos(a0) < 0 ? pg([P(R0, a0), P(R1, a0), P(R1, a0, 24), P(R0, a0, 24)]) : pg([P(R0, a1), P(R1, a1), P(R1, a1, 24), P(R0, a1, 24)])} fill={mx(c, '#3a1420', 0.5)} /><path d={`M${P(R1 - 14, (a0 + a1) / 2).join(' ')}v-88`} stroke={mx('#5a2433', '#fff', 0.1)} strokeWidth={5} /></g>}); } el.sort((a, b) => a.z - b.z);
  return <><Sv><defs><LG id="s" c={['#dff3ff', '#a9cfe8', '#f0c3a6', '#c9694a']} o={[0, 0.25, 0.6, 1]} /><LG id="m" c={['#3a4460', '#7485ad', '#2a3148']} h /><RG id="g" c="#ffffff" /><LG id="ray" c={['#ffffff', '#ffffff00']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(9, (i) => <rect key={i} x={i * 240 - 60} width={120} height={H} fill="#fff" opacity={0.08} />)}<ellipse cx={cx} cy={0} rx={760} ry={300} fill="url(#g)" /><path d={`M${cx - 260} 0H${cx + 260}L${cx + 620} 1080H${cx - 620}Z`} fill="url(#ray)" opacity={0.35 + 0.08 * wave(t, 2)} />
    {el.filter((e) => e.z < 0).map((e) => e.g)}<rect x={cx - 130} y={-20} width={260} height={1120} fill="url(#m)" />{ra(8, (i) => { const y = 1100 - i * 150; return <g key={i}><rect x={cx - 112} y={y - 132} width={224} height={120} rx={8} fill="#232a40" />{[-52, 52].map((x) => <g key={x} transform={`translate(${cx + x} ${y - 76})`}><circle r={40} fill="#c8d2ea" /><g transform={`rotate(${t * 360 * (x > 0 ? 3 : -2)})`}>{[0, 120, 240].map((q) => <circle key={q} cy={-22} r={10} fill="#232a40" transform={`rotate(${q})`} />)}</g><circle r={8} fill="#232a40" /></g>)}{ra(6, (k) => <circle key={k} cx={cx - 80 + k * 32} cy={y - 24} r={5} fill={wave(t, 3 + k % 3, i * 0.2 + k * 0.3) > 0 ? '#ffb56b' : '#4a5470'} />)}</g>; })}{el.filter((e) => e.z >= 0).map((e) => e.g)}
    <g transform={`translate(${cx} 120)`}>{ra(3, (i) => <path key={i} d={cd(1180 - i * 200, 230 - i * 40, 9, i + 24)} fill={['#d3e6f5', '#ecf6fd', '#fff'][i]} transform={`translate(${wave(t, 1, i * 0.25) * 18} ${30 - i * 20})`} />)}</g>
  </Sv><Gr a={0.07} /></>; };
