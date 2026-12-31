import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Amaranth bijirin gaya manik: jambak merah delima panjang tergantung, berayun berantai; setiap butir ialah manik kaca. */
const TS = [{x: 250, l: 640, w: 50, p: 0.62, z: 0}, {x: 590, l: 760, w: 56, p: 0.2, z: 0}, {x: 880, l: 560, w: 46, p: 0.85, z: 0}, {x: 120, l: 820, w: 66, p: 0.1, z: 1}, {x: 410, l: 900, w: 74, p: 0.38, z: 1}, {x: 740, l: 800, w: 68, p: 0.72, z: 1}, {x: 1020, l: 480, w: 52, p: 0.5, z: 1}];
const COL = [[196, 18, 62], [232, 44, 92], [150, 8, 52], [250, 92, 128], [214, 30, 70]];
const BD = TS.map((q, k) => { const r = mulberry32(k + 40), n = Math.round(q.l * q.w / 34); return Array.from({length: n}, (_, i) => { const s = (i + r()) / n, a = r() * TAU, rr = 0.55 + 0.45 * Math.sqrt(r()); return {s, a, rr, c: r() > 0.965 ? -1 : Math.floor(r() * 5), z: Math.sin(a) * rr, r: 5.6 + r() * 4.2, p: r()}; }).sort((a, b) => a.z - b.z); });

export const F249AmaranthTassel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const bg = g.createRadialGradient(1250, 420, 60, 1050, 540, 1250); bg.addColorStop(0, '#f1fbf0'); bg.addColorStop(0.55, '#c9e8d4'); bg.addColorStop(1, '#8fc4ae'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // kain linen halus
    g.lineWidth = 1; for (let y = 0; y < H; y += 6) { g.strokeStyle = y % 12 ? 'rgba(255,255,255,0.2)' : 'rgba(40,110,86,0.07)'; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } for (let x = 0; x < W; x += 6) { g.strokeStyle = x % 12 ? 'rgba(255,255,255,0.14)' : 'rgba(40,110,86,0.06)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    const bead = (x: number, y: number, r: number, c: number[], lit: number, a = 1) => { g.fillStyle = `rgba(${c.map((v) => v * 0.45 * lit | 0).join(',')},${a})`; g.beginPath(); g.arc(x + 0.8, y + 1.2, r, 0, TAU); g.fill(); g.fillStyle = `rgba(${c.map((v) => Math.min(255, v * lit) | 0).join(',')},${a})`; g.beginPath(); g.arc(x, y, r * 0.86, 0, TAU); g.fill(); g.fillStyle = `rgba(${c.map((v) => Math.min(255, v * lit * 1.1 + 46) | 0).join(',')},${a * 0.8})`; g.beginPath(); g.arc(x + r * 0.18, y + r * 0.26, r * 0.45, 0, TAU); g.fill(); g.fillStyle = `rgba(255,255,255,${0.85 * a * Math.min(1, lit)})`; g.beginPath(); g.arc(x - r * 0.32, y - r * 0.36, r * 0.24, 0, TAU); g.fill(); };
    // tulang jambak: rantai bersambung dari dahan
    const curve = (k: number) => { const q = TS[k], o: number[][] = [], n = 48; let x = q.x, y = 118 + Math.sin(q.x / 260) * 20, a: number; for (let i = 0; i <= n; i++) { const s = i / n; a = Math.PI / 2 + 0.24 * Math.sin(TAU * (t + q.p - s * 0.32)) * (0.25 + s) + 0.09 * Math.sin(TAU * (2 * t + q.p * 2 - s * 0.6)) * s + Math.sin(s * 5 + k) * 0.07; o.push([x, y, a]); x += Math.cos(a) * q.l / n; y += Math.sin(a) * q.l / n; } return o; };
    const CV = TS.map((_, k) => curve(k));
    const tassel = (k: number) => {
      const q = TS[k], cv = CV[k], back = q.z === 0;
      // bayang pada kain
      g.strokeStyle = 'rgba(24,84,66,0.055)'; for (let w = 3; w > 0; w--) { g.lineWidth = q.w * (1 + w * 0.28); g.beginPath(); cv.forEach((p, i) => i ? g.lineTo(p[0] + 34, p[1] + 26) : g.moveTo(p[0] + 34, p[1] + 26)); g.stroke(); }
      for (const b of BD[k]) {
        const f = b.s * 47.99, i = Math.floor(f), m = f - i, p = cv[i], n = cv[i + 1], x = p[0] + (n[0] - p[0]) * m, y = p[1] + (n[1] - p[1]) * m, a = p[2], lobe = 1 + 0.2 * Math.sin(b.s * q.l / 17 + b.a), w = q.w * Math.sin(Math.PI * (0.1 + b.s * 0.86)) ** 0.55 * (1 - b.s * 0.34) * lobe, off = Math.cos(b.a) * b.rr * w;
        const X = x - Math.sin(a) * off, Y = y + Math.cos(a) * off, sh = Math.max(0, Math.sin(TAU * (t * 2 - b.s * 1.2 + q.p))) ** 8 * 0.4, lit = (0.52 + 0.42 * (b.z + 1) / 2 - Math.cos(b.a) * b.rr * 0.16 * -1 * (off < 0 ? 1 : 1) + sh) * (back ? 0.72 : 1);
        bead(X, Y, b.r * (back ? 0.85 : 1), b.c < 0 ? [250, 196, 84] : COL[b.c], lit);
      }
    };
    TS.forEach((q, k) => q.z === 0 && tassel(k));
    // dahan manik hijau
    const br = (x: number) => 108 + Math.sin(x / 260) * 22 + Math.sin(TAU * t + x / 500) * 3;
    g.strokeStyle = 'rgba(24,84,66,0.16)'; g.lineWidth = 34; g.beginPath(); for (let x = -20; x <= 1190; x += 20) x < 0 ? g.moveTo(x + 24, br(x) + 26) : g.lineTo(x + 24, br(x) + 26); g.stroke();
    { const r = mulberry32(8); for (let i = 0; i < 760; i++) { const x = -20 + i * 1.6, o = (r() * 2 - 1), w = 17 * (1 - Math.max(0, x - 700) / 640); bead(x, br(x) + o * w, 5 + r() * 2.5, [[52, 140, 84], [94, 178, 92], [34, 108, 78], [150, 206, 110]][i % 4], 0.95 - o * 0.22); } }
    // daun manik: urat emas, isi baris manik
    const leaf = (x: number, y: number, a: number, L: number, p: number) => { a += Math.sin(TAU * (t + p)) * 0.07; const ca = Math.cos(a), sa = Math.sin(a), r = mulberry32(Math.round(p * 100)); g.fillStyle = 'rgba(24,84,66,0.13)'; g.save(); g.translate(x + 22, y + 24); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.4, -L * 0.46, L, 0); g.quadraticCurveTo(L * 0.4, L * 0.46, 0, 0); g.fill(); g.restore(); for (let i = 0; i < L / 9; i++) { const u = (i + 0.5) / (L / 9), w = L * 0.235 * Math.sin(Math.PI * u ** 0.8) * 1.0; for (let v = -w; v <= w; v += 9.4) { const lx = u * L + Math.abs(v) * -0.32 + 8, m = Math.abs(v) < 5; bead(x + lx * ca - v * sa, y + lx * sa + v * ca, 5.6, m ? [244, 196, 92] : [[46, 132, 82], [86, 172, 92], [122, 194, 104]][Math.floor(r() * 3)], v < 0 ? 1.08 : 0.8); } } };
    leaf(300, br(300), -0.5, 210, 0.2); leaf(500, br(500), 0.5, 190, 0.5); leaf(660, br(660), -0.75, 180, 0.8); leaf(840, br(840), 0.36, 200, 0.35); leaf(1010, br(1010), -0.42, 190, 0.65); leaf(1150, br(1150), 0.14, 230, 0.1); leaf(130, br(130), 0.7, 180, 0.95);
    TS.forEach((q, k) => q.z === 1 && tassel(k));
    // butir emas gugur
    for (let i = 0; i < 46; i++) { const r = mulberry32(i + 600), n = 1 + (i % 2), u = (t * n + r()) % 1, q = TS[i % 7], x = q.x + (r() - 0.5) * 130 + Math.sin(TAU * (u + r())) * 26, y = 320 + r() * 300 + u * u * 760, s = 4 + r() * 3; if (y < H + 10) bead(x, y, s * Math.min(1, u * 8), i % 3 ? [250, 206, 104] : [255, 236, 186], 1, Math.min(1, u * 8)); }
    for (let i = 0; i < 26; i++) { const r = mulberry32(i + 900), p = Math.max(0, Math.sin(TAU * (t * (1 + (i % 3)) + r()))) ** 14, x = 80 + r() * 1000, y = 180 + r() * 640, s = 22 * p; if (s < 1) continue; g.fillStyle = `rgba(255,255,255,${p})`; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#c9e8d4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
