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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** dinding loker, satu demi satu terbuka menunjuk objek. */
export const U0761KeyLockerWall: React.FC = () => { const t = useT(); const nx = 8, ny = 3, w = 216, h = 270, x0 = 96, y0 = 90, C = ['#1f9a94', '#2bb3a8', '#178580']; const od = [10, 5, 19, 2, 12, 23, 8, 14, 1, 21]; const op = (k: N) => Math.max(0, ...od.map((z, i) => z === k ? hold(md(t - i / 10 + 0.02), 0, 0.045, 0.15, 0.2) : 0)); const A = ['#ffcf4a', '#ff8f7a', '#ffe3c4', '#7fd0ff', '#ffb0c4'];
  return <><Sv bg="#fbe9d6"><rect y={930} width={W} height={150} fill="#e0b48f" />{ra(13, (i) => <path key={i} d={pg([[i * 160, 930], [i * 160 + 80, 930], [(i - 6) * 220 + 960 + 110, 1080], [(i - 6) * 220 + 960, 1080]])} fill="#d3a47c" />)}<rect x={x0 - 26} y={y0 - 26} width={nx * w + 52} height={ny * h + 60} rx={14} fill="#0f5f5c" />
    {ra(ny, (j) => ra(nx, (i) => { const k = i + j * nx, x = x0 + i * w + 8, y = y0 + j * h + 8, ww = w - 16, hh = h - 16, o = op(k), c = C[(i + j * 2) % 3], e = o * 1.9, cw = Math.cos(e) * ww, sk = Math.sin(e) * 46; return <g key={k}><rect x={x} y={y} width={ww} height={hh} rx={8} fill="#0c3f42" />{o > 0.01 && <g><path d={`M${x} ${y}h${ww}v26h-${ww}Z`} fill="#082e31" /><rect x={x + 10} y={y + hh - 40} width={ww - 20} height={10} fill="#1f7a78" /><g transform={`translate(${x + ww / 2} ${y + hh / 2 + 8}) scale(${0.5 + o * 0.5})`}><circle r={84} fill={A[k % 5]} opacity={0.22 * o} /><Ap k={k} c={A[k % 5]} g="#0c3f42" s={1.08} a={wave(t, 4, k * 0.2) * 6} /></g></g>}
      <path d={pg([[x, y], [x + cw, y - sk * 0.35], [x + cw, y + hh + sk * 0.35], [x, y + hh]])} fill={mx(c, '#06302f', o * 0.35)} stroke="#0c4a49" strokeWidth={4} strokeLinejoin="round" /><g transform={`matrix(${cw / ww} ${-sk * 0.35 / ww} 0 1 ${x} ${y})`}>{ra(4, (q) => <rect key={q} x={56} y={30 + q * 17} width={ww - 112} height={8} rx={4} fill="#0c4a49" opacity={0.75} />)}<rect x={62} y={118} width={ww - 124} height={38} rx={8} fill="#fff" /><circle cx={80} cy={137} r={8} fill={A[k % 5]} /><rect x={94} y={131} width={34} height={11} rx={5} fill="#b9cfcd" /><circle cx={ww - 30} cy={176} r={15} fill="#dfeeec" stroke="#0c4a49" strokeWidth={4} /><path d="M0 -8V4" stroke={o > 0.05 ? '#35c27a' : '#ff6a5a'} strokeWidth={6} strokeLinecap="round" transform={`translate(${ww - 30} 177) rotate(${o * 360})`} /><path d={`M8 10V${hh - 10}`} stroke="#fff" strokeWidth={5} opacity={0.25} /></g></g>; }))}
    <rect x={260} y={960} width={560} height={26} rx={10} fill="#c9703f" /><path d="M310 986V1056M770 986V1056" stroke="#5a3a2a" strokeWidth={17} strokeLinecap="round" /><rect x={250} y={952} width={580} height={14} rx={7} fill="#e08a55" /><g transform="translate(1560 1030)"><path d="M-54 0L-40 -96H40L54 0Z" fill="#ff8f7a" />{[-50, -20, 12, 44].map((a, i) => <path key={i} d="M0 -90C-30 -150 -20 -210 0 -250C20 -210 30 -150 0 -90Z" fill={i % 2 ? '#3f9a6a' : '#5fb87f'} transform={`rotate(${a + wave(t, 1, i * 0.2) * 2} 0 -90)`} />)}</g>
  </Sv><Gr a={0.04} /></>; };
