import {TAU, wave} from '../lib';
import {al, Cv, mix, P, rng, ss} from './U0801LoadSeesaw';
// Glob titik dengan benua rekaan (hingar), siang menyapu, hab menyala di bahagian terang
const r = rng(832), N = 5200, lumps = Array.from({length: 26}, () => { const z = (r() * 2 - 1) * 0.85, a = r() * TAU, k = 0.2 + r() * 0.32; return [Math.cos(a) * Math.sqrt(1 - z * z), Math.sin(a) * Math.sqrt(1 - z * z), z, k]; });
const PT: number[][] = []; for (let i = 0; i < N; i++) { const z = 1 - (2 * (i + 0.5)) / N, a = i * 2.399963, q = Math.sqrt(1 - z * z), x = Math.cos(a) * q, y = Math.sin(a) * q; const land = lumps.some(([u, v, w, k]) => Math.acos(Math.min(1, x * u + y * v + z * w)) < k + 0.06 * Math.sin(a * 5 + z * 9)); PT.push([x, y, z, land ? 1 : 0]); }
const HUB = PT.filter((q) => q[3] && Math.abs(q[2]) < 0.7).filter((_, i) => i % 61 === 7).slice(0, 20), ST = Array.from({length: 260}, () => [r() * 1920, r() * 1080, r()]);
const CX = 1240, CY = 540, R = 430, TL = 0.38;
const pj = (q: number[], a: number) => { const x = q[0] * Math.cos(a) - q[1] * Math.sin(a), y = q[0] * Math.sin(a) + q[1] * Math.cos(a), z = q[2]; return [x, z * Math.cos(TL) - y * Math.sin(TL), y * Math.cos(TL) + z * Math.sin(TL), x * 0.82 + y * 0.45]; };
const draw = (p: P, t: number) => {
  p.bg('#050a1c', '#0a1434'); ST.forEach(([x, y, a]) => p.circ(x, y, 0.8 + a * 1.6, al('#cfe0ff', 0.25 + 0.5 * a * (0.6 + 0.4 * wave(t, 2, a * 7)))));
  p.glow(CX + 420, CY - 170, 560, '#ffb648', 0.55); p.glow(CX, CY, 620, '#2f59c9', 0.5); p.circ(CX, CY, R + 6, p.lin(CX - R, CY + 120, CX + R, CY - 160, '#050b20', '#0b1a45', '#23408a')); p.circ(CX, CY, R + 6, null, al('#7ea6ff', 0.5), 2.5);
  const a = TAU * t, c = p.c; PT.forEach((q) => { const v = pj(q, a); if (v[2] < 0.02) return; const lit = ss(-0.25, 0.35, v[3]), s = (q[3] ? 6.4 : 2) * (0.45 + 0.55 * v[2]); c.fillStyle = q[3] ? mix('#2a4a9c', '#ffc766', lit) : mix('#16265a', '#4a66b4', lit); c.fillRect(CX + v[0] * R - s / 2, CY - v[1] * R - s / 2, s, s); });
  const H = HUB.map((q) => pj(q, a)); H.forEach((v, i) => { if (v[2] < 0.1) return; const lit = ss(0, 0.35, v[3]) * ss(0.1, 0.3, v[2]), x = CX + v[0] * R, y = CY - v[1] * R; if (lit > 0.02) { p.glow(x, y, 46, '#ffe0a0', lit); p.circ(x, y, 7, al('#fff8e6', lit)); const u = (t * 4 + i * 0.37) % 1; p.circ(x, y, 8 + u * 30, null, al('#ffe0a0', (1 - u) * lit), 3);
    for (let j = i + 1; j < H.length; j++) { const w = H[j], l2 = ss(0, 0.35, w[3]) * ss(0.1, 0.3, w[2]); const d = Math.hypot(v[0] - w[0], v[1] - w[1]); if (l2 < 0.05 || d > 0.95 || (i + j) % 3) continue; const X = CX + w[0] * R, Y = CY - w[1] * R, mx = (x + X) / 2 + (v[0] + w[0]) * 70, my = (y + Y) / 2 - (v[1] + w[1]) * 70 - 20; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, X, Y); p.pen(null, al('#ffd98a', 0.6 * Math.min(lit, l2)), 2.5); const k = (t * 3 + i * 0.3 + j * 0.17) % 1, b = 1 - k; p.circ(b * b * x + 2 * b * k * mx + k * k * X, b * b * y + 2 * b * k * my + k * k * Y, 5, al('#fff', Math.min(lit, l2))); } } });
  p.ell(CX, CY + 20, 620, 130, -0.2, null, al('#7ea6ff', 0.25), 2); const sa = TAU * t * 1; void sa; p.vig(0.35);
};
export const U0832FollowTheSun = () => <Cv draw={draw} />;
