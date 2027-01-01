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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** penimbang dapur menjumlahkan kiub data. */
export const U0797ScaleSumCubes: React.FC = () => { const t = md(useT() + 0.52); const cx = 760, dT = [0.06, 0.18, 0.3, 0.42], off = seg(t, 0.72, 0.84), land = (i: N) => cl((t - dT[i]) / 0.07), ld = ra(4, (i) => es(cl((t - dT[i] - 0.07) / 0.05))).reduce((a, b) => a + b, 0), wb = ra(4, (i) => { const q = t - dT[i] - 0.07; return q > 0 ? Math.exp(-q * 22) * Math.sin(q * 130) : 0; }).reduce((a, b) => a + b, 0) * (1 - off), w = ld * (1 - es(cl((t - 0.72) / 0.1))), dp = w * 12 + wb * 9, C = ['#3fa07f', '#e8a33a', '#d9634a', '#5f8fc0']; const P = [[-120, 0], [14, 0], [-58, 1], [90, 1]]; const Cu = ({c}: {c: string}) => <g><rect x={-58} y={-116} width={116} height={116} rx={12} fill={c} /><path d="M-58 -104Q-58 -116 -46 -116H46Q58 -116 58 -104V-96H-58Z" fill="#fff" opacity={0.3} /><path d="M40 -116H46Q58 -116 58 -104V-12Q58 0 46 0H40Z" fill="#2b2018" opacity={0.2} /><path d="M-46 -84q50 10 90 0M-46 -56q40 -8 92 2M-46 -28q50 8 88 -2" stroke="#2b2018" strokeWidth={3} opacity={0.18} fill="none" /><ellipse cx={0} cy={-76} rx={24} ry={9} fill="#fff6e2" /><path d="M-24 -76V-42A24 9 0 0 0 24 -42V-76" fill="#fff6e2" /><path d="M-24 -64A24 9 0 0 0 24 -64M-24 -52A24 9 0 0 0 24 -52" stroke={c} strokeWidth={4} fill="none" /></g>;
  return <><Cv t={0} d={(c) => { const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#f4ead6'); g.addColorStop(1, '#e6d4b4'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); const r = mulberry32(8); for (let i = 0; i < 500; i++) { c.globalAlpha = 0.06; c.strokeStyle = r() > 0.5 ? '#fff' : '#bda27a'; c.lineWidth = 8 + r() * 26; const x = r() * 1920, y = r() * 850; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + r() * 160, y + r() * 26 - 13); c.stroke(); } c.globalAlpha = 1; c.fillStyle = '#a06a3c'; c.fillRect(0, 880, 1920, 200); for (let i = 0; i < 120; i++) { c.globalAlpha = 0.2; c.strokeStyle = r() > 0.5 ? '#6f4320' : '#d19a62'; c.lineWidth = 2 + r() * 7; const y = 884 + r() * 196; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + r() * 16 - 8, 1300, y + r() * 16 - 8, 1920, y); c.stroke(); } c.globalAlpha = 0.5; c.fillStyle = '#6f4320'; c.fillRect(0, 880, 1920, 7); }} />
    <Sv><defs><LG id="j" c={['#2f7a62', '#6fc0a2', '#3f947a', '#245c4a']} h o={[0, 0.25, 0.6, 1]} /><LG id="wd" c={['#e0b98a', '#c9965c', '#9c6a38']} /><RG id="sh" c="#3a2212" a={0.6} /></defs><ellipse cx={cx} cy={958} rx={420} ry={44} fill="url(#sh)" /><path d={`M${cx - 300} 950Q${cx - 310} 900 ${cx - 260} 880L${cx - 180} 560Q${cx - 170} 520 ${cx - 120} 520H${cx + 120}Q${cx + 170} 520 ${cx + 180} 560L${cx + 260} 880Q${cx + 310} 900 ${cx + 300} 950Z`} fill="url(#j)" /><path d={`M${cx - 240} 876L${cx - 164} 570`} stroke="#c9f0dd" strokeWidth={9} opacity={0.6} strokeLinecap="round" /><rect x={cx - 300} y={930} width={600} height={26} rx={11} fill="#1f4f40" />
      <circle cx={cx} cy={720} r={156} fill="#1f4f40" /><circle cx={cx} cy={720} r={142} fill="#fff8e8" /><circle cx={cx} cy={720} r={142} fill="none" stroke="#d9b36a" strokeWidth={9} />{ra(33, (i) => <path key={i} d={`M${cx} 594V${i % 4 ? 606 : 620}`} stroke="#3a2f26" strokeWidth={i % 4 ? 3 : 6} transform={`rotate(${-144 + i * 9} ${cx} 720)`} />)}<path d={`M${cx - 86} 782A106 106 0 1 1 ${cx + 86} 782`} fill="none" stroke="#3fa07f" strokeWidth={12} pathLength={100} strokeDasharray={`${w * 23} 200`} strokeLinecap="round" opacity={w > 0.02 ? 0.7 : 0} /><g transform={`rotate(${-144 + w * 64 + wb * 15} ${cx} 720)`}><path d={`M${cx - 8} 744L${cx} 612L${cx + 8} 744Z`} fill="#c9402c" /></g><circle cx={cx} cy={720} r={17} fill="#3a2f26" />
      <rect x={cx - 34} y={470 + dp} width={68} height={60 - dp} fill="#b9a27a" /><g transform={`translate(0 ${dp})`}><path d={`M${cx - 300} 430H${cx + 300}Q${cx + 290} 486 ${cx + 200} 486H${cx - 200}Q${cx - 290} 486 ${cx - 300} 430Z`} fill="url(#wd)" /><rect x={cx - 316} y={416} width={632} height={24} rx={11} fill="#e8c698" />{[0, 1, 2, 3].map((i) => { const q = land(i), x = cx + P[i][0], y = 418 - P[i][1] * 118; if (t < dT[i] || t > 0.9) return null; const gx = off * off * (i % 2 ? 1500 : -1200) * 0; return <g key={i} transform={`translate(${x + gx} ${lp(y - 560, y, q * q) - dp * (q < 1 ? 1 : 0) - off * off * 900}) rotate(${(1 - q) * (i % 2 ? 24 : -24)})`}><Cu c={C[i]} /></g>; })}</g>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1290} ${830 - i * 0})`} />)}{ra(5, (i) => { const q = cl((t - 0.5 - i * 0.02) / 0.16); return q > 0 && q < 1 ? <path key={i} d={`M${cx + Math.cos(-0.5 - i * 0.53) * (190 + q * 40)} ${720 + Math.sin(-0.5 - i * 0.53) * (190 + q * 40)}l${Math.cos(-0.5 - i * 0.53) * 34} ${Math.sin(-0.5 - i * 0.53) * 34}`} stroke="#3fa07f" strokeWidth={10 * (1 - q)} strokeLinecap="round" /> : null; })}</Sv><Gr a={0.15} s={2} /></>; };
