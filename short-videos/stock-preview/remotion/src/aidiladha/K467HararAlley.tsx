import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, G2, H, lit, mix, mod, TAU, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lorong Harar berkelok: dinding warna-warni diunjur sendiri, kamera mengikut lengkok tepat satu period; matahari menyapu dinding kanan. */
const N = 44, DZ = 60, PER = 24 * DZ * 2, WALL = ['#ef6f9a', '#49b88c', '#7d5fc4', '#f2b340', '#3f9fd0', '#f07f4a', '#e9dcc0', '#38a89c'];
export const K467HararAlley: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#9fd3ea'}}>
      <Cv draw={(g: G2) => {
        const cam = t * PER, F = 780, FX = 960, FY = 500, near = 46, cxw = (z: number) => 170 * Math.sin((z / PER) * TAU) + 46 * Math.sin((z / PER) * 2 * TAU + 1), wd = (z: number) => 190 + 26 * Math.sin((z / PER) * 3 * TAU);
        const c0 = cxw(cam + 160), P = (x: number, y: number, z: number): [number, number] => { const q = F / Math.max(near, z - cam); return [FX + (x - c0) * q, FY + y * q]; };
        const quad = (p: [number, number][], c: string) => { g.beginPath(); p.forEach((v, i) => (i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]))); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = c; g.lineWidth = 0.8; g.stroke(); };
        const sk = g.createLinearGradient(0, 0, 0, 560); sk.addColorStop(0, '#4fa9dc'); sk.addColorStop(1, '#d6eef2'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
        g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 4; i++) { const x = mod(i * 540 + 60 * wave(t, 1, i * 0.25), 2160) - 60, y = 90 + (i % 2) * 90; for (const [a, b, r] of [[0, 0, 34], [44, -14, 44], [96, -4, 38], [138, 6, 26]]) { g.beginPath(); g.arc(x + a, y + b, r, 0, TAU); g.fill(); } }
        const FLR = 210, hz = (id: number) => -210 - ((id * 53) % 5) * 26;
        const fog = (c: string, z: number) => mix(c, '#fff0cf', clamp((z - cam - 500) / 2600));
        const k0 = Math.floor(cam / DZ);
        for (let k = k0 + N; k >= k0; k--) {
          const z0 = Math.max(k * DZ, cam + near), z1 = (k + 1) * DZ; if (z1 <= cam + near) continue; const kk = mod(k, 48), hs = Math.floor(kk / 6), x0 = cxw(z0), x1 = cxw(z1), w0 = wd(z0), w1 = wd(z1);
          quad([P(x0 - w0 - 4, FLR, z0), P(x0 + w0 + 4, FLR, z0), P(x1 + w1 + 4, FLR, z1), P(x1 - w1 - 4, FLR, z1)], fog(kk % 2 ? '#b99f80' : '#c9b092', z0));
          for (let j = 0; j < 5; j++) { const u = -0.86 + j * 0.4 + (kk % 2) * 0.12, a = P(x0 + w0 * u, FLR, z0 + 8), b = P(x0 + w0 * (u + 0.3), FLR, z0 + 8), c = P(x1 + w1 * (u + 0.3), FLR, z1 - 6), d = P(x1 + w1 * u, FLR, z1 - 6); if (z1 - 6 > z0 + 8) quad([a, b, c, d], fog(kk % 3 === j % 3 ? '#dcc6a6' : '#a98d6c', z0)); }
          for (const s of [-1, 1]) {
            const id = hs + (s > 0 ? 4 : 0), base = WALL[mod(id * 3 + (s > 0 ? 1 : 0), 8)], top = hz(id + 2), slope = (x1 - x0) / DZ * s, sun = clamp(0.5 + s * -0.24 + slope * -0.7 + 0.12 * wave(t, 1, 0.1)), c = fog(sun > 0.5 ? lit(base, (sun - 0.5) * 0.7) : lit(base, (sun - 0.5) * 0.9), z0), X0 = x0 + s * w0, X1 = x1 + s * w1;
            quad([P(X0, FLR, z0), P(X0, top, z0), P(X1, top, z1), P(X1, FLR, z1)], c); quad([P(X0, FLR, z0), P(X0, FLR - 56, z0), P(X1, FLR - 56, z1), P(X1, FLR, z1)], fog(lit(mix(base, '#6a4a3a', 0.4), 0), z0)); quad([P(X0, top, z0), P(X0, top - 12, z0), P(X1, top - 12, z1), P(X1, top, z1)], fog(lit(base, 0.5), z0));
            const e = s * -2, part = (y0: number, y1: number, col: string, a = 0, b = 1) => { const za = Math.max(z0, k * DZ + a * DZ), zb = k * DZ + b * DZ; if (zb <= za) return; const xa = cxw(za) + s * wd(za) + e, xb = cxw(zb) + s * wd(zb) + e; quad([P(xa, y0, za), P(xa, y1, za), P(xb, y1, zb), P(xb, y0, zb)], fog(col, z0)); };
            const m = kk % 6; if (m === 2 || m === 3) { if (id % 2) { part(FLR, -44, '#fff4dc'); part(FLR, -34, m === 2 ? '#2f7f78' : '#2a7069', m === 2 ? 0.14 : 0, m === 2 ? 1 : 0.86); for (let y = 0; y < 3; y++) part(180 - y * 70, 130 - y * 70, '#1f5a55', m === 2 ? 0.32 : 0.16, m === 2 ? 0.84 : 0.68); } else { part(60, -96, '#fff4dc'); part(50, -86, m === 2 ? '#2f5fa8' : '#28539a', m === 2 ? 0.16 : 0, m === 2 ? 1 : 0.84); for (let y = 0; y < 5; y++) part(40 - y * 26, 28 - y * 26, '#1f3f78', m === 2 ? 0.3 : 0.12, m === 2 ? 0.88 : 0.7); } }
            if (m === 5 && id % 3 === 0) { const p = P(X0 - s * 34, FLR, z0), q = F / (z0 - cam); if (z0 - cam > 110) { g.fillStyle = fog('#c4583a', z0); g.beginPath(); g.moveTo(p[0] - 22 * q, p[1] - 42 * q); g.lineTo(p[0] + 22 * q, p[1] - 42 * q); g.lineTo(p[0] + 15 * q, p[1]); g.lineTo(p[0] - 15 * q, p[1]); g.fill(); for (let l = 0; l < 8; l++) { const a = -Math.PI / 2 + (l - 3.5) * 0.36 + 0.08 * wave(t, 2, l * 0.13 + id * 0.25); g.fillStyle = fog(l % 2 ? '#3f8f4a' : '#5fb05a', z0); g.beginPath(); g.ellipse(p[0] + Math.cos(a) * 26 * q, p[1] - 42 * q + Math.sin(a) * 30 * q, 27 * q, 8 * q, a, 0, TAU); g.fill(); if (l % 3 === 0) { g.fillStyle = fog('#ffd23f', z0); g.beginPath(); g.arc(p[0] + Math.cos(a) * 50 * q, p[1] - 42 * q + Math.sin(a) * 56 * q, 8 * q, 0, TAU); g.fill(); } } } }
          }
          // tali bunting merentas lorong
          if (kk % 8 === 4) { const a = P(x0 - w0, -170, z0), b = P(x0 + w0, -170, z0), q = F / (z0 - cam), sag = 40 * q; g.strokeStyle = fog('#6a4a3a', z0); g.lineWidth = Math.min(5, 2.4 * q); g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + sag * 2, b[0], b[1]); g.stroke(); for (let i = 1; i < 10; i++) { const u = i / 10, x = a[0] + (b[0] - a[0]) * u, y = a[1] + sag * 4 * u * (1 - u), sz = 17 * q, sw = 0.25 * wave(t, 3, i * 0.13 + kk * 0.125); g.fillStyle = fog(['#ffd23f', '#ff6b6b', '#fff7e4', '#49b88c'][i % 4], z0); g.beginPath(); g.moveTo(x - sz * 0.7, y); g.lineTo(x + sz * 0.7, y); g.lineTo(x + sz * sw * 2, y + sz * 1.7); g.fill(); } }
        }
        const l = g.createLinearGradient(0, 0, 0, 300); l.addColorStop(0, 'rgba(255,255,255,.18)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, W, 300);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#3a1c2a" o={0.3} /></svg>
    </AbsoluteFill>
  );
};
