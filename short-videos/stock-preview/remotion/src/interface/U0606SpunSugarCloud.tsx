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
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** mesin gula kapas memintal awan daripada benang data. */
export const U0606SpunSugarCloud: React.FC = () => { const t = useT(); const grow = 0.86 + 0.14 * (0.5 - 0.5 * Math.cos(TAU * t));
  return <><Sv><defs><LG id="s" c={['#c9f2e6', '#ffe3ef']} /><LG id="m" c={['#ff9dc0', '#e25f94']} /><LG id="k" c={['#f4f7ff', '#b9c4dd', '#eef2ff']} h /><RG id="g" c="#fff" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(7, (i) => <rect key={i} x={i * 320 - 160} width={160} height={H} fill="#fff" opacity={0.22} />)}<circle cx={720} cy={430} r={560} fill="url(#g)" /><rect y={930} width={W} height={150} fill="#8fd9c4" /><rect y={930} width={W} height={18} fill="#b9efe0" /></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(4); c.lineCap = 'round'; for (let i = 0; i < 1500; i++) { const a0 = r() * TAU, q = Math.sqrt(r()), lay = r(), k = 1 + Math.floor(r() * 3), a = a0 + TAU * t * k, lob = 1 + 0.13 * Math.sin(a0 * 5) , R = 300 * grow * lob; const px = 720 + Math.cos(a) * R * q * 1.22, py = 420 + Math.sin(a) * R * q * 0.92, l = 30 + r() * 60, sh = (py - 150) / 560 - 0.25 * (1 - q); c.strokeStyle = mx(mx('#ffffff', '#ff9cc4', cl(sh + lay * 0.35)), '#c77be0', cl((py - 520) / 400)); c.globalAlpha = 0.5; c.lineWidth = 5 + r() * 12; c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px - Math.sin(a) * l * 0.5 + 8, py + Math.cos(a) * l * 0.4 - 8, px - Math.sin(a) * l, py + Math.cos(a) * l * 0.75); c.stroke(); }
      for (let i = 0; i < 70; i++) { const p = md(i / 70 + t * 4), a = i * 2.4 + TAU * t * 2, x0 = 720 + Math.cos(a) * 190, y0 = 830 + Math.sin(a) * 30, e = p * p; c.globalAlpha = 0.8 * Math.sin(Math.PI * p); c.fillStyle = ['#fff', '#39b7c9', '#ff6fa5', '#ffc845'][i % 4]; const s = 9 * (1 - p * 0.5); c.fillRect(lp(x0, 720 + Math.cos(a + p * 3) * 180, e) - s / 2, lp(y0, 560, e) - s / 2, s, s); } }} />
    <Sv><path d="M712 560L716 900H724L728 560Z" fill="#fff7ea" stroke="#e3c9a8" strokeWidth={3} /><ellipse cx={720} cy={835} rx={330} ry={62} fill="none" stroke="url(#k)" strokeWidth={34} /><g>{ra(24, (i) => { const a = TAU * (i / 24 + t), y = Math.sin(a); return y > -0.2 && <ellipse key={i} cx={720 + Math.cos(a) * 330} cy={835 + y * 62} rx={7} ry={4} fill="#8c9ac0" />; })}</g><path d="M388 842C400 990 470 1010 720 1010S1040 990 1052 842C1030 910 410 910 388 842Z" fill="url(#m)" /><rect x={470} y={990} width={500} height={60} rx={20} fill="#c94b80" />{ra(5, (i) => <circle key={i} cx={560 + i * 80} cy={958} r={17} fill={md(Math.floor(t * 20) - i, 5) === 0 ? '#fff3b0' : '#ffc3da'} stroke="#c94b80" strokeWidth={5} />)}</Sv></>; };
