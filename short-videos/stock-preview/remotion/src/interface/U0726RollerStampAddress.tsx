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

/** penggelek cop mencetak bar alamat berulang. */
export const U0726RollerStampAddress: React.FC = () => { const t = useT(); const R = 190, per = TAU * R / 4, dx = per * 4 * t, cx = 860, cy = 560, K = '#3a3350'; const Bar: React.FC<{c: string; k: N}> = ({c, k}) => <g><rect x={-122} y={-44} width={244} height={88} rx={44} fill={c} /><circle cx={-76} r={22} fill="#fff" />{k % 2 ? <path d="M-84 0l6 7l12 -14" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" /> : <circle cx={-76} r={8} fill={c} />}<rect x={-38} y={-10} width={[96, 120, 80, 108][k]} height={20} rx={10} fill="#fff" /></g>; const C = ['#ff8fb0', '#4fbfa8', '#ffb35a', '#7f8fe0'];
  const sl = 0.15; return <><Sv bg="#cdeee2">{ra(16, (i) => <rect key={i} x={i * 130} width={65} height={H} fill="#bde6d7" />)}<path d="M0 660H1920V1080H0Z" fill="#f7b9c9" /><path d="M0 660H1920" stroke="#ee9db2" strokeWidth={10} />
    <g transform="translate(0 40)"><path d="M-40 742H1960V986H-40Z" fill="#c97f95" opacity={0.45} transform="translate(0 18)" /><path d="M-40 720H1960V966H-40Z" fill="#fffaf0" stroke={K} strokeWidth={7} />{ra(40, (i) => <circle key={i} cx={md(i * per / 6 - dx, per * 40 / 6) - 20} cy={742} r={7} fill="#f7b9c9" />)}{ra(40, (i) => <circle key={i} cx={md(i * per / 6 - dx, per * 40 / 6) - 20} cy={944} r={7} fill="#f7b9c9" />)}
      <defs><clipPath id="pr"><rect x={-100} y={0} width={cx + 100} height={1100} /></clipPath></defs><g clipPath="url(#pr)">{ra(7, (z) => { const i = z - 1, x = cx - (i + md(t * 4)) * per; const k = md(i - Math.floor(t * 4), 4); return <g key={i} transform={`translate(${x} 846)`}><Bar c={C[k]} k={k} /></g>; })}</g></g>
    <g transform={`translate(${cx} ${cy})`}><ellipse cy={222} rx={120} ry={13} fill={K} opacity={0.35} /><circle r={R + 10} cx={10} cy={16} fill={K} opacity={0.2} /><circle r={R} fill="#8f86b8" stroke={K} strokeWidth={9} />{ra(4, (k) => { const a = (k / 4 - t + 0.25) * TAU * 1; const aa = -((k) / 4) * TAU + t * TAU * -1 + Math.PI / 2; return <g key={k} transform={`rotate(${(Math.PI / 2 - k / 4 * TAU) * 180 / Math.PI * 0 + (k * 90 - t * 360)})`}><path d={`M${Math.cos(Math.PI / 2 - 0.62) * (R + 20)} ${Math.sin(Math.PI / 2 - 0.62) * (R + 20)}A${R + 20} ${R + 20} 0 0 1 ${Math.cos(Math.PI / 2 + 0.62) * (R + 20)} ${Math.sin(Math.PI / 2 + 0.62) * (R + 20)}L${Math.cos(Math.PI / 2 + 0.62) * (R - 12)} ${Math.sin(Math.PI / 2 + 0.62) * (R - 12)}A${R - 12} ${R - 12} 0 0 0 ${Math.cos(Math.PI / 2 - 0.62) * (R - 12)} ${Math.sin(Math.PI / 2 - 0.62) * (R - 12)}Z`} fill={C[md(-k, 4)]} stroke={K} strokeWidth={7} strokeLinejoin="round" /></g>; })}<circle r={118} fill="#fffaf0" stroke={K} strokeWidth={8} /><g transform={`rotate(${-t * 360})`}>{ra(4, (k) => <path key={k} d="M0 -36V-112" stroke={K} strokeWidth={13} transform={`rotate(${k * 90 + 45})`} />)}</g><circle r={38} fill="#ffb35a" stroke={K} strokeWidth={9} />
      <path d="M0 0L-60 -250H60Z" fill="none" /><path d="M-30 -10L-46 -290H46L30 -10Z" fill="#4fbfa8" stroke={K} strokeWidth={9} strokeLinejoin="round" /><circle r={17} fill={K} /><path d="M-60 -290H60V-470Q60 -520 0 -520T-60 -470Z" fill="#ff8fb0" stroke={K} strokeWidth={9} /><path d="M-34 -460V-320" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /></g>
    <g transform={`translate(${cx + 300} ${cy - 130})`}><g transform={`rotate(${t * 360 * 2})`}><circle r={100} fill="#7f8fe0" stroke={K} strokeWidth={9} />{ra(6, (i) => <path key={i} d="M0 -90V-50" stroke="#fff" strokeWidth={9} opacity={0.6} strokeLinecap="round" transform={`rotate(${i * 60})`} />)}</g><circle r={22} fill="#fffaf0" stroke={K} strokeWidth={8} /><path d="M0 0L150 -60V-440" stroke={K} strokeWidth={19} fill="none" strokeLinejoin="round" /></g>
  </Sv><Gr a={0.1} s={2} /></>; };
