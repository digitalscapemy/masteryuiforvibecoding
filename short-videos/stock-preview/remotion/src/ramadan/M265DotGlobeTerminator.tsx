import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glob titik hologram: bumi berputar melalui garis siang malam, lampu bandar menyala bila masuk malam, gelang orbit. */
const CX = 1290, CY = 540, R0 = 390;
// benua dianggar sebagai elips [lon, lat, rlon, rlat, sudut] dalam darjah
const LAND: number[][] = [[20, 5, 17, 17, 0], [5, 17, 20, 13, 0], [28, -14, 13, 20, 10], [46, 6, 6, 7, 0], [47, -19, 3, 7, 10], [45, 24, 12, 11, 20], [15, 50, 20, 9, 5], [-3, 41, 6, 5, 0], [17, 63, 8, 8, 20], [60, 58, 38, 12, 0], [105, 60, 42, 13, 0], [150, 65, 24, 7, 0], [75, 38, 28, 14, 0], [106, 34, 18, 13, 0], [78, 20, 9, 12, 0], [102, 15, 8, 9, 0], [102, 2, 4, 9, -35], [114, 1, 7, 6, 0], [121, -3, 4, 5, 0], [140, -5, 9, 4, 15], [122, 12, 3, 7, 0], [138, 37, 3, 7, 35], [134, -25, 19, 12, 0], [146, -20, 7, 12, 0], [172, -42, 3, 6, 30], [-100, 48, 30, 13, 0], [-110, 62, 34, 9, 0], [-92, 35, 20, 9, 0], [-102, 23, 7, 9, 35], [-86, 14, 6, 3, 30], [-42, 72, 14, 10, 0], [-62, -3, 17, 11, 0], [-56, -14, 16, 12, 0], [-66, -34, 6, 18, -8], [-1, 53, 3, 5, 0], [-150, 64, 12, 6, 0]];
const isLand = (lo: number, la: number) => LAND.some(([a, b, c, d, q]) => { let x = lo - a; if (x > 180) x -= 360; if (x < -180) x += 360; const y = la - b, r = (q * Math.PI) / 180, u = x * Math.cos(r) + y * Math.sin(r), v = -x * Math.sin(r) + y * Math.cos(r); return (u / c) ** 2 + (v / d) ** 2 < 1; });
const rnd = mulberry32(55);
const DOTS = (() => { const o: {x: number; y: number; z: number; l: boolean; city: number}[] = [], N = 7600, G = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * G, x = q * Math.sin(a), z = q * Math.cos(a), l = isLand((Math.atan2(x, z) * 180) / Math.PI, (Math.asin(y) * 180) / Math.PI); if (l || i % 4 === 0) o.push({x, y, z, l, city: l && rnd() > 0.74 ? rnd() : 0}); } return o; })();
const ST = Array.from({length: 150}, () => ({x: rnd() * W, y: rnd() * H, s: 0.6 + rnd() * 1.6, p: rnd()}));

export const M265DotGlobeTerminator: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), {width} = useVideoConfig(), S = 2 * (width / W);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(S, 0, 0, S, 0, 0);
    const bg = c.createRadialGradient(CX, CY, 60, CX, CY, 1300); bg.addColorStop(0, '#0d3550'); bg.addColorStop(0.5, '#071a2f'); bg.addColorStop(1, '#030812'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(80,200,230,0.06)'; c.lineWidth = 1; c.beginPath(); for (let x = 0; x <= W; x += 60) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = 0; y <= H; y += 60) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    for (const s of ST) { c.fillStyle = `rgba(190,235,255,${0.35 + 0.3 * wave(t, 2, s.p)})`; c.fillRect(s.x, s.y, s.s, s.s); }
    const T = 0.36, ct = Math.cos(T), st = Math.sin(T), sun = [-0.72, 0.42, 0.55], sp = t * TAU + 1.2, cs = Math.cos(sp), sn = Math.sin(sp);
    const pr = (x: number, y: number, z: number) => { const x1 = x * cs + z * sn, z1 = -x * sn + z * cs; const x2 = x1 * ct - y * st, y2 = x1 * st + y * ct; const y3 = y2 * 0.97 - z1 * 0.24, z3 = y2 * 0.24 + z1 * 0.97; return [x2, y3, z3]; };
    const orbit = (rad: number, inc: number, ph: number, k: number, front: boolean, col: string) => { c.strokeStyle = col; c.lineWidth = 1.8; c.beginPath(); let on = false; const f = (a: number) => [rad * Math.cos(a), rad * Math.sin(a) * Math.sin(inc), rad * Math.sin(a) * Math.cos(inc)]; for (let i = 0; i <= 160; i++) { const [x, y, z] = f((i / 160) * TAU), vis = front ? z >= 0 : z < 0 && Math.hypot(x, y) > 1; const px = CX + R0 * (x * 0.94 - y * 0.34), py = CY - R0 * (x * 0.34 + y * 0.94); if (vis) { on ? c.lineTo(px, py) : c.moveTo(px, py); on = true; } else on = false; } c.stroke();
      for (let j = 0; j < 14; j++) { const [x, y, z] = f(TAU * (k * t + ph) - j * 0.035), vis = front ? z >= 0 : z < 0 && Math.hypot(x, y) > 1; if (!vis) continue; c.fillStyle = `rgba(255,236,190,${1 - j / 14})`; c.beginPath(); c.arc(CX + R0 * (x * 0.94 - y * 0.34), CY - R0 * (x * 0.34 + y * 0.94), 7 * (1 - j / 16), 0, TAU); c.fill(); } };
    orbit(1.24, 0.35, 0, 1, false, 'rgba(120,230,255,0.25)'); orbit(1.42, -0.5, 0.4, -1, false, 'rgba(255,170,90,0.22)');
    const halo = c.createRadialGradient(CX - 60, CY - 40, R0 * 0.9, CX - 30, CY - 20, R0 * 1.3); halo.addColorStop(0, 'rgba(90,220,255,0.5)'); halo.addColorStop(1, 'rgba(90,220,255,0)'); c.fillStyle = halo; c.beginPath(); c.arc(CX, CY, R0 * 1.36, 0, TAU); c.fill();
    const gd = c.createRadialGradient(CX - 260, CY - 170, 30, CX - 40, CY, R0 * 1.15); gd.addColorStop(0, '#1b7a9c'); gd.addColorStop(0.5, '#0b3a5c'); gd.addColorStop(0.75, '#071a33'); gd.addColorStop(1, '#040c1c'); c.fillStyle = gd; c.beginPath(); c.arc(CX, CY, R0, 0, TAU); c.fill();
    for (const d of DOTS) {
      const [x, y, z] = pr(d.x, d.y, d.z), px = CX + R0 * x, py = CY - R0 * y, li = x * sun[0] + y * sun[1] + z * sun[2], day = Math.min(1, Math.max(0, li * 4 + 0.5)), dusk = Math.exp(-((li / 0.13) ** 2));
      if (z < 0.02) continue; const f = Math.min(1, z * 3);
      if (!d.l) { c.fillStyle = `rgba(110,210,240,${(0.08 + 0.22 * day) * f})`; c.fillRect(px - 0.9, py - 0.9, 1.8, 1.8); continue; }
      const s = (1.5 + 2.2 * z) * (0.75 + 0.35 * day);
      c.fillStyle = `rgba(${Math.round(60 + 130 * day + 190 * dusk)},${Math.round(130 + 115 * day - 10 * dusk)},${Math.round(190 + 50 * day - 110 * dusk)},${(0.4 + 0.6 * day) * f})`; c.beginPath(); c.arc(px, py, s, 0, TAU); c.fill();
      if (d.city && day < 0.6) { const o = (1 - day / 0.6) * f * (0.8 + 0.2 * wave(t, 4, d.city)); c.fillStyle = `rgba(255,190,90,${0.22 * o})`; c.beginPath(); c.arc(px, py, 9 * f, 0, TAU); c.fill(); c.fillStyle = `rgba(255,228,160,${o})`; c.beginPath(); c.arc(px, py, 2.7, 0, TAU); c.fill(); }
    }
    // garis terminator
    c.strokeStyle = 'rgba(255,190,110,0.55)'; c.lineWidth = 2.4; c.beginPath(); const L = Math.hypot(...sun), n = sun.map((q) => q / L), u0 = [-n[1], n[0], 0], ul = Math.hypot(...u0), u = u0.map((q) => q / ul), v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]; let on = false;
    for (let i = 0; i <= 160; i++) { const a = (i / 160) * TAU, q = [0, 1, 2].map((j) => u[j] * Math.cos(a) + v[j] * Math.sin(a)); if (q[2] > 0) { on ? c.lineTo(CX + R0 * q[0], CY - R0 * q[1]) : c.moveTo(CX + R0 * q[0], CY - R0 * q[1]); on = true; } else on = false; } c.stroke();
    orbit(1.24, 0.35, 0, 1, true, 'rgba(120,230,255,0.6)'); orbit(1.42, -0.5, 0.4, -1, true, 'rgba(255,170,90,0.5)');
  }, [t, S]);
  return <AbsoluteFill><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} /></AbsoluteFill>;
};
