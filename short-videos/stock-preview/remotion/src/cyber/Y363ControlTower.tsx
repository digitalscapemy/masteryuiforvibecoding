import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Menara kawalan lapangan terbang dalam garis fosfor hijau: antena berputar, laluan pesawat melengkung, pesawat hantu berkelip. */
const ST = (() => { const r = mulberry32(2); return Array.from({length: 130}, () => [r() * W, r() * 780, r()]); })();
const CX = 600;
export const Y363ControlTower: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round'; c.lineCap = 'round';
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#010a06'); g.addColorStop(0.7, '#04200f'); g.addColorStop(1, '#010b06'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    g = c.createRadialGradient(CX, 330, 20, CX, 330, 900); g.addColorStop(0, 'rgba(70,255,150,0.16)'); g.addColorStop(1, 'rgba(70,255,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    ST.forEach(([x, y, p]) => { c.fillStyle = `rgba(150,255,190,${0.2 + 0.25 * Math.sin(TAU * (2 * t + p))})`; c.fillRect(x, y, 2.4, 2.4); });
    const ln = (pts: [number, number][], w = 3, a = 1, col = '110,255,165', close = false) => { const go = () => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); c.stroke(); }; c.strokeStyle = `rgba(${col},${0.14 * a})`; c.lineWidth = w * 4.5; go(); c.strokeStyle = `rgba(${col},${a})`; c.lineWidth = w; go(); };
    const ell = (y: number, rx: number, ry: number, a0 = 0, a1 = TAU, n = 48): [number, number][] => Array.from({length: n + 1}, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [CX + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
    // tanah: landasan perspektif + terminal
    ln([[0, 900], [W, 900]], 3, 0.8); for (let i = 0; i < 9; i++) ln([[0, 912 + i * i * 2.4], [W, 912 + i * i * 2.4]], 1.5, 0.22); for (let i = -14; i < 15; i++) ln([[1250 + i * 40, 900], [1250 + i * 220, H]], 1.5, 0.16);
    ln([[1180, 900], [980, H]], 4, 0.9); ln([[1320, 900], [1660, H]], 4, 0.9); for (let i = 0; i < 9; i++) { const k = ((i + t * 9) % 9) / 9, y = 900 + k * k * 190, y2 = 900 + (k + 0.05) ** 2 * 190; ln([[1250 + k * k * 64, y], [1250 + (k + 0.05) ** 2 * 64, y2]], 2 + k * 6, 0.8); }
    ln([[900, 900], [900, 800], [960, 770], [1110, 770], [1150, 800], [1150, 900]], 2.5, 0.7); for (let i = 0; i < 7; i++) ln([[918 + i * 34, 880], [918 + i * 34, 822], [940 + i * 34, 822], [940 + i * 34, 880]], 1.6, 0.35 + 0.35 * Math.max(0, Math.sin(TAU * (2 * t + i / 7))));
    // batang menara: hiperboloid garis
    const R = (v: number) => 74 + 36 * (v - 0.62) ** 2 * 6; for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU, f = Math.sin(a) > -0.05; for (const s of [1, -1]) { const q: [number, number][] = Array.from({length: 15}, (_, k) => { const v = k / 14, b = a + s * v * 1.3; return [CX + Math.cos(b) * R(v), 900 - v * 470 + Math.sin(b) * 13]; }); ln(q, 1.7, f ? 0.6 : 0.2); } } for (let k = 0; k < 6; k++) ln(ell(900 - k * 94, R(k / 5), 13), 2, 0.55);
    // kabin
    ln(ell(430, 128, 22), 3); ln(ell(392, 186, 30), 3.5); ln(ell(300, 214, 34), 3.5); ln(ell(276, 224, 36), 3); ln(ell(258, 130, 20), 2.5, 0.8);
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, f = Math.sin(a) > -0.05; ln([[CX + Math.cos(a) * 128, 430 + Math.sin(a) * 22], [CX + Math.cos(a) * 186, 392 + Math.sin(a) * 30]], 1.6, f ? 0.6 : 0.2); ln([[CX + Math.cos(a) * 186, 392 + Math.sin(a) * 30], [CX + Math.cos(a) * 214, 300 + Math.sin(a) * 34]], 2.2, f ? 0.9 : 0.25); if (f) { const o = 0.05 + 0.16 * Math.max(0, Math.sin(TAU * (2 * t - i / 13))), b = ((i + 1) / 26) * TAU; c.fillStyle = `rgba(110,255,165,${o})`; c.beginPath(); c.moveTo(CX + Math.cos(a) * 186, 392 + Math.sin(a) * 30); c.lineTo(CX + Math.cos(b) * 186, 392 + Math.sin(b) * 30); c.lineTo(CX + Math.cos(b) * 214, 300 + Math.sin(b) * 34); c.lineTo(CX + Math.cos(a) * 214, 300 + Math.sin(a) * 34); c.fill(); } }
    // antena berputar
    ln([[CX, 258], [CX, 190]], 5); const A = TAU * 3 * t, cs = Math.cos(A), dep = Math.sin(A); for (let j = 0; j < 4; j++) { ln(Array.from({length: 13}, (_, i) => { const u = i / 6 - 1; return [CX + u * 112 * cs + (1 - u * u) * 26 * dep, 190 - j * 20 + (1 - u * u) * 4] as [number, number]; }), 2.4, 0.9); } for (let i = 0; i <= 6; i++) { const u = i / 3 - 1, x = CX + u * 112 * cs + (1 - u * u) * 26 * dep; ln([[x, 190], [x, 130]], 1.8, 0.7); }
    // pancaran sapuan
    if (cs > -2) { const bx = -dep, w = Math.abs(bx); g = c.createLinearGradient(CX, 160, CX + bx * 1300, 160); g.addColorStop(0, `rgba(110,255,165,${0.4 * w})`); g.addColorStop(1, 'rgba(110,255,165,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(CX, 160); c.lineTo(CX + bx * 1300, 160 - 170 * w - 30); c.lineTo(CX + bx * 1300, 160 + 170 * w + 30); c.fill(); }
    for (let i = 0; i < 4; i++) { const k = (t * 3 + i / 4) % 1; ln(ell(160, 60 + k * 640, (60 + k * 640) * 0.32, 0, TAU, 60), 2, Math.sin(Math.PI * k) * 0.4); }
    // laluan pesawat
    const F = [{a: [1950, 60], b: [1500, 520], d: [1250, 900], s: 0, gh: false}, {a: [1250, 900], b: [1010, 560], d: [1300, -80], s: 0.4, gh: false}, {a: [1960, 420], b: [1420, 60], d: [860, -60], s: 0.7, gh: true}, {a: [1960, 700], b: [1560, 300], d: [1120, -80], s: 0.15, gh: true}];
    F.forEach((f, n) => { const q = (k: number): [number, number] => [(1 - k) ** 2 * f.a[0] + 2 * k * (1 - k) * f.b[0] + k * k * f.d[0], (1 - k) ** 2 * f.a[1] + 2 * k * (1 - k) * f.b[1] + k * k * f.d[1]], col = f.gh ? '255,90,90' : '110,255,165'; for (let i = 0; i < 34; i += 2) ln([q(i / 34), q((i + 1) / 34)], 1.8, 0.4, col); [0, 0.5].forEach((o) => { const k = (t * 1 + f.s + o) % 1, p = q(k), p2 = q(Math.min(1, k + 0.01)), an = Math.atan2(p2[1] - p[1], p2[0] - p[0]), on = Math.min(1, k * 10) * Math.min(1, (1 - k) * 10) * (f.gh ? (Math.sin(TAU * (t * 14 + n * 0.3 + o)) > -0.2 ? 1 : 0.12) : 1), s = 0.75; const PL = [[34, 0], [20, -5], [6, -5], [-12, -36], [-20, -36], [-12, -5], [-26, -4], [-36, -15], [-42, -15], [-36, 0], [-42, 15], [-36, 15], [-26, 4], [-12, 5], [-20, 36], [-12, 36], [6, 5], [20, 5]]; ln(PL.map(([x, y]) => [p[0] + (x * Math.cos(an) - y * Math.sin(an)) * s, p[1] + (x * Math.sin(an) + y * Math.cos(an)) * s] as [number, number]), 2.4, on, col, true); ln([[p[0] - 40, p[1] - 40], [p[0] - 40, p[1] - 26]], 2, on * 0.8, col); ln([[p[0] - 40, p[1] - 40], [p[0] - 26, p[1] - 40]], 2, on * 0.8, col); ln([[p[0] + 40, p[1] + 40], [p[0] + 40, p[1] + 26]], 2, on * 0.8, col); ln([[p[0] + 40, p[1] + 40], [p[0] + 26, p[1] + 40]], 2, on * 0.8, col); }); });
    // garis imbasan CRT
    c.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 0; y < H; y += 5) c.fillRect(0, y, W, 2); g = c.createLinearGradient(0, 0, 0, 200); const sy = ((t * 2) % 1) * (H + 200) - 200; g = c.createLinearGradient(0, sy, 0, sy + 200); g.addColorStop(0, 'rgba(140,255,190,0)'); g.addColorStop(1, 'rgba(140,255,190,0.08)'); c.fillStyle = g; c.fillRect(0, sy, W, 200);
  }, [t]);
  return <AbsoluteFill style={{background: '#010a06'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
