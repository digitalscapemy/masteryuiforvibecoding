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

/** menara tarikan gentian optik dari batang kaca cair. */
export const U0735FiberDrawTower: React.FC = () => { const t = useT(); const wb = wave(t, 2) * 3, cx = 720; const nk = ra(30, (i) => { const u = i / 29; return [u * 330, lp(70, 4, Math.pow(es(u * 1.15), 0.62))]; }); const fy = 410; return <><Sv><defs><LG id="s" c={['#0b1020', '#131c36', '#0a0f1e']} /><LG id="gl" c={['#5f8fc9', '#eaf6ff', '#ffffff', '#8fb8e0', '#3f6aa8']} h o={[0, 0.25, 0.45, 0.75, 1]} /><LG id="ho" c={['#8fb8e0', '#ffc27a', '#ff7a2f', '#ffb35a', '#9fd0ff']} /><LG id="mt" c={['#4a556f', '#c3cde0', '#6f7b96', '#2b3349']} h /><RG id="g" c="#ff8a3a" a={0.9} m="#fff0c0" /><RG id="b" c="#4fb0ff" a={0.8} m="#fff" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(7, (i) => <rect key={i} x={i * 300 + 40} width={4} height={H} fill="#26314f" />)}<circle cx={cx} cy={430} r={560} fill="url(#g)" opacity={0.32 + 0.03 * wave(t, 5)} />
    <rect x={cx - 70} y={-20} width={140} height={440} fill="url(#gl)" opacity={0.9} /><rect x={cx - 24} y={-20} width={48} height={430} fill="#fff" opacity={0.35} />{ra(5, (i) => <ellipse key={i} cx={cx} cy={md(i / 5 + t) * 460 - 30} rx={70} ry={9} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />)}<path d={pg([...nk.map(([y, w]) => [cx - w, fy + y]), ...nk.slice().reverse().map(([y, w]) => [cx + w, fy + y])])} fill="url(#ho)" /><path d={pg(nk.map(([y, w]) => [cx - w * 0.35, fy + y]), false)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} />
    {[1, -1].map((s) => <g key={s} transform={`translate(${cx} 470) scale(${s} 1)`}><rect x={104} y={-130} width={190} height={250} rx={22} fill="url(#mt)" /><rect x={104} y={-130} width={22} height={250} fill="#ff8a3a" opacity={0.75 + 0.2 * wave(t, 6)} />{ra(6, (i) => <rect key={i} x={146} y={-106 + i * 36} width={124} height={17} rx={8} fill="#1a2138" />)}{ra(5, (i) => <path key={i} d={`M126 ${-100 + i * 48}q-20 12 0 24`} stroke="#ffd08a" strokeWidth={7} fill="none" />)}</g>)}
    <path d={`M${cx} 735V860Q${cx} 930 ${cx + 70} 930H1290`} stroke="#4fb0ff" strokeWidth={22} fill="none" opacity={0.18} /><path d={`M${cx} 730V860Q${cx} 930 ${cx + 70} 930H1290Q1400 930 1420 ${840 + wb}`} stroke="#dff2ff" strokeWidth={7} fill="none" /><path d={`M${cx} 730V860Q${cx} 930 ${cx + 70} 930H1290Q1400 930 1420 ${840 + wb}`} stroke="#4fd0ff" strokeWidth={11} fill="none" strokeDasharray="40 180" strokeDashoffset={-220 * 7 * t} strokeLinecap="round" />
    <g transform={`translate(${cx + 46} 884)`}><circle r={48} fill="url(#mt)" /><g transform={`rotate(${t * 360 * 5})`}>{ra(4, (i) => <circle key={i} cy={-27} r={9} fill="#1a2138" transform={`rotate(${i * 90})`} />)}</g><circle r={11} fill="#1a2138" /></g><rect x={cx - 110} y={760} width={84} height={70} rx={10} fill="#26314f" stroke="#4fb0ff" strokeWidth={4} /><path d={`M${cx - 26} 795H${cx - 5}`} stroke="#4fb0ff" strokeWidth={5} /><path d={`M${cx - 98} 800` + ra(12, (i) => `l5 ${wave(t, 9, i * 0.19) * 14}`).join('')} stroke="#8ffcf0" strokeWidth={4} fill="none" />
    <g transform="translate(1420 640)"><ellipse cy={290} rx={260} ry={26} fill="#04060d" opacity={0.7} /><path d="M-60 290L-20 0H20L60 290Z" fill="url(#mt)" /><circle r={244} fill="#26314f" /><circle r={228} fill="#1a2138" />{ra(13, (i) => <circle key={i} r={110 + i * 8.4} fill="none" stroke={mx('#3f86c9', '#dff2ff', (i % 3) / 2)} strokeWidth={6.5} />)}<path d="M-206 0A206 206 0 0 1 -60 -197" stroke="#fff" strokeWidth={12} fill="none" opacity={0.35} strokeLinecap="round" /><g transform={`rotate(${-t * 360 * 3})`}>{ra(6, (i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M0 -40V-232" stroke="#59698f" strokeWidth={17} /><circle cy={-232} r={12} fill="#8fa3cf" /></g>)}<circle r={92} fill="#39466b" /><circle cy={-58} r={13} fill="#4fd0ff" /><circle cy={58} r={13} fill="#4fd0ff" /></g><circle r={34} fill="url(#mt)" /></g></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(4); for (let i = 0; i < 60; i++) { const p = md(r() + t * (1 + Math.floor(r() * 2))), x = cx + (r() - 0.5) * 190, y = 560 - p * 380; c.globalAlpha = Math.sin(Math.PI * p) * 0.6; c.fillStyle = '#ffb46a'; c.beginPath(); c.arc(x + wave(t, 2, r()) * 14, y, 2 + r() * 2, 0, TAU); c.fill(); } }} /><Gr a={0.05} /></>; };
