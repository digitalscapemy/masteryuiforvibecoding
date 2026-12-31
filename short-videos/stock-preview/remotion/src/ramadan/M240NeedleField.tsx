import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, W} from '../lib';
import {Ctx, Cv, Grain, mix, smooth} from './M201CompassConstruct';

/** Medan jarum: 1300 jarum dua warna berpusing penuh, fasa ikut jarak bintang lapan, jadi gelang bintang merambat keluar. */
const P = 56, CX = 720, CY = 540;
const dS = (x: number, y: number) => Math.min(Math.max(Math.abs(x), Math.abs(y)), (Math.abs(x) + Math.abs(y)) / Math.SQRT2);
const gr = (x: number, y: number) => { const m = Math.max(Math.abs(x), Math.abs(y)), q = (Math.abs(x) + Math.abs(y)) / Math.SQRT2; return m < q ? (Math.abs(x) > Math.abs(y) ? (x > 0 ? 0 : Math.PI) : y > 0 ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(Math.sign(y || 1), Math.sign(x || 1)); };
const ND = (() => { const o: {x: number; y: number; d: number; a: number; s: number}[] = []; for (let j = 0; j < 21; j++) for (let i = 0; i < 35; i++) { const x = i * P + 16 + (j & 1 ? P / 2 : 0), y = j * P + 12, s = 1 - smooth((x - 1180 + Math.abs(y - 540) * 0.35) / 420); if (x > W + 20 || s < 0.02) { if (x < W) o.push({x, y, d: 0, a: 0, s: 0}); continue; } o.push({x, y, d: dS(x - CX, y - CY), a: gr(x - CX, y - CY), s}); } return o; })();
const ang = (n: (typeof ND)[0], t: number) => { const u = t - n.d / 480, f = u - Math.floor(u); const e = smooth((f - 0.12) / 0.3) * 0.5 + smooth((f - 0.62) / 0.3) * 0.5; return Math.floor(u) * TAU + e * TAU + n.a + Math.PI / 2; };
const draw = (g: Ctx, t: number) => {
  for (const n of ND) {
    g.beginPath(); g.arc(n.x, n.y, 2.4, 0, TAU); g.fillStyle = 'rgba(70,76,86,0.38)'; g.fill(); if (!n.s) continue;
    const a = ang(n, t), v = Math.min(1, Math.abs(ang(n, t + 0.004) - ang(n, t - 0.004)) / 0.11), L = 34 * n.s, w = (7 + 2 * v) * n.s, c = Math.cos(a), s = Math.sin(a), tri = (d: number, ox: number, oy: number, f: string) => { g.beginPath(); g.moveTo(n.x + ox + c * L * d, n.y + oy + s * L * d); g.lineTo(n.x + ox - s * w, n.y + oy + c * w); g.lineTo(n.x + ox + s * w, n.y + oy - c * w); g.closePath(); g.fillStyle = f; g.fill(); };
    tri(1, 5, 7, 'rgba(60,64,76,0.24)'); tri(-1, 5, 7, 'rgba(60,64,76,0.24)');
    const li = 0.5 + 0.5 * Math.sin(a - 0.6); tri(1, 0, 0, `rgb(${mix(62 + 40 * li, 226 + 28 * li, v)},${mix(74 + 40 * li, 62 + 44 * li, v)},${mix(98 + 40 * li, 34 + 34 * li, v)})`); tri(-1, 0, 0, `rgb(${mix(150 + 40 * li, 255, v)},${mix(158 + 40 * li, 176, v)},${mix(172 + 36 * li, 96, v)})`);
    g.beginPath(); g.moveTo(n.x + c * L, n.y + s * L); g.lineTo(n.x - s * w, n.y + c * w); g.lineTo(n.x - c * L, n.y - s * L); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fill();
    g.beginPath(); g.arc(n.x, n.y, 3.6 * n.s, 0, TAU); g.fillStyle = '#f3d9a0'; g.fill(); g.beginPath(); g.arc(n.x, n.y, 1.5 * n.s, 0, TAU); g.fillStyle = '#7a5a22'; g.fill();
  }
};
export const M240NeedleField: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(125deg, #f1f1ee 0%, #dfe0de 55%, #c6c9cb 100%)'}}><Cv draw={draw} /><Grain o={0.1} /></AbsoluteFill>;
