import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas stipple: daun dibentuk titik; kulapuk = gugusan titik putih yang jejarinya bernafas ikut fasa. */
const r = mulberry32(88); const LR = (a: number) => 500 * (1 - 0.2 * Math.abs(Math.cos(a * 2.5 + 0.0)) ** 3 + 0.05 * Math.sin(a * 23)) * (0.86 + 0.2 * (0.5 + 0.5 * Math.cos(a - Math.PI))) * (1 - 0.72 * Math.exp(-(((a + 0.0) / 0.17) ** 2))) , VA = [Math.PI, 2.2, -2.2, 1.25, -1.25], CX = 900, CY = 560;
const vd = (x: number, y: number) => { let m = 1e9; for (const a of VA) { const ux = Math.cos(a), uy = Math.sin(a), q = x * ux + y * uy, d = Math.abs(-x * uy + y * ux); if (q > 0) { m = Math.min(m, d); const br = ((q - d * 0.8) % 84 + 84) % 84; if (d < 190 && q > d) m = Math.min(m, 3 + Math.min(br, 84 - br) * 0.9); } } return m; };
const DT: number[][] = []; for (let k = 0; k < 60000 && DT.length < 15500; k++) { const a = r() * TAU - Math.PI, q = Math.sqrt(r()) * 580; if (q < LR(a)) { const x = Math.cos(a) * q * 1.32, y = Math.sin(a) * q; DT.push([x, y, vd(x / 1.32, y), r(), q / LR(a)]); } }
const MI = R(17, () => { const a = r() * TAU - Math.PI, q = Math.sqrt(r()) * 0.78 * LR(a); return [Math.cos(a) * q * 1.32, Math.sin(a) * q, 60 + r() * 84, r()]; });
export const G0788PowderyMildew: React.FC = () => {
  const t = useT();
  const gr = MI.map((m) => m[2] * (0.34 + 0.8 * (0.5 - 0.5 * Math.cos(TAU * (t + m[3] * 0.4)))));
  return <Cv d={(c) => {
    const g = c.createRadialGradient(CX, CY, 100, CX, CY, 1150); g.addColorStop(0, '#f7f2dc'); g.addColorStop(0.6, '#efe6c6'); g.addColorStop(1, '#d9cb9c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.translate(CX, CY); c.rotate(0.03 * Math.sin(TAU * t)); c.strokeStyle = '#6f8f34'; c.lineCap = 'round'; c.lineWidth = 30; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(420, 30, 760, 300); c.stroke(); c.strokeStyle = '#a9c45a'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(420, 22, 764, 290); c.stroke();
    c.fillStyle = 'rgba(90,80,30,.22)'; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU - Math.PI, q = LR(a); c.lineTo(Math.cos(a) * q * 1.32 + 24, Math.sin(a) * q + 30); } c.fill(); c.fillStyle = '#2f5f2c'; c.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * TAU - Math.PI, q = LR(a) + 4; c.lineTo(Math.cos(a) * q * 1.32, Math.sin(a) * q); } c.fill();
    for (const d of DT) { let m = 0; for (let k = 0; k < MI.length; k++) { const e = Math.hypot(d[0] - MI[k][0], d[1] - MI[k][1]) / gr[k]; if (e < 1.25) m = Math.max(m, 1.25 - e); } const v = d[2] < 6; if (m > 0.06 + d[3] * 0.5) { c.fillStyle = d[3] > 0.7 ? '#d9e0cf' : d[3] > 0.3 ? '#ffffff' : '#eef2e6'; const q = 3.6 + 3.4 * Math.min(1, m); c.beginPath(); c.arc(d[0], d[1], q, 0, TAU); c.fill(); } else { const l = v ? 66 : 30 + 17 * d[3] + 9 * Math.sin(d[0] / 70 + d[1] / 90) + Math.min(9, d[2] * 0.2); c.fillStyle = `hsl(${(v ? 82 : 104) + d[3] * 15 - d[4] ** 6 * 30},${44 + 10 * d[3]}%,${l}%)`; c.beginPath(); c.arc(d[0], d[1], v ? 4 : 3 + 2.6 * d[3], 0, TAU); c.fill(); } }
    c.restore(); for (let i = 0; i < 90; i++) { const u = fr(t + i * 0.381), m = MI[i % 17], x = CX + m[0] + 90 * Math.sin(i * 2.1) * (0.3 + u), y = CY + m[1] - 230 * u; c.fillStyle = `rgba(255,255,255,${0.85 * hp(u)})`; c.beginPath(); c.arc(x, y, 3 + (i % 3) * 1.6, 0, TAU); c.fill(); }
  }} />;
};
