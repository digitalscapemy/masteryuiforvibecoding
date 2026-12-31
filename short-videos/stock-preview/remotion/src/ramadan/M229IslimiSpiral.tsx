import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {clamp, Ctx, Cv, Grain, P2, smooth} from './M201CompassConstruct';

/** Iluminasi islimi: tiga pasang sulur pilin emas tumbuh dari paksi tengah lalu mengulung semula. */
const AX = 610;
type Sp = {y: number; R: number; s: number; d: number; turns: number};
const SPS: Sp[] = [{y: 915, R: 200, s: 1, d: 0, turns: 1.72}, {y: 585, R: 176, s: 1, d: 0.1, turns: 1.72}, {y: 290, R: 140, s: 1, d: 0.2, turns: 1.6}].flatMap((q) => [q, {...q, s: -1}]);
const at = (q: Sp, u: number): [number, number, number] => { const a = Math.PI + u * q.turns * TAU, r = q.R * Math.exp(-1.35 * u) , cx = AX + q.s * q.R, x = cx + q.s * r * Math.cos(a) * 1, y = q.y - 60 - -r * Math.sin(a) * 1; return [x, y - 20 * u, a]; };
const rumi = (g: Ctx, l: number) => { // separuh palmet
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * 0.1, -l * 0.42, l * 0.62, -l * 0.52, l, -l * 0.2); g.bezierCurveTo(l * 0.74, -l * 0.3, l * 0.6, -l * 0.18, l * 0.62, -l * 0.04); g.bezierCurveTo(l * 0.44, l * 0.14, l * 0.14, l * 0.12, 0, 0); g.closePath();
};
const flower = (g: Ctx, r: number, ro: number, c1: string, c2: string) => { g.save(); g.rotate(ro); for (let z = 0; z < 8; z++) { const i = z < 4 ? z * 2 : (z - 4) * 2 + 1; g.save(); g.rotate((i * TAU) / 8); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * 0.5, -r * 0.4, r * 0.36, -r * 0.95, 0, -r); g.bezierCurveTo(-r * 0.36, -r * 0.95, -r * 0.5, -r * 0.4, 0, 0); g.fillStyle = i % 2 ? c1 : c2; g.fill(); g.strokeStyle = '#ffe9ae'; g.lineWidth = 1.6; g.stroke(); g.restore(); } g.beginPath(); g.arc(0, 0, r * 0.26, 0, TAU); g.fillStyle = '#ffe08a'; g.fill(); g.restore(); };
const draw = (g: Ctx, t: number) => {
  const gr = (d: number) => smooth(clamp(0.52 + 0.72 * Math.cos(TAU * (t - d * 0.4)) - d * 0.3 + 0.12)) * 0.75 + 0.25;
  const gold = g.createLinearGradient(200, 0, 1000, H); gold.addColorStop(0, '#fff0b0'); gold.addColorStop(0.35 + 0.1 * wave(t, 1), '#d99e33'); gold.addColorStop(0.6 + 0.1 * wave(t, 1), '#ffe9a4'); gold.addColorStop(1, '#b67a1f');
  const main = gr(0), top = 1040 - 915 * main; g.lineCap = 'round'; g.strokeStyle = gold;
  g.lineWidth = 9; g.beginPath(); g.moveTo(AX, 1060); g.lineTo(AX, top); g.stroke();
  g.save(); g.translate(AX, top); g.scale(main, main); g.fillStyle = gold; g.beginPath(); g.moveTo(0, -62); g.bezierCurveTo(34, -20, 30, 16, 0, 26); g.bezierCurveTo(-30, 16, -34, -20, 0, -62); g.fill(); g.fillStyle = '#c23b3b'; g.beginPath(); g.moveTo(0, -36); g.bezierCurveTo(14, -12, 12, 6, 0, 12); g.bezierCurveTo(-12, 6, -14, -12, 0, -36); g.fill(); g.restore();
  for (const q of SPS) {
    const need = (1040 - (q.y - 60)) / 915, k = clamp(smooth((gr(q.d) - 0.2) / 0.78) * smooth((main - need) / 0.12 + 0.4)); if (k <= 0.002) continue; const N = 150, n = Math.max(2, Math.floor(N * k));
    for (let i = 0; i < n; i++) { const a = at(q, (i / N)), b = at(q, Math.min(k, (i + 1.3) / N)); g.lineWidth = 8.5 - 5.5 * (i / N); g.strokeStyle = gold; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    for (let j = 1; j <= 11; j++) {
      const u = j / 12.5, lk = smooth((k - u) / 0.1); if (lk <= 0) continue; const a = at(q, u), b = at(q, u + 0.004), an = Math.atan2(b[1] - a[1], b[0] - a[0]), l = (112 - 62 * u) * lk * (q.R / 190), sd = j % 2 ? 1 : -1;
      g.save(); g.translate(a[0], a[1]); g.rotate(an + 0.05 * wave(t, 2, j * 0.1)); g.scale(1, sd); rumi(g, l * 1.08); g.fillStyle = '#0d2768'; g.fill(); rumi(g, l); g.fillStyle = j % 4 === 1 ? '#1f9c8f' : j % 4 === 3 ? '#c8453c' : gold; g.fill(); g.strokeStyle = '#ffe9ae'; g.lineWidth = 1.8; g.stroke(); g.restore();
    }
    const fk = smooth((k - 0.86) / 0.14); if (fk > 0) { const e = at(q, 1); g.save(); g.translate(e[0], e[1]); flower(g, 62 * fk * (q.R / 190), (t * TAU) / 4 * q.s, '#e8efff', '#7fb0f0'); g.restore(); }
  }
};
const Page: React.FC = React.memo(() => { const r = mulberry32(3); return (
  <svg width={W} height={H} style={{position: 'absolute'}}><defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.5" stopColor="#b98228" /><stop offset="1" stopColor="#ffe2a0" /></linearGradient></defs>
    {Array.from({length: 520}, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.7} fill="#ffd98a" opacity={0.16 + r() * 0.34} />)}
    <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="url(#gb)" strokeWidth={5} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke="#1f9c8f" strokeWidth={6} /><rect x={60} y={60} width={W - 120} height={H - 120} fill="none" stroke="url(#gb)" strokeWidth={2.4} /></svg>); });
export const M229IslimiSpiral: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 36% 48%, #2350ad 0%, #163a8a 40%, #0b1f55 100%)'}}><Page /><Cv draw={draw} /><Grain o={0.2} size={1.3} seed={5} /></AbsoluteFill>;
void ([] as P2[]);
