import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lakaran pen saintifik: sel Purkinje seperti kipas laut, dakwat merebak dari soma ke hujung dendrit, kemudian luntur semula. */
type S = {x0: number; y0: number; x1: number; y1: number; w: number; d: number; sp: boolean}; const SG: S[] = []; let MX = 0;
(() => { const r = mulberry32(1977); const go = (x: number, y: number, a: number, l: number, w: number, d: number, n: number) => { let px = x, py = y, an = a, dd = d; const m = 3; for (let i = 0; i < m; i++) { an += (r() - 0.5) * 0.34; const nx = px + Math.cos(an) * (l / m), ny = py + Math.sin(an) * (l / m); if (ny < 40 || nx < 60 || nx > 1130 || ny > 790) return; SG.push({x0: px, y0: py, x1: nx, y1: ny, w: Math.max(1.5, w * (1 - i * 0.08)), d: dd, sp: n < 5}); dd += l / m; px = nx; py = ny; } MX = Math.max(MX, dd); if (n <= 0) return; const sp = 0.4 + r() * 0.26; go(px, py, an - sp, l * (0.72 + r() * 0.16), w * 0.68, dd, n - 1); go(px, py, an + sp * (0.8 + r() * 0.4), l * (0.72 + r() * 0.16), w * 0.68, dd, n - 1); }; go(600, 770, -Math.PI / 2 - 0.42, 150, 22, 0, 7); go(600, 770, -Math.PI / 2 + 0.36, 158, 22, 0, 7); go(600, 760, -Math.PI / 2 - 0.02, 150, 15, 0, 6); })();
const BT = 40, BS = Array.from({length: BT}, (_, b) => SG.filter((s) => Math.min(BT - 1, Math.floor((s.d / MX) * BT)) === b)), R2 = mulberry32(5), PP = Array.from({length: 420}, () => [R2() * W, R2() * H, R2()]);
export const D197PurkinjeInk: React.FC = () => {
  const t = (useT() + 0.5) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(700, 460, 60, 960, 540, 1250); q.addColorStop(0, '#fbf5e4'); q.addColorStop(0.6, '#f3e9cf'); q.addColorStop(1, '#d9c79c'); g.fillStyle = q; g.fillRect(0, 0, W, H); for (const p of PP) { g.fillStyle = `rgba(120,90,44,${0.05 + p[2] * 0.09})`; g.beginPath(); g.arc(p[0], p[1], 1 + p[2] * 2.4, 0, TAU); g.fill(); }
    // lapisan tisu: titik sel granul di bawah
    for (let i = 0; i < 260; i++) { const x = 40 + ((i * 137.5) % 1180), y = 868 + ((i * 61) % 190), o = 0.2 + 0.18 * Math.sin(TAU * (t * 2 + i * 0.1)); g.strokeStyle = `rgba(66,52,78,${o + 0.16})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 6 + (i % 4), 0, TAU); g.stroke(); g.fillStyle = `rgba(66,52,78,${o})`; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill(); }
    // hadapan dakwat: mengembang kemudian luntur dari pangkal
    const e = (u: number) => u * u * (3 - 2 * u), hd = e(Math.min(1, t / 0.46)) * 1.12, tl = e(Math.max(0, Math.min(1, (t - 0.56) / 0.42))) * 1.12, ink = (f: number) => { const a = Math.max(0, Math.min(1, (hd - f) / 0.1)), b = Math.max(0, Math.min(1, (tl - f) / 0.12)); return a * (1 - b); };
    const line = (L: S[], k: number, add: number) => { for (const s of L) { g.lineWidth = s.w * k + add; g.beginPath(); g.moveTo(s.x0, s.y0); g.lineTo(s.x1, s.y1); g.stroke(); } };
    BS.forEach((L, b) => { const f = b / BT, a = ink(f); g.strokeStyle = 'rgba(126,104,84,0.42)'; line(L, 0.5, 0.6); if (a < 0.01) return; const wet = Math.exp(-(((hd - f) / 0.07) ** 2)) * (t < 0.5 ? 1 : 0); if (wet > 0.05) { g.strokeStyle = `rgba(74,60,140,${0.18 * wet})`; line(L, 1.7, 12); } g.strokeStyle = `rgba(38,30,72,${a})`; line(L, 0.75 + 0.3 * a, 0.5); });
    // duri dendrit
    g.lineWidth = 1.5; BS.forEach((L, b) => { const a = 0.22 + 0.78 * ink(b / BT); g.strokeStyle = `rgba(38,30,72,${a * 0.75})`; g.beginPath(); for (const s of L) if (s.sp) { const dx = s.x1 - s.x0, dy = s.y1 - s.y0, l = Math.hypot(dx, dy) || 1; for (let u = 0.25; u < 1; u += 0.36) for (const k of [-1, 1]) { const x = s.x0 + dx * u, y = s.y0 + dy * u; g.moveTo(x, y); g.lineTo(x - (dy / l) * 6 * k, y + (dx / l) * 6 * k); } } g.stroke(); });
    // soma berarsir dan akson
    const sa = 0.35 + 0.65 * ink(0); g.strokeStyle = `rgba(38,30,72,${sa})`; g.lineWidth = 8; g.beginPath(); g.moveTo(600, 850); g.bezierCurveTo(596, 920, 616, 980, 598, 1090); g.stroke(); const body = () => { g.beginPath(); g.moveTo(600, 728); g.bezierCurveTo(660, 734, 676, 800, 652, 838); g.bezierCurveTo(634, 868, 566, 868, 548, 838); g.bezierCurveTo(524, 800, 540, 734, 600, 728); g.closePath(); }; body(); g.fillStyle = '#efe2c2'; g.fill(); g.fillStyle = `rgba(38,30,72,${sa * 0.82})`; g.fill(); g.strokeStyle = '#261e48'; g.lineWidth = 3.5; g.stroke(); g.save(); g.clip(); g.strokeStyle = 'rgba(250,240,214,0.35)'; g.lineWidth = 2; for (let i = -6; i < 12; i++) { g.beginPath(); g.moveTo(520 + i * 14, 720); g.lineTo(480 + i * 14 + 90, 880); g.stroke(); } g.restore(); g.fillStyle = '#f7ecd0'; g.beginPath(); g.arc(602, 800, 24 + 2 * Math.sin(TAU * 2 * t), 0, TAU); g.fill(); g.strokeStyle = '#261e48'; g.lineWidth = 2.5; g.stroke(); g.fillStyle = '#c2553c'; g.beginPath(); g.arc(606, 798, 9, 0, TAU); g.fill();
    // denyut merah kecil turun akson
    for (let i = 0; i < 3; i++) { const u = (i / 3 + 2 * t) % 1, y = 856 + u * 234, x = 600 + 8 * Math.sin(u * 5.2 - 1.2) * u; g.fillStyle = `rgba(194,85,60,${Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
    // titisan dakwat pada kertas
    for (const [x, y, r] of [[1180, 900, 15], [1206, 930, 6], [1150, 938, 4], [88, 700, 8], [106, 726, 4]]) { g.fillStyle = 'rgba(38,30,72,0.8)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f3e9cf'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
