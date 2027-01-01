// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;

/** silo data silinder bawah tanah | lif bergerak, tingkat menyala | silo | atas ke bawah | perspektif 3D | biru, hitam | tengah */
export const U0588DeepShaft: React.FC = () => {
  const t = (useT() + 0.2) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const X = 960, Y = 540, N = 13, mv = fr(t * 2), pj = (r, a, z) => { const k = 620 / z, tw = a; return [X + r * k * Math.cos(tw), Y + r * k * Math.sin(tw)]; }; const g = c.createRadialGradient(X, Y, 0, X, Y, 1150); [[0, '#bfeaff'], [0.05, '#4fb4f0'], [0.14, '#123d70'], [0.5, '#08182f'], [1, '#02060f']].forEach(([o, v]) => g.addColorStop(o, v)); c.fillStyle = g; c.fillRect(0, 0, W, H); const rs = TAU * t / 24 * 2;
    const poly = (p, f, al = 1) => { c.globalAlpha = al; c.fillStyle = f; c.beginPath(); p.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.fill(); c.globalAlpha = 1; };
    const mixc = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`; const S = 24;
    for (let k = N; k >= 0; k--) { const z0 = 0.5 + 0.62 * (k - mv), z1 = z0 + 0.62; if (z1 < 0.45) continue; const za = Math.max(0.42, z0), dp = Math.min(1, Math.max(0, (z0 - 0.5) / 7.5)), al = Math.min(1, (N + 0.0 - k + mv) / 1.5), gl = pulse(fr(t * 2), fr((k - mv) / 12 + 1), 0.16);
     for (let j = 0; j < S; j++) { const a0 = rs + j * TAU / S, a1 = a0 + TAU / S, lit = 0.5 + 0.5 * Math.cos(a0 - 2.2), zt = mx(za, z1, 0); poly([pj(1, a0, za), pj(1, a1 + 0.004, za), pj(1, a1 + 0.004, z1), pj(1, a0, z1)], mixc([10 + 16 * lit, 26 + 30 * lit, 50 + 40 * lit], [70, 150, 210], dp), al); const q0 = a0 + 0.035, q1 = a1 - 0.035, zA = mx(z0, z1, 0.2), zB = mx(z0, z1, 0.92); if (zA > 0.42) { poly([pj(1, q0, zA), pj(1, q1, zA), pj(1, q1, zB), pj(1, q0, zB)], mixc([5, 12, 26], [46, 116, 178], dp), al); if (k < 9) for (let n = 0; n < 5; n++) { const zc = mx(zA, zB, 0.12 + n * 0.17), zd = mx(zA, zB, 0.19 + n * 0.17), nA = (j * 7 + n * 3 + (k & 1) * 0) * 0.137; poly([pj(0.995, q0 + 0.03, zc), pj(0.995, q0 + 0.11, zc), pj(0.995, q0 + 0.11, zd), pj(0.995, q0 + 0.03, zd)], (j + n) % 5 ? '#4fc4ff' : '#ffc46a', al * (0.3 + 0.7 * Math.max(0, wave(t, 2 + (j + n) % 4, nA)))); poly([pj(0.995, q0 + 0.13, zc), pj(0.995, q1 - 0.02, zc), pj(0.995, q1 - 0.02, zd), pj(0.995, q0 + 0.13, zd)], mixc([22, 46, 80], [70, 150, 210], dp), al); } } }
     if (z0 > 0.42) { c.globalAlpha = al; const rk = 620 / z0; c.lineWidth = rk * 0.14; c.strokeStyle = mixc([26, 50, 84], [90, 170, 226], dp); c.beginPath(); c.arc(X, Y, rk * 0.93, 0, TAU); c.stroke(); c.lineWidth = rk * 0.045; c.strokeStyle = `rgba(90,200,255,${0.25 + 0.35 * gl})`; c.beginPath(); c.arc(X, Y, rk * 0.85, 0, TAU); c.stroke(); c.lineWidth = rk * 0.016; c.strokeStyle = gl > 0.5 ? '#eaf9ff' : '#9fe0ff'; c.beginPath(); c.arc(X, Y, rk * 0.855, 0, TAU); c.stroke(); c.globalAlpha = 1; } }
    const g2 = c.createRadialGradient(X, Y, 0, X, Y, 190); g2.addColorStop(0, 'rgba(235,250,255,0.95)'); g2.addColorStop(0.3, 'rgba(130,210,255,0.5)'); g2.addColorStop(1, 'rgba(60,150,220,0)'); c.fillStyle = g2; c.fillRect(760, 340, 400, 400);
    [0.55, 0.55 + Math.PI].forEach((a, s) => { [-0.13, 0.13].forEach((d) => { const p = [0.45, 9].map((z) => { const k = 620 / z; return [X + k * (0.66 * Math.cos(a) - d * Math.sin(a)), Y + k * (0.66 * Math.sin(a) + d * Math.cos(a))]; }); c.strokeStyle = '#7fb4d8'; c.lineWidth = 5; c.beginPath(); c.moveTo(...p[0]); c.lineTo(...p[1]); c.stroke(); }); const u = fr(t + s * 0.5), z = s ? 0.75 * Math.pow(8 / 0.75, 1 - u) : 0.75 * Math.pow(8 / 0.75, u), o = Math.min(1, u * 9, (1 - u) * 9); const bx = (zz, w, r0, r1, f) => { const k = 620 / zz, q = (r, d) => [X + k * (r * Math.cos(a) - d * Math.sin(a)), Y + k * (r * Math.sin(a) + d * Math.cos(a))]; poly([q(r0, -w), q(r1, -w), q(r1, w), q(r0, w)], f, o); }; for (let i = 6; i >= 0; i--) bx(z * (1 + i * 0.035), 0.16, 0.5, 0.82, i ? '#24507c' : '#e6f4ff'); bx(z, 0.13, 0.53, 0.79, '#3f86c0'); bx(z, 0.09, 0.57, 0.66, '#ffd27a'); bx(z, 0.09, 0.69, 0.75, '#bfeaff'); });
  });
  return (
    <AbsoluteFill style={{background: '#030a18'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
