import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas 3D: batang heliks condong (kedalaman disusun); subunit baru terbang masuk di hujung, batang meluncur satu pusingan. */
const NP = 16, r = mulberry32(90), FL = R(70, () => [r() * W, r() * H, r(), r()]), IN = R(30, () => [r(), r() * TAU, r()]);
export const G0790MosaicVirusRod: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(900, 620, 60, 960, 540, 1200); g.addColorStop(0, '#4a2a86'); g.addColorStop(0.5, '#221248'); g.addColorStop(1, '#080414'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const f of FL) { const q = 14 + 50 * f[2], x = f[0] + 30 * Math.sin(TAU * (t + f[3])), y = f[1] + 20 * Math.cos(TAU * (t + f[3])), b = c.createRadialGradient(x, y, 1, x, y, q); b.addColorStop(0, `rgba(${f[3] > 0.6 ? '255,170,90' : '180,140,255'},.2)`); b.addColorStop(1, 'rgba(180,140,255,0)'); c.fillStyle = b; c.fillRect(x - q, y - q, q * 2, q * 2); }
    const RA = 190, PI2 = 62, tilt = 0.42, X0 = -260, turns = 34, sh = fr(t * 3), items: {z: number; f: () => void}[] = [];
    const pr = (u: number, a: number, q: number) => { const X = u, Y = Math.sin(a) * q, Z = Math.cos(a) * q, k = 1 / (1 - Z / 1500), x2 = X * 0.93 + Z * 0.36, z2 = Z * 0.93 - X * 0.36; const sx = (x2) * 1, sy = Y; return [960 + (sx * Math.cos(-tilt) - sy * Math.sin(-tilt)) * 1, 640 + (sx * Math.sin(-tilt) + sy * Math.cos(-tilt)) * 1, z2, k]; };
    const ball = (x: number, y: number, z: number, q: number, h: number, l: number, al = 1) => { const d = Math.max(0, Math.min(1, (z + 420) / 840)), b = c.createRadialGradient(x - q * 0.35, y - q * 0.42, q * 0.08, x, y, q); b.addColorStop(0, `hsla(${h},95%,${Math.min(96, l + 30)}%,${al})`); b.addColorStop(0.45, `hsla(${h},78%,${l * (0.5 + 0.5 * d)}%,${al})`); b.addColorStop(1, `hsla(${h - 14},80%,${l * 0.34 * (0.5 + 0.5 * d)}%,${al})`); c.fillStyle = b; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); };
    const end = 430; for (let n = 0; n < turns * NP; n++) { const th = (n / NP + sh) , u = -1556 + th * PI2, a = th * TAU - sh * TAU + 0.35 * 0; if (u > end) continue; const near = Math.max(0, 1 - (end - u) / 90), fly = ss(0, 1, near), rad = RA + 260 * fly ** 1.5, p = pr(u + 180 * fly ** 1.5, a, rad), p2 = pr(u + 180 * fly ** 1.5, a, rad - 52), al = 1 - fly, h = 262 + 20 * Math.sin(a) + ((n % 2) * 8), gl = 0.5 + 0.5 * Math.sin(TAU * (u / 620 - 2 * t)); items.push({z: p[2], f: () => { ball(p2[0], p2[1], p2[2], 34, h + 20, 44, al); ball(p[0], p[1], p[2], 41, h, 50 + 9 * gl, al); }}); }
    for (let k = 0; k < 130; k++) { const th = k / 130 * 6.4, u = end - 130 + th * PI2 * 0.9, a = th * TAU, q = 78 * (1 - 0.0 * th) + 30 * Math.sin(th * 1.3 + TAU * t) * (th / 6.4), p = pr(u, a + TAU * t, q); items.push({z: p[2] + 60, f: () => { ball(p[0], p[1], 260, 17, 30, 56); }}); }
    for (const i of IN) { const v = fr(i[0] + t * 2), e = 1 - ss(0, 1, v), a = i[1] + v * 3, p = pr(end - 20 + 460 * e, a, RA + 330 * e); items.push({z: p[2], f: () => ball(p[0], p[1], p[2], 24 + 15 * (1 - e), 268 + i[2] * 60 * e, 56, Math.min(1, v * 6, (1 - v) * 8))}); }
    items.sort((a, b) => a.z - b.z).forEach((i) => i.f());
    const v = c.createLinearGradient(0, 0, 0, 340); v.addColorStop(0, 'rgba(8,4,20,.6)'); v.addColorStop(1, 'rgba(8,4,20,0)'); c.fillStyle = v; c.fillRect(0, 0, W, 340);
  }} />;
};
