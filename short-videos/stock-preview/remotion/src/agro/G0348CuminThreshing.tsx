import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0348CuminThreshing: React.FC = () => {
  const t = useT();
  const S = useMemo(() => { const r = mulberry32(57); return {bg: R(9000).map(() => [r() * W, r() * H, r()]), sd: R(300).map(() => [r(), r(), r(), r()]), edge: R(6000).map(() => [r(), r() + r() - 1, r()])}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(660, 440, 60, 800, 540, 1250); b.addColorStop(0, '#fff0c4'); b.addColorStop(0.5, '#f3bf6c'); b.addColorStop(1, '#a3632a'); g.fillStyle = b; g.fillRect(0, 0, W, H); for (const [x, y, k] of S.bg) { g.fillStyle = k > 0.5 ? 'rgba(122,66,20,.22)' : 'rgba(255,246,214,.24)'; g.fillRect(x, y, 1.5 + k * 2.6, 1.5 + k * 2.6); }
    let ei = 0; const gr = (x: number, y: number, s: number, n: number) => { for (let i = 0; i < n; i++) { const e = S.edge[ei++ % 6000]; g.fillRect(x + e[1] * s, y + (e[0] * 2 - 1) * s * 0.8, 2 + e[2] * 2, 2 + e[2] * 2); } };
    const sl = (p: number[][], w: number, a = 1) => { g.strokeStyle = `rgba(74,36,10,${0.86 * a})`; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.stroke(); g.fillStyle = `rgba(74,36,10,${0.6 * a})`; for (const q of p) gr(q[0], q[1], w * 1.3, 4); };
    for (let i = 0; i < 9; i++) { const y = 300 + i * 84; sl(R(24).map((k) => [k * 84 - 20, y + Math.sin(k * 0.6 + i) * 16 + Math.sin(TAU * t + i + k * 0.2) * 7]), 2, 0.16); }
    const um = (x: number, y: number, X: number, Y: number, s: number, ph: number) => { const sw = wave(t, 1, ph) * 24; X += sw; sl(R(13).map((i) => { const u = i / 12; return [lerp(x, X, u * u * (3 - 2 * u)), lerp(y, Y, u)]; }), 9 * s); for (let j = 0; j < 3; j++) { const u = 0.3 + j * 0.2, bx = lerp(x, X, u * u * (3 - 2 * u)), by = lerp(y, Y, u); for (let f = 0; f < 5; f++) { const m = j % 2 ? 1 : -1, a = -Math.PI / 2 + m * (0.5 + f * 0.17); sl([[bx, by], [bx + Math.cos(a) * 60 * s, by + Math.sin(a) * 60 * s], [bx + Math.cos(a + m * 0.14) * 120 * s, by + Math.sin(a + m * 0.14) * 112 * s]], 2.8 * s); } } const tp: number[][] = []; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.3, L = (130 - Math.abs(i - 4) * 5) * s, ex = X + Math.cos(a) * L, ey = Y + Math.sin(a) * L; sl([[X, Y], [lerp(X, ex, 0.5), lerp(Y, ey, 0.5) - 6], [ex, ey]], 3.6 * s); for (let k = 0; k < 6; k++) { const q = a + (k - 2.5) * 0.42, sx = ex + Math.cos(q) * 28 * s, sy = ey + Math.sin(q) * 28 * s; sl([[ex, ey], [sx, sy]], 1.8 * s); g.fillStyle = 'rgba(64,28,6,.92)'; g.save(); g.translate(sx, sy); g.rotate(q); g.beginPath(); g.ellipse(6, 0, 14 * s, 5.4 * s, 0, 0, TAU); g.fill(); g.restore(); } tp.push([ex, ey]); } return tp; };
    const T = [um(330, 1000, 300, 430, 1.05, 0.1), um(1000, 1000, 1010, 400, 1.1, 0.5), um(660, 980, 650, 290, 1.25, 0.3)].flat();
    g.fillStyle = 'rgba(74,36,10,.93)'; g.beginPath(); g.moveTo(40, H); for (let i = 0; i <= 80; i++) { const u = i / 80, x = 40 + u * 1260; g.lineTo(x, 1070 - 190 * Math.exp(-(((x - 670) / 250) ** 2)) - Math.sin(i * 1.7) * 2.5); } g.lineTo(1300, H); g.fill(); g.fillStyle = 'rgba(74,36,10,.7)'; for (let i = 0; i < 90; i++) { const x = 40 + (i / 90) * 1260; gr(x, 1066 - 190 * Math.exp(-(((x - 670) / 250) ** 2)), 15, 7); } for (let i = 0; i < 150; i++) { const e = S.sd[i], x = 670 + (e[0] + e[1] - 1) * 420, tp = 1070 - 190 * Math.exp(-(((x - 670) / 250) ** 2)), y = lerp(tp, 1080, e[2]); g.save(); g.translate(x, y); g.rotate(e[3] * 3); g.fillStyle = i % 2 ? '#d99a4c' : '#a8662a'; g.beginPath(); g.ellipse(0, 0, 17, 5.4, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(64,28,6,.8)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); g.restore(); }
    for (let i = 0; i < 230; i++) { const [a, c, d, e] = S.sd[i], u = fr(t * (1 + Math.floor(d * 2)) + a), p = T[Math.floor(c * T.length)], an = Math.atan2(p[1] - 560, p[0] - 670) + u * u * 5.2 * (d > 0.5 ? 1 : 1), q = Math.hypot(p[0] - 670, p[1] - 560) * (1 - ss(0.1, 0.95, u) * 0.86), cy0 = lerp(560, 850, ss(0.25, 1, u)), x = 670 + Math.cos(an) * q, y = cy0 + Math.sin(an) * q * (1 - u * 0.5), o = Math.min(1, u * 9, (1 - u) * 12); g.globalAlpha = o; g.save(); g.translate(x, y); g.rotate(an + 1.3 + e); g.fillStyle = e > 0.4 ? '#5a2a0a' : '#8f4f18'; g.beginPath(); g.ellipse(0, 0, 15, 5, 0, 0, TAU); g.fill(); g.restore(); g.fillStyle = 'rgba(90,42,10,.4)'; gr(x, y, 20, 2); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
