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

/** ubur-ubur awan dengan tentakel data berjuntai. */
export const U0617CloudJellyfish: React.FC = () => { const t = useT(); return <><Sv><defs><LG id="s" c={['#070b2b', '#13245c', '#3a3f87', '#8a5a9a']} /><RG id="g" c="#9fb7ff" a={0.5} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(110, (i) => <circle key={i} cx={i * 211 % 1920} cy={i * 131 % 1080} r={1 + (i % 4) * 0.8} fill="#fff" opacity={0.25 + 0.6 * (0.5 + 0.5 * wave(t, 1 + i % 4, i * 0.23))} />)}<circle cx={1240} cy={420} r={620} fill="url(#g)" /></Sv>
    <Cv t={t} d={(c, t) => { const J = (cx: N, cy: N, s: N, ph: N, n: N, sd: N) => { const r = mulberry32(sd), b = wave(t, 2, ph), w = 300 * s * (1 + b * 0.07), h = 210 * s * (1 - b * 0.08), y0 = cy + wave(t, 2, ph - 0.12) * 20 * s; c.lineCap = 'round';
        for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, L = (420 + 260 * r()) * s, x0 = cx + u * w * 0.8, pk = r(), col = ['#ff9ad8', '#8fe6ff', '#ffffff', '#b6a4ff'][i % 4]; let px = x0, py = y0; for (let k = 1; k <= 26; k++) { const q = k / 26, x = x0 * (1 - q * 0.12) + cx * q * 0.12 + Math.sin(TAU * (t * 2 - q * 1.3 + ph + u * 0.3)) * 46 * q * s, y = y0 + q * L; c.globalAlpha = (1 - q) * 0.7; c.strokeStyle = col; c.lineWidth = (1 - q) * 9 * s + 1; c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke(); px = x; py = y; }
          for (let d = 0; d < 3; d++) { const q = md(pk + d / 3 + t), x = x0 * (1 - q * 0.12) + cx * q * 0.12 + Math.sin(TAU * (t * 2 - q * 1.3 + ph + u * 0.3)) * 46 * q * s, z = 11 * s; c.globalAlpha = Math.sin(Math.PI * q); c.fillStyle = '#fff'; c.fillRect(x - z / 2, y0 + q * L - z / 2, z, z); } }
        for (let i = 0; i < 520; i++) { const a = Math.PI * r(), q = Math.sqrt(r()), R = (16 + r() * 38) * s, l = 1 + 0.1 * Math.sin(a * 9), x = cx - Math.cos(a) * w * q * l, y = y0 - Math.sin(a) * h * q * l + r() * 12; c.globalAlpha = 0.16; c.fillStyle = mx(mx('#8a7fd0', '#ffffff', cl((y0 - y) / (h * 0.8))), '#ff9ad8', 0.3 * r()); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); } };
      J(1560, 250, 0.4, 0.3, 9, 5); J(420, 800, 0.3, 0.7, 7, 9); J(1230, 420, 1.15, 0, 17, 2); }} /></>; };
