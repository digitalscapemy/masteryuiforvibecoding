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

/** mainan paku timbul membentuk awan. */
export const U0625PinArtCloud: React.FC = () => { const t = useT(); const B = [[-5.2, 1.5, 3], [-2, -0.6, 3.9], [2.2, -1.6, 4.2], [5.6, 0.8, 3.4], [0, 1.6, 4]];
  return <><Sv><defs><radialGradient id="b" cx=".4" cy=".35"><stop offset="0" stopColor="#27406e" /><stop offset="1" stopColor="#080d1c" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" /></Sv>
    <Cv t={t} d={(c, t) => { const amt = 0.62 + 0.38 * Math.sin(TAU * t), nx = 44, ny = 25; const px = (x: N, y: N, z: N) => [820 + x * 36 + y * 7 - z * 0.25, 560 + y * 34 - z * 0.72]; c.fillStyle = '#0a1122'; c.beginPath(); ([[-22.8, -13], [22.8, -13], [22.8, 13.4], [-22.8, 13.4]] as N[][]).forEach((q, i) => { const p = px(q[0], q[1], 0); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.lineWidth = 16; c.strokeStyle = '#3d4b6e'; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#8fa4d4'; c.stroke();
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i - 21.5, y = j - 12, u = x * 0.62, v = y * 0.72; let m = -1; for (const [a, b, r] of B) m = Math.max(m, 1 - Math.hypot(u - a, v - b) / r); const ins = v < 3.6 ? cl(m * 3) : 0; const rip = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - Math.hypot(x, y) / 16)); const z = ins * (46 + 74 * Math.sqrt(Math.max(0, m))) * amt + 7 + rip * (ins ? 12 : 16); const a = px(x, y, 0), b = px(x, y, z); const g = mx('#31456f', '#dfe9ff', cl(z / 110)); c.lineCap = 'round'; c.lineWidth = 9; c.strokeStyle = '#1b2848'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#6f88bd'; c.stroke(); c.fillStyle = mx(g, '#37d4ff', ins ? 0.25 * rip : 0); c.beginPath(); c.arc(b[0], b[1], 13, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(b[0] - 4, b[1] - 4, 3.6, 0, TAU); c.fill(); } }} /></>; };
