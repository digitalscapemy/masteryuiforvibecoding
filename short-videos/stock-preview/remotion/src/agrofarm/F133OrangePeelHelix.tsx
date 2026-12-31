import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Oren dikupas: jalur kulit berpilin 3D mengelilingi isi, mengembang dan merapat sambil berputar. Ruang teks kiri. */
const CX = 1290, CY = 530, S = 200, F = 6, TILT = 0.3, TURN = 5, NU = 480, NV = 6;
type V = [number, number, number];
const PORE = (() => { const r = mulberry32(7); return Array.from({length: NU * NV * 2}, () => [r(), r(), r()]); })();

export const F133OrangePeelHelix: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1290, 440, 60, 1050, 540, 1400); bg.addColorStop(0, '#fffaf0'); bg.addColorStop(0.5, '#fde6c4'); bg.addColorStop(1, '#f3b777'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const o = 0.5 + 0.5 * Math.cos(TAU * t), op = o * o * (3 - 2 * o), rot = -t * TAU, ct = Math.cos(TILT), st = Math.sin(TILT);
    const P = (p: V): V => { const y = p[1] * ct - p[2] * st, z = p[1] * st + p[2] * ct, k = F / (F - z); return [CX + p[0] * S * k, CY - y * S * k, z]; };
    const fs = g.createRadialGradient(0, 0, 0, 0, 0, 1); fs.addColorStop(0, 'rgba(160,80,20,.42)'); fs.addColorStop(1, 'rgba(160,80,20,0)'); g.save(); g.translate(CX, 985); g.scale(330 + op * 110, 46); g.fillStyle = fs; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    const items: {z: number; f: () => void}[] = [];
    // isi oren: ulas sebagai jalur longitud
    const M = 10, SUB = 6, R0 = 0.955;
    for (let i = 0; i < M; i++) for (let s = 0; s < SUB; s++) for (let j = 0; j < 16; j++) {
      const bul = (q: number) => 1 - 0.1 * Math.abs(2 * q - 1) ** 3, a = (q: number) => rot * 1 + ((i + q) / M) * TAU, pt = (q: number, v: number): V => { const th = v * Math.PI, r = R0 * bul(q); return [Math.cos(a(q)) * Math.sin(th) * r, Math.cos(th) * r * 0.95, Math.sin(a(q)) * Math.sin(th) * r]; };
      const q0 = s / SUB, q1 = (s + 1) / SUB, v0 = j / 16, v1 = (j + 1) / 16, pts = [pt(q0, v0), pt(q1, v0), pt(q1, v1), pt(q0, v1)].map(P), mq = (q0 + q1) / 2, th = ((v0 + v1) / 2) * Math.PI, m = a(mq), n: V = [Math.cos(m) * Math.sin(th), Math.cos(th), Math.sin(m) * Math.sin(th)], nz = n[1] * st + n[2] * ct; if (nz < -0.15) continue;
      const li = 0.6 + 0.5 * Math.max(0, n[0] * -0.45 + n[1] * 0.6 + n[2] * 0.62), ed = Math.abs(2 * mq - 1), c = ed > 0.7 ? [255, 226, 170] : [255, 168 + (j % 2) * 5, 58];
      items.push({z: (pts[0][2] + pts[2][2]) / 2 - 0.25, f: () => { g.fillStyle = g.strokeStyle = `rgb(${c.map((v) => Math.min(255, v * li) | 0).join(',')})`; g.lineWidth = 1.1; g.beginPath(); pts.forEach((p, x) => (x ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.stroke(); }});
    }
    // kulit: jalur berpilin dari kutub atas ke bawah
    const rib = (u: number, v: number, th: number): V => { // u 0..1 panjang, v -.5...5 lebar, th tebal
      const ph = Math.max(0.0, Math.min(1, (u * (TURN - 1) + 0.5 + v * 0.98) / TURN)) * Math.PI, ang = rot + u * TURN * TAU * (1 - op * 0.16), pc = Math.max(0, Math.min(1, (u * (TURN - 1) + 0.5) / TURN)) * Math.PI, r = (1.02 + th) * Math.sin(ph) + op * (0.1 + 0.42 * Math.sin(pc) + 0.12 * u), y = (1.02 + th) * Math.cos(ph) + op * Math.cos(pc) * 0.92;
      return [Math.cos(ang) * r, y, Math.sin(ang) * r];
    };
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
      const u0 = i / NU, u1 = (i + 1) / NU, v0 = j / NV - 0.5, v1 = (j + 1) / NV - 0.5, a = rib(u0, v0, 0), b = rib(u1, v0, 0), c = rib(u1, v1, 0), d = rib(u0, v1, 0), e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1, mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], sg = n[0] * mid[0] + n[2] * mid[2] + n[1] * mid[1] * 0.4 < 0 ? -1 : 1; n = n.map((q) => (q / l) * sg);
      const p = [a, b, c, d].map(P), view = [-mid[0] * 0.17, -mid[1] * 0.17 + st, ct], front = n[0] * view[0] + n[1] * view[1] + n[2] * view[2] > 0, k = front ? 1 : -1, li = (front ? 0.55 : 0.72) + (front ? 0.55 : 0.3) * Math.max(0, (n[0] * -0.45 + n[1] * 0.6 + n[2] * 0.62) * k), edge = j === 0 || j === NV - 1, q = PORE[i * NV + j];
      items.push({z: (p[0][2] + p[2][2]) / 2, f: () => {
        const cc = front ? [250, 136, 22] : edge ? [255, 214, 150] : [255, 236, 196], sp = front ? Math.max(0, n[0] * -0.24 + n[1] * 0.45 + n[2] * 0.86) ** 22 * 60 : 0; g.fillStyle = g.strokeStyle = `rgb(${cc.map((v) => Math.min(255, v * li + sp) | 0).join(',')})`; g.lineWidth = 1.2; g.beginPath(); p.forEach((w, x) => (x ? g.lineTo(w[0], w[1]) : g.moveTo(w[0], w[1]))); g.closePath(); g.fill(); g.stroke();
        if (front) for (let m = 0; m < 2; m++) { const w = PORE[(i * NV + j + m * NU * NV) % PORE.length], x = p[0][0] + (p[1][0] - p[0][0]) * w[0] + (p[3][0] - p[0][0]) * w[1], y = p[0][1] + (p[1][1] - p[0][1]) * w[0] + (p[3][1] - p[0][1]) * w[1]; g.fillStyle = `rgba(190,80,6,${0.4})`; g.beginPath(); g.arc(x, y, 1.9, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,220,150,.5)'; g.beginPath(); g.arc(x - 1.2, y - 1.3, 1.1, 0, TAU); g.fill(); }
        else if (q[2] > 0.6) { g.strokeStyle = 'rgba(226,170,110,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(p[0][0], p[0][1]); g.lineTo(p[2][0], p[2][1]); g.stroke(); }
        if (edge) { const [x, y] = j === 0 ? [p[0], p[1]] : [p[3], p[2]]; g.strokeStyle = 'rgba(255,240,206,.95)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x[0], x[1]); g.lineTo(y[0], y[1]); g.stroke(); }
      }});
    }
    items.sort((a, b) => a.z - b.z).forEach((i) => i.f());
    // semburan minyak limonen
    const r = mulberry32(4); for (let i = 0; i < 60; i++) { const k = 1 + Math.floor(r() * 2), u = (r() + t * k) % 1, a = r() * TAU, d = 280 + r() * 60 + u * 260, x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d * 0.9 - u * 30, s = Math.sin(Math.PI * u); g.fillStyle = `rgba(255,${150 + r() * 60},40,${0.55 * s})`; g.beginPath(); g.arc(x, y, (1.6 + r() * 4) * s, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#fde6c4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
