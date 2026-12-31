import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Glob titik 3D: laluan eksport hasil tani melengkung antara benua, satu putaran penuh setiap loop. */
const LAND: [number, number][][] = [ // lon,lat kasar
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-62, 60], [-55, 52], [-66, 45], [-75, 38], [-81, 31], [-80, 25], [-84, 30], [-97, 27], [-97, 20], [-88, 21], [-87, 15], [-83, 9], [-78, 8], [-85, 10], [-95, 15], [-106, 21], [-113, 30], [-124, 40], [-125, 49], [-135, 58], [-152, 59], [-164, 55], [-158, 60]],
  [[-78, 8], [-70, 12], [-60, 9], [-50, 1], [-35, -6], [-39, -17], [-48, -26], [-57, -36], [-65, -42], [-68, -54], [-74, -50], [-72, -30], [-71, -18], [-81, -5]],
  [[-17, 15], [-16, 24], [-9, 32], [-5, 36], [10, 37], [20, 32], [32, 31], [38, 20], [43, 12], [51, 12], [42, -2], [40, -15], [35, -24], [28, -33], [19, -35], [13, -20], [10, 0], [8, 5], [-8, 5]],
  [[-9, 37], [-9, 44], [-1, 46], [-4, 48], [6, 53], [10, 58], [5, 60], [14, 68], [28, 71], [42, 67], [60, 69], [75, 73], [105, 77], [140, 73], [170, 69], [180, 66], [163, 60], [157, 52], [142, 58], [135, 44], [127, 38], [121, 38], [122, 30], [110, 20], [107, 10], [104, 2], [100, 8], [97, 17], [90, 22], [80, 15], [77, 8], [72, 20], [60, 25], [55, 17], [44, 13], [36, 28], [36, 36], [27, 37], [22, 38], [18, 41], [14, 38], [12, 44], [3, 43], [0, 38]],
  [[114, -22], [122, -17], [131, -12], [137, -15], [142, -11], [147, -20], [153, -28], [148, -38], [138, -35], [130, -32], [115, -34]],
  [[-52, 60], [-42, 60], [-22, 70], [-20, 80], [-50, 82], [-68, 77], [-54, 70]], [[96, 5], [105, -5], [106, -6], [100, 1]], [[109, 1], [117, 6], [118, 1], [114, -4], [110, -2]], [[131, -1], [141, -3], [150, -10], [138, -8]], [[44, -14], [50, -16], [47, -25], [44, -22]], [[130, 32], [136, 34], [141, 38], [145, 43], [141, 45], [139, 37]], [[-5, 50], [1, 51], [-2, 56], [-5, 58]], [[120, 7], [126, 7], [122, 18], [120, 15]], [[106, -6], [115, -8], [114, -9], [106, -7.5]], [[173, -40], [178, -38], [170, -46], [167, -45]],
];
const inside = (x: number, y: number) => LAND.some((p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; });
const V3 = (lon: number, lat: number): [number, number, number] => { const a = (lon / 360) * TAU, b = (lat / 360) * TAU; return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)]; };
const DOTS = (() => { const o: {v: [number, number, number]; l: boolean; h: number}[] = []; const r = mulberry32(6); for (let la = -78; la <= 84; la += 2.25) { const n = Math.round((360 / 2.25) * Math.cos((la / 360) * TAU)); for (let i = 0; i < n; i++) { const lo = (i / n) * 360 - 180, l = inside(lo, la); if (l || (i + Math.round(la / 2.25)) % 4 === 0) o.push({v: V3(lo, la), l, h: r()}); } } return o; })();
const CITY: [number, number][] = [[102, 3], [139, 36], [-47, -20], [-95, 38], [5, 48], [36, -2], [78, 20], [150, -33], [31, 30], [-72, -36], [-122, 40], [112, 30], [18, -32]];
const ARC: [number, number][] = [[0, 1], [0, 4], [2, 4], [3, 1], [2, 3], [5, 4], [6, 8], [7, 0], [9, 10], [11, 0], [12, 4], [3, 4], [6, 0], [7, 1], [2, 12], [10, 1], [5, 6]];
const COL = ['#d8ff6a', '#ffd257', '#ff9b54', '#7dffb0'];
const TILT = 0.34;

export const F458TradeGlobe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!, R = 440, CX = 1300, CY = 545;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const bg = c.createRadialGradient(CX, CY, 100, CX, CY, 1500); bg.addColorStop(0, '#0f4a3a'); bg.addColorStop(0.45, '#072a25'); bg.addColorStop(1, '#03120f'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const r = mulberry32(12); for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H, k = 1 + Math.floor(r() * 3), p = r(); c.fillStyle = `rgba(170,255,210,${0.1 + 0.22 * (0.5 + 0.5 * Math.sin(TAU * (k * t + p)))})`; c.beginPath(); c.arc(x, y, 0.8 + r() * 1.4, 0, TAU); c.fill(); }
    const an = TAU * (t + 0.2), ca = Math.cos(an), sa = Math.sin(an), ct = Math.cos(TILT), st = Math.sin(TILT);
    const pr = ([x, y, z]: number[], s = 1) => { const a = x * ca + z * sa, b = -x * sa + z * ca, y2 = y * ct - b * st, z2 = y * st + b * ct; return [CX + a * R * s, CY - y2 * R * s, z2 * s]; };
    const halo = c.createRadialGradient(CX, CY, R * 0.94, CX, CY, R * 1.35); halo.addColorStop(0, 'rgba(120,255,170,0.42)'); halo.addColorStop(0.25, 'rgba(90,230,150,0.14)'); halo.addColorStop(1, 'rgba(60,200,120,0)'); c.fillStyle = halo; c.beginPath(); c.arc(CX, CY, R * 1.35, 0, TAU); c.fill();
    const body = c.createRadialGradient(CX - 170, CY - 190, 40, CX, CY, R); body.addColorStop(0, '#17694c'); body.addColorStop(0.6, '#0a3a30'); body.addColorStop(1, '#052019'); c.fillStyle = body; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    // lengkok belakang dahulu
    const arcs = (front: boolean) => ARC.forEach(([a, b], i) => {
      const A = V3(...CITY[a]), B = V3(...CITY[b]), dot = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]), col = COL[i % 4], S = 60, P: number[][] = [];
      for (let j = 0; j <= S; j++) { const u = j / S, k1 = Math.sin((1 - u) * dot) / Math.sin(dot), k2 = Math.sin(u * dot) / Math.sin(dot); P.push(pr([A[0] * k1 + B[0] * k2, A[1] * k1 + B[1] * k2, A[2] * k1 + B[2] * k2], 1.005 + 0.22 * dot * Math.sin(Math.PI * u) * 0.6)); }
      const hid = (p: number[]) => p[2] < 0 && Math.hypot(p[0] - CX, p[1] - CY) < R;
      const head = (t * (2 + (i % 2)) + i * 0.37) % 1.0;
      c.lineCap = 'round';
      for (let j = 0; j < S; j++) { const p = P[j], q = P[j + 1]; if (hid(p) || p[2] >= 0 !== front) continue; const u = j / S, d = head * 1.5 - u, tr = d >= 0 && d < 0.4 ? 1 - d / 0.4 : 0; c.globalAlpha = (front ? 1 : 0.35) * (0.22 + 0.78 * tr); c.strokeStyle = col; c.lineWidth = 1.8 + 3.4 * tr; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      const hu = head * 1.5; if (hu < 1) { const p = P[Math.floor(hu * S)]; if (!hid(p) && p[2] >= 0 === front) { c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0], p[1], 5.5, 0, TAU); c.fill(); } }
      c.globalAlpha = 1;
    });
    arcs(false);
    for (const d of DOTS) { const p = pr(d.v); if (p[2] < 0.02) continue; const lit = 0.35 + 0.65 * Math.max(0, (d.v, (-(p[0] - CX) * 0.5 - (p[1] - CY) * 0.55) / R + p[2] * 0.7)); if (d.l) { const g = 0.75 + 0.25 * Math.sin(TAU * (2 * t + d.h)); c.fillStyle = `rgba(${Math.round(120 + 70 * lit)},${Math.round(190 + 65 * lit)},${Math.round(90 + 50 * lit)},${(0.45 + 0.55 * lit) * g})`; c.beginPath(); c.arc(p[0], p[1], 1.4 + 3.4 * p[2], 0, TAU); c.fill(); } else { c.fillStyle = `rgba(110,220,170,${0.24 * p[2]})`; c.beginPath(); c.arc(p[0], p[1], 1.5, 0, TAU); c.fill(); } }
    CITY.forEach((q, i) => { const p = pr(V3(...q), 1.01); if (p[2] < 0) return; const u = (t * 4 + i * 0.29) % 1; c.strokeStyle = COL[i % 4]; c.globalAlpha = (1 - u) * p[2]; c.lineWidth = 2.5; c.beginPath(); c.ellipse(p[0], p[1], 6 + 24 * u, (6 + 24 * u) * (0.4 + 0.6 * p[2]), 0, 0, TAU); c.stroke(); c.globalAlpha = 1;
      // tanda daun di setiap hab
      c.save(); c.translate(p[0], p[1]); c.scale(0.7 + 0.5 * p[2], 0.7 + 0.5 * p[2]); c.fillStyle = COL[i % 4]; c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fill(); c.strokeStyle = COL[i % 4]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -22); c.stroke();
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(s * 4, -40, s * 24, -40); c.quadraticCurveTo(s * 22, -20, 0, -20); c.fill(); } c.restore(); });
    arcs(true);
  });
  return <AbsoluteFill style={{background: '#03120f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
