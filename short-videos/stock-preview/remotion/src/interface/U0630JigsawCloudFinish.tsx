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

/** susun suai awan dengan kepingan terakhir masuk. */
export const U0630JigsawCloudFinish: React.FC = () => { const t = useT(); const S = 150, nx = 7, ny = 5, ox = 420, oy = 165; const e = (i: N, j: N, v: boolean) => ((i * 7 + j * 11 + (v ? 3 : 0)) % 3 ? 1 : -1); const side = (k: N) => (k ? `l${S * 0.36} 0c${S * 0.06} 0 ${-S * 0.06} ${-k * S * 0.22} ${S * 0.14} ${-k * S * 0.22}s${S * 0.08} ${k * S * 0.22} ${S * 0.14} ${k * S * 0.22}l${S * 0.36} 0` : `l${S} 0`);
  const pc = (i: N, j: N) => { const rot = (d: string, a: N) => d.replace(/([lcs])([^lcs]+)/g, (_, c, v) => { const n = v.trim().split(/[\s,]+/).map(Number), o: N[] = []; for (let q = 0; q < n.length; q += 2) { const [x, y] = [n[q], n[q + 1]]; o.push(...(a === 1 ? [-y, x] : a === 2 ? [-x, -y] : a === 3 ? [y, -x] : [x, y])); } return c + o.map((z) => z.toFixed(1)).join(' '); }); return 'M0 0' + rot(side(j ? e(i, j, true) : 0), 0) + rot(side(i < nx - 1 ? e(i + 1, j, false) : 0), 1) + rot(side(j < ny - 1 ? -e(i, j + 1, true) : 0), 2) + rot(side(i ? -e(i, j, false) : 0), 3) + 'Z'; };
  const k = hold(t, 0.12, 0.42, 0.72, 0.95), q = 1 - k, fi = 4, fj = 2, land = pulse(t, 0.44, 0.03); const cl0 = <g><path d="M0 0H1050V750H0Z" fill="#1d3fbf" /><circle cx={300} cy={440} r={150} fill="#fff" /><circle cx={460} cy={310} r={190} fill="#fff" /><circle cx={700} cy={350} r={170} fill="#fff" /><circle cx={820} cy={470} r={120} fill="#fff" /><rect x={290} y={400} width={540} height={190} rx={60} fill="#fff" /><path d="M540 560V330M450 420L540 320L630 420" stroke="#e5232b" strokeWidth={44} fill="none" /></g>;
  return <><Sv bg="#e5232b"><defs><clipPath id="f"><path d={pc(fi, fj)} /></clipPath></defs><path d={`M1920 0V1080H1240Z`} fill="#c4161e" /><g transform="rotate(-6 960 540)"><rect x={ox + 14} y={oy + 24} width={nx * S} height={ny * S} fill="#7c0b10" opacity={0.5} />
    <g transform={`translate(${ox} ${oy})`}>{cl0}{ra(ny, (j) => ra(nx, (i) => <path key={i + '-' + j} d={pc(i, j)} transform={`translate(${i * S} ${j * S})`} fill="none" stroke="#0b1c5e" strokeOpacity={0.4} strokeWidth={3.5} />))}<path d={pc(fi, fj)} transform={`translate(${fi * S} ${fj * S})`} fill={k > 0.99 ? 'none' : '#6d0a0f'} /><circle cx={(fi + 0.5) * S} cy={(fj + 0.5) * S} r={80 + land * 160} fill="none" stroke="#ffd23f" strokeWidth={14 * land} opacity={land} />
      <g transform={`translate(${fi * S + q * 430} ${fj * S - q * 190}) rotate(${q * 64} 75 75) translate(75 75) scale(${1 + q * 0.5}) translate(-75 -75)`}>{q > 0.01 && <path d={pc(fi, fj)} fill="#4b0509" opacity={0.45} transform={`translate(${q * 30} ${q * 60})`} />}<g clipPath="url(#f)"><g transform={`translate(${-fi * S} ${-fj * S})`}>{cl0}</g></g><path d={pc(fi, fj)} fill="none" stroke={q > 0.01 ? '#fff' : '#0b1c5e'} strokeOpacity={q > 0.01 ? 0.9 : 0.4} strokeWidth={3.5} /></g></g></g>
  </Sv><Gr a={0.06} /></>; };
