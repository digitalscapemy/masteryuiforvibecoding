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

/** lebuh raya malam bertambah lorong dengan jejak lampu. */
export const U0734WideningHighway: React.FC = () => { const t = useT(); const ex = hold(t, 0.14, 0.34, 0.66, 0.86), vx = 960, vy = 400; const pr = (x: N, z: N) => { const s = 1 / (0.06 + z * 2.6); return [vx + x * s * 9.5, vy + s * 42]; }; const quad = (x0: N, x1: N, z0: N, z1: N) => pg([pr(x0, z0), pr(x1, z0), pr(x1, z1), pr(x0, z1)]);
  return <><Sv><defs><LG id="s" c={['#070b24', '#141a4a', '#4a2f72', '#c9607a']} /><RG id="g" c="#ff9a7a" a={0.6} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(70, (i) => <circle key={i} cx={md(i * 0.7548) * W} cy={md(i * 0.5698) * 320} r={1 + i % 3 * 0.7} fill="#fff" opacity={0.3 + 0.4 * Math.abs(wave(t, 1 + i % 2, i * 0.2))} />)}<ellipse cx={960} cy={430} rx={1100} ry={150} fill="url(#g)" />
    {ra(44, (i) => { const x = i * 46 - 20, h = 24 + (i * 37 % 90) * (1 - Math.abs(i - 22) / 40); return <g key={i}><rect x={x} y={424 - h} width={42} height={h + 10} fill="#120f33" />{ra(3, (k) => <rect key={k} x={x + 7 + (k % 2) * 16} y={430 - h + k * 14} width={6} height={6} fill="#ffd98a" opacity={wave(t, 1, i * 0.2 + k * 0.3) > 0 ? 0.9 : 0.2} />)}</g>; })}<rect y={420} width={W} height={660} fill="#0e1029" />
    <path d={quad(-15, 15, 0, 1)} fill="#15183a" /><path d={quad(-9 - ex * 4, 9 + ex * 4, 0, 1)} fill="#232748" /><path d={quad(-9 - ex * 4, -9 - ex * 4 + 0.28, 0, 1)} fill="#ffd98a" /><path d={quad(9 + ex * 4 - 0.28, 9 + ex * 4, 0, 1)} fill="#ffd98a" /><path d={quad(-0.5, 0.5, 0, 1)} fill="#4a4f80" />
    {[-12, -9, -6.3, -3.4, 3.4, 6.3, 9, 12].map((x, i) => { const inn = Math.abs(x) < 8, edge = Math.abs(x) > 8; const o = inn ? 1 : ex; return o > 0.02 && Math.abs(x) < 9 + ex * 4 - 0.5 && ra(13, (k) => { const z = md(k / 13 + (x < 0 ? t * 6 / 13 * 2 : -t * 6 / 13 * 2)), z1 = z + 0.03; return z < 0.97 && <path key={i + '-' + k} d={quad(x - 0.07, x + 0.07, z, z1)} fill={edge ? '#5fe6ff' : '#fff'} opacity={o * 0.8} />; }); })}</Sv>
    <Cv t={t} d={(c, t) => { c.lineCap = 'round'; const r = mulberry32(12); const LN = [-10.6, -7.6, -4.9, -2, 2, 4.9, 7.6, 10.6]; LN.forEach((x, l) => { const o = Math.abs(x) > 9 ? ex : 1; for (let i = 0; i < 8; i++) { const sp = 1 + Math.floor(r() * 3), ph = r(), ln = 0.12 + r() * 0.2, jx = (r() - 0.5) * 0.5; if (o < 0.02) continue; const q = md(ph + t * sp), z = x < 0 ? 1.15 - q * 1.35 : -0.2 + q * 1.35; for (const e of [-0.55, 0.55]) { const a = pr(x + jx + e, Math.max(0, z)), b = pr(x + jx + e, Math.max(0, z + ln)); if (z + ln < 0) continue; const w = 2 + 15 * Math.pow(1 - cl(z), 9); const g = c.createLinearGradient(a[0], a[1], b[0], b[1]); const col = x < 0 ? '255,240,205' : '255,62,66'; g.addColorStop(x < 0 ? 0 : 0, `rgba(${col},${x < 0 ? 1 : 0.95})`); g.addColorStop(1, `rgba(${col},0)`); c.globalAlpha = o * cl((1.1 - z) * 3); c.strokeStyle = g; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } } }); }} />
    <Sv>{[1, -1].map((s) => ra(6, (i) => { const z = md(i / 6 - t * 2), p = pr(s * (10.5 + ex * 4), z), k = 1 / (0.06 + z * 2.6) * 17; return <g key={s + '-' + i} opacity={cl((1 - z) * 4) * cl(z * 30)}><path d={`M${p[0]} ${p[1]}V${p[1] - k * 9}Q${p[0]} ${p[1] - k * 10} ${p[0] - s * k * 2} ${p[1] - k * 10}`} stroke="#3a3f6b" strokeWidth={k * 0.4} fill="none" /><ellipse cx={p[0] - s * k * 2} cy={p[1] - k * 9.9} rx={k} ry={k * 0.28} fill="#ffe7b0" /></g>; }))}</Sv></>; };
