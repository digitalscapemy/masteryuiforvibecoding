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

/** Putar titik 3D (paksi y lalu x) dan unjur: [x, y, kedalaman, skala]. */
const p3 = (x: N, y: N, z: N, ry: N, rx: N, cx: N, cy: N, f = 1400): N[] => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry), c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx), k = f / (f + d); return [cx + a * k, cy + c * k, d, k]; };

/** awan isi padu daripada ribuan zarah berputar. */
const PT = (() => { const r = mulberry32(21), B = [[-250, 30, 10, 130], [-120, -40, 40, 165], [60, -80, -30, 190], [220, 10, 20, 150], [0, 40, 0, 170]], o: N[][] = []; while (o.length < 5200) { const b = B[Math.floor(r() * 5)], u = r() * 2 - 1, a = r() * TAU, q = Math.cbrt(0.35 + r() * 0.65) * b[3], s = Math.sqrt(1 - u * u), y = b[1] + u * q; if (y < 110) o.push([b[0] + s * Math.cos(a) * q, y, b[2] + s * Math.sin(a) * q, r(), r()]); } return o; })();
export const U0639VolumetricPuff: React.FC = () => { const t = useT(); return <><Sv bg="#03060d"><defs><RG id="g" c="#1c6fd0" a={0.5} /></defs><circle cx={1180} cy={520} r={820} fill="url(#g)" opacity={0.8} /><ellipse cx={1180} cy={850} rx={460} ry={60} fill="none" stroke="#2fb8ff" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="10 14" strokeDashoffset={-24 * 8 * t} /><ellipse cx={1180} cy={850} rx={360} ry={44} fill="none" stroke="#2fb8ff" strokeOpacity={0.3} strokeWidth={2} /></Sv>
    <Cv t={t} d={(c, t) => { const br = 1 + 0.045 * Math.sin(TAU * t * 2); for (const [x, y, z, a, b] of PT) { const w = 9 * Math.sin(TAU * (t * 2 + a)), p = p3(x * br + w, y * br + 9 * Math.sin(TAU * (t * 2 + b)), z * br, TAU * t, -0.18, 1180, 500, 1100), k = p[3] * 1.35; const X = 1180 + (p[0] - 1180) * 1.35, Yy = 500 + (p[1] - 500) * 1.35; const sh = cl((110 - y) / 330), sc = pulse(md(t * 2), (y + 260) / 420, 0.05); c.globalAlpha = cl(0.25 + (k - 1.05) * 1.1 + sc * 0.5, 0.08, 1); c.fillStyle = mx(mx('#2f6fff', '#d9f6ff', sh), '#ffffff', sc); const s = (1.6 + a * 2.4) * k; c.fillRect(X - s / 2, Yy - s / 2, s, s); }
      const r = mulberry32(3); for (let i = 0; i < 220; i++) { const q = md(r() + t * (1 + Math.floor(r() * 2))), a = r() * TAU, R = 360 * (1 - q * 0.5) * r(); c.globalAlpha = Math.sin(Math.PI * q) * 0.8; c.fillStyle = '#6fe3ff'; c.fillRect(1180 + Math.cos(a) * R, 850 + Math.sin(a) * R * 0.13 - q * 260, 3, 14); } }} /></>; };
