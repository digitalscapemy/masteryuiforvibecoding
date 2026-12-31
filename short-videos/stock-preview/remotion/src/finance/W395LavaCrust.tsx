import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kerak lahar dari atas (Voronoi canvas): kepingan basalt hitam hanyut dan berpecah di atas lahar menyala; bongkah jongkong logam separuh tenggelam. */
type P2 = [number, number];
const r = mulberry32(395), PX = 2400, CS = 150; // corak berkala PX mendatar
const NX = PX / CS, NY = 11, SD = Array.from({length: NX * NY}, (_, k) => ({x: ((k % NX) + 0.14 + r() * 0.72) * CS, y: (Math.floor(k / NX) - 1.2 + 0.14 + r() * 0.72) * CS, p: r(), a: 10 + r() * 20, h: r(), c: r()}));
const cell = (S: P2[], i: number, n: number[]): P2[] => { const s = S[i]; let p: P2[] = [[s[0] - 260, s[1] - 260], [s[0] + 260, s[1] - 260], [s[0] + 260, s[1] + 260], [s[0] - 260, s[1] + 260]]; for (const j of n) { let dx = S[j][0] - s[0]; if (dx > PX / 2) dx -= PX; if (dx < -PX / 2) dx += PX; const dy = S[j][1] - s[1]; if (dx * dx + dy * dy > 160000) continue; const mx = s[0] + dx / 2, my = s[1] + dy / 2, f = (v: P2) => (v[0] - mx) * dx + (v[1] - my) * dy, o: P2[] = []; for (let k = 0; k < p.length; k++) { const a = p[k], b = p[(k + 1) % p.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } } p = o; } return p; };
const NB = SD.map((_, i) => { const cx = i % NX, cy = Math.floor(i / NX), o: number[] = []; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if ((x || y) && cy + y >= 0 && cy + y < NY) o.push((cy + y) * NX + ((cx + x + NX) % NX)); return o; });
const EMB = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, p: r(), k: 1 + Math.floor(r() * 2), s: 1.6 + r() * 4, w: r()}));
const SPK = SD.map(() => Array.from({length: 9}, () => [(r() - 0.5) * 100, (r() - 0.5) * 100, 1.4 + r() * 5, r()]));
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#ffb52e'); bg.addColorStop(0.5, '#ff7a14'); bg.addColorStop(1, '#ffc84a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  // urat terang mengalir di bawah kerak
  for (let i = 0; i < 26; i++) { const x = ((i * 197 + t * W) % (W + 400)) - 200, y = ((i * 311) % (H + 200)) - 100, R = 130 + (i % 5) * 34, g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(255,250,190,.85)'); g.addColorStop(1, 'rgba(255,190,60,0)'); c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2); }
  const S = SD.map((s): P2 => [s.x + Math.cos(TAU * (t + s.p)) * s.a, s.y + Math.sin(TAU * (t + s.p)) * s.a * 0.8]), off = t * PX;
  SD.forEach((s, i) => { const p = cell(S, i, NB[i]); if (p.length < 3) return; const cx = p.reduce((a, v) => a + v[0], 0) / p.length, cy = p.reduce((a, v) => a + v[1], 0) / p.length, open = 0.12 + 0.1 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + s.p * 2 + s.x / PX))), k = 1 - open; for (const w of [0, -PX]) { const X = ((cx + off * 1) % PX) + w; if (X < -230 || X > W + 230) continue; const ox = X - cx, q = p.map((v): P2 => [cx + (v[0] - cx) * k + ox, cy + (v[1] - cy) * k]);
    const path = (d: P2[], dx = 0, dy = 0) => { c.beginPath(); d.forEach((v, j) => { const n = d[(j + 1) % d.length], mx = (v[0] + n[0]) / 2 + dx, my = (v[1] + n[1]) / 2 + dy; if (j) c.quadraticCurveTo(v[0] + dx, v[1] + dy, mx, my); else { const l = d[d.length - 1]; c.moveTo((l[0] + v[0]) / 2 + dx, (l[1] + v[1]) / 2 + dy); c.quadraticCurveTo(v[0] + dx, v[1] + dy, mx, my); } }); c.closePath(); };
    path(q); c.lineJoin = 'round'; c.strokeStyle = 'rgba(214,46,8,.75)'; c.lineWidth = 24; c.stroke(); c.strokeStyle = 'rgba(110,18,6,.9)'; c.lineWidth = 11; c.stroke();
    const g = c.createLinearGradient(cx + ox - 80, cy - 80, cx + ox + 80, cy + 80), b = 26 + s.c * 22; g.addColorStop(0, `rgb(${b + 44},${b + 34},${b + 34})`); g.addColorStop(0.5, `rgb(${b},${b - 4},${b})`); g.addColorStop(1, 'rgb(14,9,11)'); c.fillStyle = g; c.fill();
    c.save(); path(q); c.clip(); c.strokeStyle = 'rgba(255,180,120,.13)'; c.lineWidth = 5; for (let j = 0; j < 4; j++) { c.beginPath(); c.ellipse(cx + ox - 60 + s.h * 40, cy + 70, 40 + j * 30, 30 + j * 24, s.h * 3, Math.PI, TAU); c.stroke(); } SPK[i].forEach(([dx, dy, z, v]) => { c.fillStyle = v > 0.75 ? 'rgba(255,120,30,.85)' : v > 0.4 ? 'rgba(120,104,104,.5)' : 'rgba(0,0,0,.5)'; c.beginPath(); c.arc(cx + ox + dx, cy + dy, z, 0, TAU); c.fill(); }); c.restore(); path(q, -2, -3); c.strokeStyle = 'rgba(190,160,150,.17)'; c.lineWidth = 3; c.stroke(); } });
};
export const W395LavaCrust: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), S = 2;
  useLayoutEffect(() => { const c = ref.current?.getContext('2d', {willReadFrequently: true}); if (c) { c.setTransform(S, 0, 0, S, 0, 0); draw(c, t); } }, [t]);
  return <AbsoluteFill style={{background: '#ff7a14'}}><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H, position: 'absolute'}} />
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><radialGradient id="v395" cx=".5" cy=".5" r=".72"><stop offset=".45" stopColor="#120304" stopOpacity="0" /><stop offset="1" stopColor="#120304" stopOpacity=".72" /></radialGradient><radialGradient id="g395"><stop offset="0" stopColor="#fff0a8" stopOpacity=".7" /><stop offset="1" stopColor="#ff8a1c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#v395)" />{EMB.map((e, i) => { const q = (t * e.k + e.p) % 1; return <g key={i} opacity={Math.sin(q * Math.PI)}><circle cx={e.x + 70 * Math.sin(q * 5 + e.w * 6) + q * 80} cy={e.y - q * 150} r={e.s * 4} fill="url(#g395)" /><circle cx={e.x + 70 * Math.sin(q * 5 + e.w * 6) + q * 80} cy={e.y - q * 150} r={e.s} fill="#fff3c0" /></g>; })}</svg></AbsoluteFill>;
};
