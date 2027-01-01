// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const md = [[3, 5], [2, 6], [4, 7]], cf = (m, n, x, y) => Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y) - Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y);
const GR = (() => { const r = mulberry32(5), o = []; for (let i = 0; i < 6500; i++) { const p = md.map(([m, n]) => { let x = r(), y = r(); for (let k = 0; k < 30; k++) { const v = cf(m, n, x, y), h = 0.002, gx = (cf(m, n, x + h, y) - v) / h, gy = (cf(m, n, x, y + h) - v) / h, g = gx * gx + gy * gy + 8; x -= 0.6 * v * gx / g; y -= 0.6 * v * gy / g; } return [Math.min(0.995, Math.max(0.005, x + (r() - 0.5) * 0.014)), Math.min(0.995, Math.max(0.005, y + (r() - 0.5) * 0.014))]; }); o.push([p, r(), r()]); } return o; })();

/** pasir atas plat getar haptik | pasir beralih corak gelombang | plat logam | atas | simulasi canvas | hitam, pasir | tepi */
export const U0498VibrationSand: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(700, 400, 50, 900, 540, 1200); g.addColorStop(0, '#2e2a20'); g.addColorStop(1, '#0f0d0a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const S = 860, ox = 250, oy = 110, q = fr(t) * 3, n = Math.floor(q + 1e-6) % 3, f = q - Math.floor(q + 1e-6), sk = hump(f, 0.5, 0.62, 0.86, 1), jx = 1.6 * sk * Math.sin(TAU * t * 90), jy = 1.6 * sk * Math.cos(TAU * t * 75);
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.roundRect(ox + 20, oy + 26, S, S, 18); c.fill(); c.fillStyle = '#1d1c20'; c.beginPath(); c.roundRect(ox + jx - 14, oy + jy - 14, S + 28, S + 28, 22); c.fill(); const g2 = c.createLinearGradient(ox, oy, ox + S, oy + S); g2.addColorStop(0, '#3a3940'); g2.addColorStop(0.5, '#232227'); g2.addColorStop(1, '#2f2e34'); c.fillStyle = g2; c.beginPath(); c.roundRect(ox + jx - 8, oy + jy - 8, S + 16, S + 16, 18); c.fill();
    for (const col2 of ['#f2dcae', '#d9b877', '#fff3d6']) { c.fillStyle = col2; for (let i = 0; i < GR.length; i++) { const [p, a, b] = GR[i]; if ((a < 0.55 ? '#f2dcae' : a < 0.85 ? '#d9b877' : '#fff3d6') !== col2) continue; const k = ss(0.52 + 0.16 * b, 0.8 + 0.18 * b, f), m = 4 * k * (1 - k), A0 = p[n], B0 = p[(n + 1) % 3]; const x = A0[0] + (B0[0] - A0[0]) * k + 0.03 * m * Math.sin(a * 60 + f * 40), y = A0[1] + (B0[1] - A0[1]) * k + 0.03 * m * Math.cos(b * 60 + f * 34) - 0.02 * m * b, s = 2 + 1.6 * b; c.fillRect(ox + jx + x * S - s / 2, oy + jy + y * S - s / 2, s, s); } }
  });
  return (
    <AbsoluteFill style={{background: '#16140f'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="k" cx="0.4" cy="0.3" r="0.8" c="#e8e6e0,#8d8a84,#3a3834" /></defs><circle cx={680} cy={540} r={17} fill="url(#k)" />
        <g fill="none" stroke="#d9b877" strokeWidth={5} strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${1210 + i * 42} ${470 - i * 14}Q${1232 + i * 48} 540 ${1210 + i * 42} ${610 + i * 14}`} opacity={0.15 + 0.75 * pulse(fr(t * 6 - i / 6), 0.5, 0.16)} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
