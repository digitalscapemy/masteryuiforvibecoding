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

/** terowong jalur cahaya laju. */
const SK = (() => { const r = mulberry32(31); return ra(520, () => ({a: r() * TAU, r: 0.5 + r() * 0.9, z: r(), k: 1 + Math.floor(r() * 3), c: r(), w: 1 + r() * 3.4, l: 0.05 + r() * 0.16})); })();
export const U0716StreakTunnel: React.FC = () => { const t = useT(); return <AbsoluteFill style={{background: '#04030f'}}><Cv t={t} d={(c, t) => { const cx = 960 + wave(t, 1) * 60, cy = 540 + wave(t, 1, 0.25) * 34; const bg = c.createRadialGradient(cx, cy, 0, cx, cy, 1150); bg.addColorStop(0, '#3a2b9a'); bg.addColorStop(0.18, '#1d1258'); bg.addColorStop(0.5, '#0d0730'); bg.addColorStop(1, '#04030f'); c.fillStyle = bg; c.fillRect(0, 0, W, H); c.lineCap = 'round'; const R = (z: N) => 26 / (1.03 - z) ;
      for (let i = 0; i < 9; i++) { const z = md(i / 9 + t * 2), q = R(z) * 1.7; c.globalAlpha = Math.sin(Math.PI * z) * 0.5; c.strokeStyle = i % 2 ? '#5a3cff' : '#c72bd9'; c.lineWidth = 1 + z * z * 16; c.beginPath(); for (let k = 0; k <= 8; k++) { const a = k / 8 * TAU + 0.39 + TAU / 8 * t; const x = cx + Math.cos(a) * q * 1.5, y = cy + Math.sin(a) * q; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      for (const s of SK) { const z = md(s.z + t * s.k), z0 = Math.max(0, z - s.l * (0.4 + z)), a = s.a + 0.5 * z * 0.4, r1 = R(z) * s.r * 1.6, r0 = R(z0) * s.r * 1.6; if (r0 > 1500) continue; const col = s.c < 0.45 ? '#ff3fc0' : s.c < 0.8 ? '#4f7bff' : s.c < 0.93 ? '#5fe6ff' : '#ffffff'; const x0 = cx + Math.cos(a) * r0 * 1.5, y0 = cy + Math.sin(a) * r0, x1 = cx + Math.cos(a) * r1 * 1.5, y1 = cy + Math.sin(a) * r1; const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, col + '00'); g.addColorStop(1, col); c.globalAlpha = Math.min(1, z * 4) * Math.min(1, (1 - z) * 6); c.strokeStyle = g; c.lineWidth = s.w * (0.5 + z * z * 4.5); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, 190); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.2, 'rgba(190,170,255,.6)'); g.addColorStop(1, 'rgba(120,80,255,0)'); c.globalAlpha = 0.85 + 0.15 * wave(t, 4); c.fillStyle = g; c.fillRect(cx - 190, cy - 190, 380, 380); }} /></AbsoluteFill>; };
