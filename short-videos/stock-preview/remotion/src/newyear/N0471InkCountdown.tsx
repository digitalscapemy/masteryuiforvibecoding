import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, ez, fillPts, fr, lerp, row} from './N0401Kit';

/** 4200 zarah dakwat bermetamorfosis 3 → 2 → 1 → 2028 melalui pusaran; setiap zarah gumpalan lembut, jejak halus. */
const M = 3600, F = ['3', '2', '1', '2028'].map((s, k) => { const g = k < 3 ? row('R', s, 960, 200, 420, 640, 0) : row('R', s, 960, 340, 250, 400, 130); const p = g.flatMap((q, i) => fillPts(q.d, Math.ceil(M / g.length), k < 3 ? 46 : 30, k * 9 + i)); const r = mulberry32(k + 40); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; });
const Q = (() => { const r = mulberry32(3); return Array.from({length: M}, () => [r(), r(), r()]); })();
export const N0471InkCountdown: React.FC = () => {
  const t = fr(useT() + 0.68);
  return <Cv draw={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#fdfcf8'); g.addColorStop(0.7, '#eef1f2'); g.addColorStop(1, '#d6dfe4'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    const ks = [0, 0.17, 0.33, 0.5], en = [0.17, 0.33, 0.5, 1]; let s = 3; for (let i = 0; i < 4; i++) if (t >= ks[i] && t < en[i]) s = i; const n = (s + 1) % 4, dur = s === 3 ? 0.17 : 0.085;
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < M; i++) { const [a, b, d] = Q[i], st = en[s] - dur + a * dur * 0.35, u = ez(t, st, st + dur * 0.65), p = F[s][i % F[s].length], q = F[n][i % F[n].length], m = Math.sin(Math.PI * u), an = TAU * (b + 0.6 * u), sw = m * (150 + 210 * d), x = lerp(p[0], q[0], u) + sw * Math.cos(an) + 4 * Math.sin(TAU * (2 * t + b)), y = lerp(p[1], q[1], u) + sw * 0.62 * Math.sin(an) + 4 * Math.cos(TAU * (2 * t + d)); if (!pass) { c.fillStyle = `rgba(52,66,150,${0.05 + 0.05 * m})`; c.beginPath(); c.arc(x, y + 6, 20 + 20 * m * d, 0, TAU); c.fill(); } else { c.fillStyle = d > 0.86 ? '#5a3fa8' : d > 0.5 ? '#1f2a6b' : '#131b48'; c.globalAlpha = 0.9 - 0.25 * m; c.beginPath(); c.arc(x, y, 3 + 5.4 * b * (1 - 0.35 * m), 0, TAU); c.fill(); } } c.globalAlpha = 1;
    for (let i = 0; i < 14; i++) { const u = fr(i * 0.618 + t), x = 120 + i * 130 + 30 * Math.sin(TAU * (u + i * 0.3)), r = 10 + (i % 4) * 9, o = Math.sin(Math.PI * u) * 0.25; c.fillStyle = `rgba(52,66,150,${cl(o)})`; c.beginPath(); c.arc(x, 1120 - 1180 * u, r, 0, TAU); c.fill(); }
  }} />;
};
