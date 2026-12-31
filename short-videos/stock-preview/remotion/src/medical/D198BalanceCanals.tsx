import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Organ imbangan telinga dalam: tiga saluran separuh bulat bersudut tepat dari tembaga berkaca, cecair teal berputar mengikut goyangan kepala. */
type V = [number, number, number];
const ax: {u: V; v: V; c: V}[] = [{u: [1, 0, 0], v: [0, 1, 0], c: [-0.1, 1.05, 0]}, {u: [0, 0, 1], v: [0, 1, 0], c: [0.25, 0.98, 1]}, {u: [1, 0, 0], v: [0, 0, 1], c: [1.05, 0.12, 0.25]}], N = 132;
export const D198BalanceCanals: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'butt';
    let q: CanvasGradient = g.createRadialGradient(1260, 500, 60, 1100, 540, 1250); q.addColorStop(0, '#1d6a70'); q.addColorStop(0.45, '#0f434c'); q.addColorStop(1, '#061c24'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // lengkung aras giroskop di belakang
    for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(240,170,120,${0.17 - i * 0.03})`; g.lineWidth = 2; g.setLineDash([3, 13]); g.lineDashOffset = -(i % 2 ? 1 : -1) * t * 16 * 12; g.beginPath(); g.arc(1270, 540, 400 + i * 62, 0, TAU); g.stroke(); } g.setLineDash([]);
    const ry = 0.62 + 0.55 * Math.sin(TAU * t), rx = 0.36 + 0.16 * Math.sin(TAU * t + 1.4), rz = 0.17 * Math.sin(TAU * t + 0.6), S = 200, CX = 1235, CY = 620;
    const pj = (p: V) => { const [x, y, z] = p, a = x * Math.cos(rz) - y * Math.sin(rz), b = x * Math.sin(rz) + y * Math.cos(rz), c = a * Math.cos(ry) + z * Math.sin(ry), d = -a * Math.sin(ry) + z * Math.cos(ry), e = b * Math.cos(rx) - d * Math.sin(rx), f = b * Math.sin(rx) + d * Math.cos(rx), k = 1 + f * 0.09; return {x: CX + c * S * k, y: CY - e * S * k, z: f, k}; };
    g.save(); g.translate(CX, 985); g.scale(1, 0.11); q = g.createRadialGradient(0, 0, 20, 0, 0, 430); q.addColorStop(0, 'rgba(0,8,12,0.75)'); q.addColorStop(1, 'rgba(0,8,12,0)'); g.fillStyle = q; g.fillRect(-440, -440, 880, 880); g.restore();
    const IT: {z: number; f: () => void}[] = [];
    ax.forEach((c, ci) => { const P = Array.from({length: N + 1}, (_, i) => { const a = (i / N) * TAU; return pj([c.c[0] + c.u[0] * Math.cos(a) * 1.08 + c.v[0] * Math.sin(a) * 1.08, c.c[1] + c.u[1] * Math.cos(a) * 1.08 + c.v[1] * Math.sin(a) * 1.08, c.c[2] + c.u[2] * Math.cos(a) * 1.08 + c.v[2] * Math.sin(a) * 1.08]); });
      for (let i = 0; i < N; i++) { const a = P[i], b = P[i + 1], z = (a.z + b.z) / 2, li = 0.62 + 0.2 * z, am = Math.exp(-(((i - (ci === 2 ? 63 : 91)) / 7) ** 2)), w = 58 * a.k * (1 + 0.75 * am), dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, hl = nx * -0.42 + ny * -0.9; const col = (r: number, gg: number, bb: number) => `rgb(${Math.round(Math.min(255, r * li))},${Math.round(Math.min(255, gg * li))},${Math.round(Math.min(255, bb * li))})`, ln = (o: number, ww: number, cc: string) => { g.strokeStyle = cc; g.lineWidth = ww; g.beginPath(); g.moveTo(a.x + nx * o - dx * 0.4, a.y + ny * o - dy * 0.4); g.lineTo(b.x + nx * o + dx * 0.4, b.y + ny * o + dy * 0.4); g.stroke(); };
        IT.push({z, f: () => { ln(0, w, col(150, 78, 46)); ln(w * 0.05 * hl, w * 0.84, col(238, 146, 92)); ln(w * 0.02 * hl, w * 0.6, '#0b3d46'); const ph = (((i / N) * 6 - (ci % 2 ? -1 : 1) * (2 * t) + 6) % 1 + 1) % 1, fl = 0.5 + 0.5 * Math.cos(TAU * ph); ln(0, w * 0.5, `rgb(${Math.round(20 + 90 * fl)},${Math.round(130 + 110 * fl)},${Math.round(150 + 86 * fl)})`); ln(w * 0.15 * hl, w * 0.1, `rgba(230,255,255,${0.35 + 0.4 * fl})`); ln(w * 0.37 * hl, w * 0.07, `rgba(255,236,214,${0.8 * Math.abs(hl)})`); }}); } });
    // vestibul pusat + pangkal koklea
    const V0 = pj([0.05, -0.2, 0.1]); IT.push({z: V0.z + 0.1, f: () => { const r = 118; const G = g.createRadialGradient(V0.x - 42, V0.y - 48, 6, V0.x, V0.y, r); G.addColorStop(0, '#ffe6cc'); G.addColorStop(0.4, '#e98e58'); G.addColorStop(1, '#7c3a1e'); g.fillStyle = G; g.beginPath(); g.ellipse(V0.x, V0.y, r, r * 0.86, rz, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(V0.x - 42, V0.y - 52, 26, 11, -0.6, 0, TAU); g.fill(); }});
    const Q = pj([-0.95, -0.72, 0.5]); IT.push({z: Q.z + 0.3, f: () => { const at = (u: number) => { const a = 0.5 - u * TAU * 2.2, r = 96 * (1 - u) + 8; return [Q.x + Math.cos(a) * r, Q.y + Math.sin(a) * r * 0.9]; }; for (let i = 0; i < 170; i++) { const u = i / 170, [x, y] = at(u), [x2, y2] = at(u + 1.7 / 170), w = 66 * (1 - u * 0.7), l = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / l, ny = (x2 - x) / l, hl = nx * -0.42 + ny * -0.9; for (const [o, ww, c] of [[0, 1, '#7a381c'], [0.05, 0.86, '#c9683a'], [0.12, 0.6, '#ea935c'], [0.2, 0.3, '#ffbf8e'], [0.25, 0.1, '#ffe9d2']] as [number, number, string][]) { g.strokeStyle = c; g.lineWidth = w * ww; g.beginPath(); g.moveTo(x + nx * o * hl * w, y + ny * o * hl * w); g.lineTo(x2 + nx * o * hl * w, y2 + ny * o * hl * w); g.stroke(); } } }});
    IT.sort((a, b) => a.z - b.z).forEach((i) => i.f());
    for (let i = 0; i < 44; i++) { const u = (i * 0.618 + t) % 1, x = 680 + ((i * 151) % 1200) + 20 * Math.sin(TAU * (t + i * 0.3)), y = H - u * H, r = 1.6 + (i % 4) * 1.3; g.fillStyle = `rgba(170,244,240,${0.55 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0f434c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
