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

const gr = (n: N, r: N, k = 0.16) => { const p: N[][] = []; for (let i = 0; i < n; i++) for (const [o, q] of [[-0.27, 1 - k / 2], [-0.15, 1 + k / 2], [0.15, 1 + k / 2], [0.27, 1 - k / 2]]) { const a = TAU * (i + o) / n; p.push([Math.cos(a) * r * q, Math.sin(a) * r * q]); } return pg(p); };

/** awan daripada gear loyang dengan injap wap. */
export const U0629BrassCloudworks: React.FC = () => { const t = useT(); const Gs: [N, N, N, N, string][] = [[930, 600, 20, 120, '#c9973f'], [1110, 480, 20, 120, '#b67f34'], [1320, 420, 20, 120, '#d9ac55'], [1500, 540, 20, 120, '#a8702e'], [1210, 670, 20, 120, '#c9973f'], [1430, 740, 20, 120, '#b67f34']]; const D = cd(1060, 560, 7, 21);
  const G: React.FC<{g: (typeof Gs)[0]; i: N}> = ({g: [x, y, n, r, c], i}) => <g transform={`translate(${x} ${y})`}><g transform="translate(8 14)"><path d={gr(n, r)} fill="#0b1712" opacity={0.5} transform={`rotate(${(i % 2 ? -1 : 1) * t * 180})`} /></g><g transform={`rotate(${(i % 2 ? -1 : 1) * t * 180 + (i % 2 ? 9 : 0)})`}><path d={gr(n, r)} fill={c} stroke="#5d3c14" strokeWidth={4} /><circle r={r * 0.74} fill="none" stroke="#f3d48c" strokeWidth={4} /><path fillRule="evenodd" d={`M0 ${-r * 0.66}A${r * 0.66} ${r * 0.66} 0 1 1 -.1 ${-r * 0.66}ZM0 ${-r * 0.3}A${r * 0.3} ${r * 0.3} 0 1 0 .1 ${-r * 0.3}Z`} fill="#16281f" opacity={0.85} />{ra(6, (k) => <path key={k} d={`M0 ${-r * 0.24}V${-r * 0.72}`} stroke={c} strokeWidth={r * 0.15} transform={`rotate(${k * 60})`} />)}<circle r={r * 0.28} fill={c} stroke="#5d3c14" strokeWidth={4} /><circle r={r * 0.09} fill="#5d3c14" /></g></g>;
  return <><Sv><defs><radialGradient id="b" cx=".64" cy=".5"><stop offset="0" stopColor="#3f6a52" /><stop offset=".7" stopColor="#183327" /><stop offset="1" stopColor="#0c1a14" /></radialGradient><LG id="m" c={['#f3d48c', '#b67f34', '#6b4517']} /><clipPath id="c"><path d={D} transform="translate(1210 850)" /></clipPath><RG id="st" c="#f4ead2" a={0.75} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(12, (i) => <rect key={i} x={i * 168} width={6} height={H} fill="#0c1a14" opacity={0.5} />)}{[120, 960].map((y) => <g key={y}><rect y={y} width={W} height={36} fill="url(#m)" opacity={0.8} />{ra(24, (i) => <circle key={i} cx={40 + i * 82} cy={y + 18} r={6} fill="#5d3c14" />)}</g>)}
    {[820, 1230, 1560].map((x, i) => <g key={x}><rect x={x - 20} y={[250, 150, 230][i]} width={40} height={220} fill="url(#m)" stroke="#5d3c14" strokeWidth={4} /><rect x={x - 32} y={[240, 140, 220][i]} width={64} height={24} rx={6} fill="#d9ac55" stroke="#5d3c14" strokeWidth={4} />{ra(6, (k) => { const p = md(k / 6 + t * 2 + i * 0.33); return <circle key={k} cx={x + Math.sin(p * 5 + i) * 30} cy={[230, 130, 210][i] - p * 220} r={20 + p * 70} fill="url(#st)" opacity={Math.sin(Math.PI * p) * (0.4 + 0.6 * Math.max(0, wave(t, 2, i * 0.3 - p * 0.2)))} />; })}</g>)}
    <path d={D} transform="translate(1210 850)" fill="#16281f" stroke="#5d3c14" strokeWidth={40} strokeLinejoin="round" /><g clipPath="url(#c)">{Gs.map((g, i) => <G key={i} g={g} i={[0, 1, 0, 1, 0, 1][i]} />)}</g><path d={D} transform="translate(1210 850)" fill="none" stroke="#d9ac55" strokeWidth={24} strokeLinejoin="round" /><path d={D} transform="translate(1210 850)" fill="none" stroke="#5d3c14" strokeWidth={7} strokeDasharray="1 46" strokeLinecap="round" />
    <g transform="translate(470 620)"><path d="M100 0H240" stroke="url(#m)" strokeWidth={34} /><path d="M100 0H240" stroke="#c9973f" strokeWidth={28} /><circle r={128} fill="url(#m)" stroke="#5d3c14" strokeWidth={6} /><circle r={100} fill="#f4ead2" />{ra(11, (i) => <path key={i} d="M0 -92V-74" stroke="#5d3c14" strokeWidth={i % 5 ? 4 : 8} transform={`rotate(${-125 + i * 25})`} />)}<path d="M-8 20L0 -80L8 20Z" fill="#b8342a" transform={`rotate(${wave(t, 2) * 70 + wave(t, 7) * 6})`} /><circle r={14} fill="#5d3c14" /></g>
  </Sv><Gr a={0.08} /></>; };
