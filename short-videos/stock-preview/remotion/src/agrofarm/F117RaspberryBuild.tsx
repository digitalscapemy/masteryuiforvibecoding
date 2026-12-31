import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Raspberi dibina dari bebola 3D: terurai mengorbit, kemudian berkumpul jadi buah. Ruang teks kiri. */
type D = {p: [number, number, number]; r: number; d: number; c: number; w: number; o: number};
const DR: D[] = (() => {
  const r = mulberry32(5), o: D[] = [], rows = 11;
  for (let j = 0; j < rows; j++) { const v = j / (rows - 1), y = -1.02 + v * 2.18, rad = 0.9 * Math.pow(Math.sin(Math.PI * (0.2 + v * 0.76)), 0.62) * (1 - v * 0.24), n = Math.max(1, Math.round((TAU * rad) / 0.37)); for (let i = 0; i < n; i++) { const a = ((i + (j % 2) * 0.5) / n) * TAU; o.push({p: [Math.cos(a) * rad, y, Math.sin(a) * rad], r: 0.222 - v * 0.035 + r() * 0.012, d: 0.9 + r() * 1.5, c: r(), w: r(), o: (v * 0.6 + r() * 0.4) * 0.12}); } }
  return o;
})();
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * u * (u * (u * 6 - 15) + 10); };

export const F117RaspberryBuild: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1260, 420, 80, 1100, 540, 1350); bg.addColorStop(0, '#fff3f0'); bg.addColorStop(0.45, '#fbd3d4'); bg.addColorStop(1, '#ec9fae'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const CX = 1290, CY = 520, R = 260, F = 5.4;
    // apart: 0 bercantum (t~0), 1 terurai (t~0.5)
    const ap = (o: number) => sm((t - 0.2 - o) / 0.24) * (1 - sm((t - 0.6 - o) / 0.26));
    const all = ap(0.05), sh = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    sh.addColorStop(0, `rgba(140,30,60,${0.42 - all * 0.26})`); sh.addColorStop(1, 'rgba(140,30,60,0)');
    g.save(); g.translate(CX, 958); g.scale(300 + all * 220, 46 + all * 16); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    const rot = t * TAU, tilt = 0.24;
    const tr = (p: number[], rr: number) => { const c = Math.cos(rr), s = Math.sin(rr), x = p[0] * c + p[2] * s, z0 = -p[0] * s + p[2] * c, y = p[1] * Math.cos(tilt) - z0 * Math.sin(tilt), z = p[1] * Math.sin(tilt) + z0 * Math.cos(tilt), k = F / (F + z); return [CX + x * R * k, CY + y * R * k, z, k]; };
    type It = {z: number; f: () => void}; const items: It[] = [];
    for (const d of DR) {
      const a = ap(d.o), sw = a * (1.2 + d.w * 1.4), m = 1 + a * d.d, cs = Math.cos(sw), sn = Math.sin(sw), q = [d.p[0] * cs * m + d.p[2] * sn * m, d.p[1] * (1 + a * d.d * 0.32) + wave(t, 2, d.w) * 0.06 * a, (-d.p[0] * sn + d.p[2] * cs) * m], [x, y, z, k] = tr(q, rot), r = d.r * R * k * (1 - a * 0.18 + 0.02 * wave(t, 2, d.w));
      items.push({z, f: () => {
        const dk = Math.max(0, Math.min(1, (z + 0.2) / 2.6)), mix = (u: number, v: number) => u + (v - u) * dk;
        const h = g.createRadialGradient(x - r * 0.34, y - r * 0.4, r * 0.05, x, y, r * 1.02), L = 46 + d.c * 6;
        h.addColorStop(0, `hsl(352 88% ${mix(L + 26, L + 30)}%)`); h.addColorStop(0.4, `hsl(348 ${mix(82, 62)}% ${mix(L, L + 18)}%)`); h.addColorStop(0.85, `hsl(342 ${mix(84, 58)}% ${mix(L - 19, L + 6)}%)`); h.addColorStop(1, `hsl(346 80% ${mix(L - 12, L + 10)}%)`);
        g.fillStyle = 'rgba(90,6,34,.2)'; g.beginPath(); g.arc(x + r * 0.08, y + r * 0.13, r * 1.03, 0, TAU); g.fill();
        g.fillStyle = h; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,255,255,.82)'; g.beginPath(); g.ellipse(x - r * 0.34, y - r * 0.42, r * 0.2, r * 0.12, -0.7, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(255,200,205,.42)'; g.lineWidth = r * 0.07; g.beginPath(); g.arc(x, y, r * 0.84, 0.3, 1.5); g.stroke();
      }});
    }
    // teras + kelopak
    const [tx, ty] = tr([0, -1.1, 0], rot);
    items.push({z: 0.02, f: () => { const h = g.createLinearGradient(CX - 90, 0, CX + 90, 0); h.addColorStop(0, '#fff6ea'); h.addColorStop(1, '#e8b7a8'); g.fillStyle = h; g.globalAlpha = Math.min(1, all * 3); g.beginPath(); g.moveTo(CX - 92, CY - 250); g.bezierCurveTo(CX - 110, CY - 60, CX - 50, CY + 130, CX, CY + 170); g.bezierCurveTo(CX + 50, CY + 130, CX + 110, CY - 60, CX + 92, CY - 250); g.fill(); g.globalAlpha = 1; }});
    items.sort((a, b) => b.z - a.z).forEach((i) => i.f());
    const lift = -all * 40; g.save(); g.translate(tx, ty + lift - 10);
    for (const front of [false, true]) for (let i = 0; i < 6; i++) { const a = rot + (i / 6) * TAU, z = Math.sin(a); if (z < 0 !== !front) continue; const x = Math.cos(a) * 178, y = z * 58 + 34 + wave(t, 2, i / 6) * 4; g.fillStyle = front ? '#6fae4e' : '#457f3a'; g.beginPath(); g.moveTo(-Math.sin(a) * 34, 6 + Math.cos(a) * 10); g.quadraticCurveTo(x * 0.6 - z * 40, y * 0.35 - 20, x, y); g.quadraticCurveTo(x * 0.6 + z * 40, y * 0.35 + 12, Math.sin(a) * 34, 6 - Math.cos(a) * 10); g.fill(); g.strokeStyle = 'rgba(220,245,170,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 4); g.quadraticCurveTo(x * 0.6, y * 0.35 - 8, x * 0.9, y * 0.9); g.stroke(); }
    g.lineCap = 'round'; g.strokeStyle = '#457f3a'; g.lineWidth = 20; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(6, -44, 34, -74); g.stroke(); g.strokeStyle = '#a5cf6d'; g.lineWidth = 6; g.beginPath(); g.moveTo(-4, -4); g.quadraticCurveTo(1, -44, 29, -73); g.stroke(); g.restore();
  }, [t]);
  return <AbsoluteFill style={{background: '#fbd3d4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
