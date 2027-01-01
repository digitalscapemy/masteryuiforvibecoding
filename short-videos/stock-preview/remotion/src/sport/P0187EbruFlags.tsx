import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lingkaran dakwat bertindih diubah bentuk oleh medan pusar berkala; bendera dan bola turut meleding di atas air. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const DR = (() => { const r = mulberry32(23), o: {x: number; y: number; r: number; c: string}[] = []; const C = ['#0f4a3a', '#1f7a58', '#e9dcb4', '#c99a3a', '#5fae84', '#0a2f28', '#f4ecd0', '#2f9470']; for (let k = 0; k < 42; k++) { const x = r() * 2200 - 140, y = r() * 1300 - 110, R = 120 + r() * 230, n = 4 + Math.floor(r() * 4), b = Math.floor(r() * 8); for (let i = 0; i < n; i++) o.push({x, y, r: R * (1 - i / n) ** 0.85, c: C[(b + i * 3) % 8]}); } return o; })();

export const P0187EbruFlags: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0f4a3a'}}>
      <Cv d={(c) => {
        c.fillStyle = '#1f7a58'; c.fillRect(0, 0, W, H); const s1 = Math.sin(TAU * t), c1 = Math.cos(TAU * t); const wp = (x: number, y: number, k = 1): [number, number] => { let X = x + k * (70 * Math.sin(y * 0.0065 + 1.1 * s1) + 34 * Math.sin(y * 0.017 + x * 0.004 + 1.4 * c1)), Y = y + k * (58 * Math.sin(X * 0.0058 + 1.2 * c1) + 26 * Math.sin(X * 0.019 - 1.3 * s1)); for (const [a, b, R, m] of [[420, 330, 330, 1.5], [1500, 760, 380, -1.7], [1040, 200, 250, 1.2]]) { const dx = X - a, dy = Y - b, d = Math.hypot(dx, dy); if (d < R) { const q = k * m * (1 - d / R) ** 2 * (1 + 0.45 * s1), e = Math.cos(q), f = Math.sin(q); X = a + dx * e - dy * f; Y = b + dx * f + dy * e; } } return [X, Y]; };
        const sh = (pts: number[][], k: number, f: string, st?: string, lw = 3) => { c.beginPath(); pts.forEach((p, i) => { const q = wp(p[0], p[1], k); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } }; for (const d of DR) { const n = Math.max(24, Math.round(d.r * 0.6)); sh(A(n, (i) => [d.x + Math.cos((i / n) * TAU) * d.r, d.y + Math.sin((i / n) * TAU) * d.r]), 1, d.c, 'rgba(8,36,28,0.35)', 2); }
        const ring = (x: number, y: number, r: number, k: number, f: string) => { const n = 60; sh(A(n, (i) => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]), k, f); }; for (const [x, y, r] of [[560, 760, 150], [1320, 300, 120]]) { ring(x, y, r + 30, 0.55, '#0a2f28'); ring(x, y, r + 18, 0.55, '#d9a93f'); ring(x, y, r, 0.55, '#fbf6e6'); for (let i = 0; i < 44; i++) { const q = Math.sqrt((i + 0.5) / 44) * 0.9, a = i * 2.4; ring(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q, r * 0.085 * (1 - q * 0.35), 0.55, '#a9c7b0'); } }
        for (const [x, y, s] of [[1000, 470, 1.15], [1680, 640, 0.9], [200, 180, 0.85]]) { const L = (a: number[], b: number[]) => A(16, (i) => [lp(a[0], b[0], i / 16), lp(a[1], b[1], i / 16)]), q = (u: number, v: number) => [x + u * s, y + v * s]; for (const [e, f] of [[20, '#0a2f28'], [11, '#e9c45f'], [0, '']] as [number, string][]) { const pole = [...L(q(-9 - e, -14 - e), q(9 + e, -14 - e)), ...L(q(9 + e, -14 - e), q(9 + e, 430 + e)), ...L(q(9 + e, 430 + e), q(-9 - e, 430 + e)), ...L(q(-9 - e, 430 + e), q(-9 - e, -14 - e))], fl = [...L(q(9 - e, -8 - e * 1.3), q(250 + e * 2.4, 92)), ...L(q(250 + e * 2.4, 92), q(9 - e, 192 + e * 1.3)), ...L(q(9 - e, 192 + e * 1.3), q(9 - e, -8 - e * 1.3))]; sh(pole, 0.55, f || '#fbf6e6'); sh(fl, 0.55, f || '#c9402f'); } }
        for (let i = 0; i < 120; i++) { const r = mulberry32(i + 90), q = wp(r() * 2000 - 40, r() * 1140 - 30, 1); c.fillStyle = i % 2 ? '#f4dc8a' : '#fbf6e6'; c.beginPath(); c.arc(q[0], q[1], 2 + r() * 6, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
