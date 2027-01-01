// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;

/** lorong paip warna loji | denyut dalam paip, kamera maju | lorong | perspektif | poster grafik | merah, biru, kuning, hijau | tengah */
export const U0572PipeGallery: React.FC = () => {
  const t = (useT() + 0.25) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const X = 960, Y = 520, P = (x, y, z) => [X + x / z, Y + y / z], N = 16, far = 9; c.fillStyle = '#16325c'; c.fillRect(0, 0, W, H);
    const quad = (a, b, d, e, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.lineTo(...e); c.fill(); };
    const bx = 1150, by = 640, q = (k) => k + 1 - fr(t * 4) ; const zz = (k) => 0.16 + 0.42 * q(k);
    for (let k = N + 4; k >= 0; k--) { const a = Math.max(0.12, zz(k) - 0.42), b = zz(k), e = (k % 2 + Math.floor(t * 4 + 1e-6)) % 2; const o = (v) => v; const fl = e ? '#f4d9a0' : '#ecca84', wl = e ? '#fff3d6' : '#f9e6bd', ce = e ? '#24477c' : '#1c3b69'; quad(P(-bx, by, a), P(bx, by, a), P(bx, by, b), P(-bx, by, b), fl); quad(P(-bx, -by, a), P(bx, -by, a), P(bx, -by, b), P(-bx, -by, b), ce); quad(P(-bx, -by, a), P(-bx, by, a), P(-bx, by, b), P(-bx, -by, b), wl); quad(P(bx, -by, a), P(bx, by, a), P(bx, by, b), P(bx, -by, b), wl); }
    const ze = zz(N + 4); quad(P(-bx, -by, ze), P(bx, -by, ze), P(bx, by, ze), P(-bx, by, ze), '#16325c');
    const pipes = []; [[-1, '#e5402f', '#a82318', '#ff8a72'], [-1, '#2f7fd6', '#1c5299', '#7fbcf5'], [-1, '#f6b81f', '#c2860a', '#ffe08a'], [-1, '#2fa56a', '#1b7348', '#84dbae']].forEach((p, i) => { pipes.push([-960 + (i % 2) * 40, -430 + i * 250, 104, ...p.slice(1), i]); pipes.push([960 - (i % 2) * 40, -430 + i * 250, 104, ...pal(i), i + 4]); });
    function pal(i) { return [['#f6b81f', '#c2860a', '#ffe08a'], ['#2fa56a', '#1b7348', '#84dbae'], ['#e5402f', '#a82318', '#ff8a72'], ['#2f7fd6', '#1c5299', '#7fbcf5']][i]; }
    [[-420, -560, 84, '#2fa56a', '#1b7348', '#84dbae', 8], [-130, -560, 84, '#e5402f', '#a82318', '#ff8a72', 9], [160, -560, 84, '#f6b81f', '#c2860a', '#ffe08a', 10], [450, -560, 84, '#2f7fd6', '#1c5299', '#7fbcf5', 11]].forEach((p) => pipes.push(p));
    pipes.forEach(([x, y, r, m, d, l, id]) => { const n0 = 0.14, nx = X + x / n0, ny = Y + y / n0, fx = X + x / ze, fy = Y + y / ze, an = Math.atan2(ny - fy, nx - fx) + Math.PI / 2, s = Math.sign(Math.cos(an) * -0.4 + Math.sin(an) * -1) || 1; const band = (o0, o1, f) => { c.fillStyle = f; c.beginPath(); const cx = Math.cos(an) * s, cy = Math.sin(an) * s; c.moveTo(nx + cx * r * o0 / n0, ny + cy * r * o0 / n0); c.lineTo(nx + cx * r * o1 / n0, ny + cy * r * o1 / n0); c.lineTo(fx + cx * r * o1 / ze, fy + cy * r * o1 / ze); c.lineTo(fx + cx * r * o0 / ze, fy + cy * r * o0 / ze); c.fill(); }; band(-1, 1, d); band(-0.55, 1, m); band(0.35, 0.68, l);
     const ell = (z, rr, f) => { c.fillStyle = f; c.beginPath(); c.arc(X + x / z, Y + y / z, r * rr / z, 0, TAU); c.fill(); };
     for (let k = 9; k >= 0; k--) { const z = 0.16 + 0.84 * (k + 1 - fr(t * 2)); if (z > ze || z < 0.15) continue; const seg = (z0, z1, rr, f) => { const P0 = [X + x / z0, Y + y / z0], P1 = [X + x / z1, Y + y / z1], cx = Math.cos(an), cy = Math.sin(an); c.fillStyle = f; c.beginPath(); c.moveTo(P0[0] + cx * r * rr / z0, P0[1] + cy * r * rr / z0); c.lineTo(P0[0] - cx * r * rr / z0, P0[1] - cy * r * rr / z0); c.lineTo(P1[0] - cx * r * rr / z1, P1[1] - cy * r * rr / z1); c.lineTo(P1[0] + cx * r * rr / z1, P1[1] + cy * r * rr / z1); c.fill(); }; seg(z, z * 1.07, 1.22, '#16325c'); const zp = 0.16 + 0.84 * (k + 1 - fr(t * 5 + id * 0.137)); if (zp > 0.15 && zp < ze) seg(zp, zp * 1.22, 0.4, '#ffffff'); } });
  });
  return (
    <AbsoluteFill style={{background: '#fff3d6'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
