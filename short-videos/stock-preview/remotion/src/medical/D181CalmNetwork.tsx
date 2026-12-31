import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Graf rangkaian saraf: nod koral berkedip kucar-kacir perlahan menjadi segerak teal dengan gelombang tenang, kemudian berulang. */
const R = mulberry32(181);
type N = {x: number; y: number; r: number; f: number; p: number; jx: number; jy: number}; const ND: N[] = []; { let g = 0; while (ND.length < 120 && g++ < 9000) { const a = R() * TAU, m = Math.sqrt(R()), x = 1230 + Math.cos(a) * m * 610, y = 545 + Math.sin(a) * m * 440; if (y < 60 || y > 1030 || x > 1860) continue; if (ND.every((n) => Math.hypot(n.x - x, n.y - y) > 66)) ND.push({x, y, r: 9 + R() ** 2 * 17, f: 7 + Math.floor(R() * 12), p: R(), jx: R() * 2 - 1, jy: R() * 2 - 1}); } }
const ED: number[][] = []; ND.forEach((n, i) => ND.map((m, j) => [Math.hypot(m.x - n.x, m.y - n.y), j]).filter(([d, j]) => j !== i && d < 170).sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([, j]) => { if (!ED.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) ED.push([i, j, R(), 1 + Math.floor(R() * 3)]); }));
export const D181CalmNetwork: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const e = 0.5 - 0.5 * Math.cos(TAU * t), calm = e * e * (3 - 2 * e), st = 1 - calm, mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const c0 = mix([64, 40, 52], [24, 62, 72], calm), c1 = mix([30, 20, 30], [10, 28, 38], calm); let q: CanvasGradient = g.createRadialGradient(1230, 520, 60, 1100, 540, 1200); q.addColorStop(0, `rgb(${c0.join()})`); q.addColorStop(1, `rgb(${c1.join()})`); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) { const r = ((i / 4 + t * 3) % 1) * 900; g.strokeStyle = `rgba(120,230,214,${0.17 * calm * (1 - r / 900)})`; g.lineWidth = 34; g.beginPath(); g.arc(1230, 545, r, 0, TAU); g.stroke(); }
    const pos = ND.map((n) => ({x: n.x + st * (13 * Math.sin(TAU * (n.f * t + n.p)) * n.jx) + 6 * Math.sin(TAU * (t + n.p)), y: n.y + st * (13 * Math.cos(TAU * ((n.f + 1) * t + n.p)) * n.jy) + 6 * Math.cos(TAU * (t + n.p))}));
    const act = ND.map((n) => { const ch = Math.max(0, Math.sin(TAU * (n.f * t + n.p))) ** 5, d = Math.hypot(n.x - 1230, n.y - 545) / 620, w = Math.max(0, Math.sin(TAU * (4 * t - d * 0.9))) ** 2; return ch * st + w * calm; });
    const HOT = [255, 112, 92], COOL = [104, 226, 206], GRY = [150, 140, 156], base = mix(HOT, COOL, calm);
    for (const [a, b, p, k] of ED) { const A = pos[a], B = pos[b], s = (act[a] + act[b]) / 2, col = mix(GRY, base, 0.25 + 0.75 * s), jg = st * 16 * s, mx = (A.x + B.x) / 2 + jg * Math.sin(TAU * (11 * t + p)), my = (A.y + B.y) / 2 + jg * Math.cos(TAU * (13 * t + p)); g.strokeStyle = `rgba(${col.join()},${0.24 + 0.6 * s})`; g.lineWidth = 1.8 + 3 * s; g.beginPath(); g.moveTo(A.x, A.y); g.quadraticCurveTo(mx, my, B.x, B.y); g.stroke();
      const u = (p + t * (k * 2 + 2)) % 1, x = A.x + (B.x - A.x) * u, y = A.y + (B.y - A.y) * u; g.fillStyle = `rgba(${mix(base, [255, 255, 255], 0.55).join()},${0.75 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x, y, 3.4, 0, TAU); g.fill(); }
    ND.forEach((n, i) => { const {x, y} = pos[i], s = act[i], r = n.r * (1 + 0.3 * s); q = g.createRadialGradient(x, y, 0, x, y, r * 4.4); q.addColorStop(0, `rgba(${base.join()},${0.55 * s})`); q.addColorStop(1, `rgba(${base.join()},0)`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * 4.4, 0, TAU); g.fill(); const c = mix(GRY, base, 0.3 + 0.7 * s); q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); q.addColorStop(0, `rgb(${mix(c, [255, 255, 255], 0.6).join()})`); q.addColorStop(1, `rgb(${mix(c, [30, 24, 40], 0.25).join()})`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
    // jejak isyarat di kiri: kucar-kacir jadi sinus lembut
    for (let l = 0; l < 4; l++) { g.beginPath(); for (let x = 0; x <= 430; x += 3) { const v = x / 430, w = Math.sin(Math.PI * v), ch = Math.sin(TAU * (v * 13 - 9 * t + l * 0.3)) * Math.sin(TAU * (v * 29 + 11 * t + l)) + 0.7 * Math.sin(TAU * (v * 47 - 17 * t + l * 0.7)), sm = Math.sin(TAU * (v * 2 - 4 * t + l * 0.06)); g.lineTo(110 + x, 340 + l * 118 + w * (ch * 40 * st + sm * 30 * calm)); } g.strokeStyle = `rgba(${mix(base, [255, 255, 255], 0.25).join()},${0.9 - l * 0.13})`; g.lineWidth = 5; g.stroke(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#1e141e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
