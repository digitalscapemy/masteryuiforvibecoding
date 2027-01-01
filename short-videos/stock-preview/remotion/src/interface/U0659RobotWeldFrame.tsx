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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** lengan robot mengimpal bingkai tetingkap app. */
const SP = [[-300, -190], [300, -190], [300, 190], [-300, 190]];
export const U0659RobotWeldFrame: React.FC = () => { const t = useT(); const per = 1960 - 0, seglen = [600, 380, 600, 380]; let d = md(t) * 1960, i = 0; while (d > seglen[i]) d -= seglen[i++]; const a = SP[i], b = SP[(i + 1) % 4], k = d / seglen[i]; const wx = 620 + lp(a[0], b[0], k), wy = 520 + lp(a[1], b[1], k); const bx = 1560, by = 940 - 110, L1 = 620, L2 = 640, tx = wx + 60, ty = wy - 90; const dx = tx - bx, dy = ty - by, D = Math.min(Math.hypot(dx, dy), L1 + L2 - 2), q = Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), base = Math.atan2(dy, dx), ang = base + q, ex = bx + Math.cos(ang) * L1, ey = by + Math.sin(ang) * L1;
  const arm = (x1: N, y1: N, x2: N, y2: N, w: N) => <g><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#5c2a08" strokeWidth={w + 12} strokeLinecap="round" /><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#f08a24" strokeWidth={w} strokeLinecap="round" /><path d={`M${x1} ${y1 - w * 0.22}L${x2} ${y2 - w * 0.22}`} stroke="#ffc27a" strokeWidth={w * 0.16} strokeLinecap="round" opacity={0.8} /></g>; const jo = (x: N, y: N, r: N) => <g><circle cx={x} cy={y} r={r} fill="#2a2d36" stroke="#5c6270" strokeWidth={6} /><circle cx={x} cy={y} r={r * 0.4} fill="#8b93a5" /></g>; const fl = 0.75 + 0.25 * wave(t, 47) ;
  return <><Sv><defs><radialGradient id="b" cx=".35" cy=".45"><stop offset="0" stopColor="#333a47" /><stop offset="1" stopColor="#101218" /></radialGradient><RG id="g" c="#7fc8ff" m="#ffffff" /><RG id="o" c="#ff9a3c" a={0.5} /><LG id="st" c={['#a7b1c2', '#5d6677']} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(8, (j) => <path key={j} d={`M${j * 270} 0V930`} stroke="#0b0d12" strokeWidth={26} opacity={0.5} />)}<rect y={930} width={W} height={150} fill="#16181f" />{ra(20, (j) => <path key={j} d={`M${j * 110 - 20} 930l44 0l-26 24h-44Z`} fill={j % 2 ? '#f0b429' : '#16181f'} />)}
    <circle cx={wx} cy={wy} r={560} fill="url(#o)" opacity={fl * 0.8} /><g transform="translate(620 520)"><path d="M-240 190L-280 410M240 190L280 410M-300 300H300" stroke="#3a414e" strokeWidth={26} /><rect x={-300} y={-190} width={600} height={380} rx={14} fill="#1b1f28" /><rect x={-300} y={-190} width={600} height={380} rx={14} fill="none" stroke="url(#st)" strokeWidth={34} /><path d="M-300 -110H300" stroke="url(#st)" strokeWidth={20} />{ra(3, (j) => <circle key={j} cx={-256 + j * 40} cy={-150} r={11} fill={['#ff6b5e', '#ffc145', '#4fd08a'][j]} />)}<rect x={-250} y={-70} width={230} height={210} rx={8} fill="#2a303c" /><path d="M20 -50H250M20 -6H210M20 38H250M20 82H150" stroke="#2f3644" strokeWidth={18} strokeLinecap="round" />
      {ra(4, (j) => { const a = SP[j], b = SP[(j + 1) % 4]; return ra(16, (m) => { const u = (m + 0.5) / 16, s0 = (seglen.slice(0, j).reduce((x, y) => x + y, 0) + u * seglen[j]) / 1960, age = md(t - s0), h = Math.exp(-age * 7); return <circle key={j + '-' + m} cx={lp(a[0], b[0], u)} cy={lp(a[1], b[1], u)} r={9} fill={mx('#3b424f', '#ffdf9a', h)} opacity={0.9} />; }); })}</g>
    <g transform={`translate(${bx} 940)`}><path d="M-130 0L-96 -70H96L130 0Z" fill="#2a2d36" /><rect x={-80} y={-130} width={160} height={70} rx={16} fill="#f08a24" stroke="#5c2a08" strokeWidth={6} /></g>{arm(bx, by, ex, ey, 74)}{arm(ex, ey, tx, ty, 52)}<path d={`M${bx} ${by - 30}Q${ex + 120} ${ey - 120} ${tx} ${ty - 30}`} stroke="#14161c" strokeWidth={11} fill="none" />{jo(bx, by, 62)}{jo(ex, ey, 50)}{jo(tx, ty, 34)}<path d={`M${tx} ${ty}L${wx + 8} ${wy - 14}`} stroke="#8b93a5" strokeWidth={18} strokeLinecap="round" /><circle cx={wx} cy={wy} r={130 * fl} fill="url(#g)" /><circle cx={wx} cy={wy} r={16} fill="#fff" /></Sv>
    <Cv t={t} d={(c) => { const r = mulberry32(6); for (let n = 0; n < 130; n++) { const p = md(r() + t * (9 + Math.floor(r() * 5))), an = -Math.PI * (r() * 1.1 - 0.05), v = 140 + r() * 330, x = wx + Math.cos(an) * v * p, y = wy + Math.sin(an) * v * p + p * p * 330; c.globalAlpha = 1 - p; c.strokeStyle = r() > 0.4 ? '#ffd27a' : '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(an) * 16, y - (Math.sin(an) + p * 1.6) * 16); c.stroke(); } }} /></>; };
