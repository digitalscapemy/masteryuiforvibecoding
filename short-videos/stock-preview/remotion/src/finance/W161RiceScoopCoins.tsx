import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas zarah: cedok kayu menuang beras bercampur syiling ke dalam guni jut yang terbuka. */
const r = mulberry32(12), N = 1500, G = Array.from({length: N}, (_, i) => ({p: i / N + r() * 0.002, k: 2 + Math.floor(r() * 2), x: (r() + r() - 1), v: r(), a: r() * TAU, s: 0.8 + r() * 0.5, w: (r() - 0.5) * 9, c: Math.floor(r() * 4)}));
const HEAP = Array.from({length: 1500}, () => { const u = r() * 2 - 1, d = r(); return {u, d, a: r() * TAU, s: 0.8 + r() * 0.5, c: Math.floor(r() * 4)}; }).sort((a, b) => a.d - b.d);
const SC = Array.from({length: 330}, () => { const u = r(), v = r(); return {u, v, a: r() * TAU, c: Math.floor(r() * 4)}; });
const CN = Array.from({length: 9}, (_, i) => ({p: i / 9, x: r() - 0.5, a: r() * TAU, w: 1 + Math.floor(r() * 2)})), WV = Array.from({length: 1500}, () => r());
const RC = ['#fffdf4', '#f6efdc', '#ffffff', '#e9dfc6'], X = 1130, TY = 262, BY = 690;

export const W161RiceScoopCoins: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#3f7a5c'); bg.addColorStop(0.5, '#28563f'); bg.addColorStop(1, '#153325'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // rak kedai kabur
    for (let j = 0; j < 3; j++) { const y = 250 + j * 230; g.fillStyle = 'rgba(12,34,24,.4)'; g.fillRect(0, y, W, 20); for (let i = 0; i < 13; i++) { const q = WV[j * 13 + i], h = 90 + q * 70, w = 60 + q * 50, x = 20 + i * 150 + q * 20; g.fillStyle = ['rgba(222,180,90,.22)', 'rgba(210,110,70,.2)', 'rgba(180,215,190,.17)'][Math.floor(q * 2.99)]; g.beginPath(); g.roundRect(x, y - h, w, h, 16); g.fill(); } }
    const sp = g.createRadialGradient(X, 460, 40, X, 500, 760); sp.addColorStop(0, 'rgba(255,240,190,.3)'); sp.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
    g.fillStyle = '#6e4526'; g.fillRect(0, 950, W, 130); g.fillStyle = '#93623a'; g.fillRect(0, 950, W, 10);
    const grain = (x: number, y: number, a: number, s: number, c: number) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(80,55,20,.35)'; g.beginPath(); g.ellipse(1.5, 2.5, 11 * s, 4.4 * s, 0, 0, TAU); g.fill(); g.fillStyle = RC[c]; g.beginPath(); g.ellipse(0, 0, 11 * s, 4.2 * s, 0, 0, TAU); g.fill(); g.restore(); };
    const coin = (x: number, y: number, R: number, a: number, f: number) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(1, 0.18 + 0.82 * Math.abs(f)); g.fillStyle = '#80500a'; g.beginPath(); g.arc(0, 5, R, 0, TAU); g.fill(); const c = g.createLinearGradient(-R, -R, R, R); c.addColorStop(0, '#fff3b4'); c.addColorStop(0.5, '#f2b233'); c.addColorStop(1, '#aa6c10'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill(); g.strokeStyle = '#a5690f'; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, R * 0.7, 0, TAU); g.stroke(); g.restore(); };
    g.fillStyle = 'rgba(20,10,4,.5)'; g.beginPath(); g.ellipse(X + 30, 966, 420, 34, 0, 0, TAU); g.fill();
    // guni: belakang bibir
    const breathe = wave(t, 2) * 3; g.fillStyle = '#7d5a30'; g.beginPath(); g.ellipse(X, BY, 316, 84, 0, 0, TAU); g.fill(); g.fillStyle = '#4d3519'; g.beginPath(); g.ellipse(X, BY + 6, 286, 68, 0, 0, TAU); g.fill();
    // timbunan
    const hp = (u: number) => BY + 44 - 128 * (1 - Math.abs(u)) ** 0.85 * (1 + 0.03 * wave(t, 4)); g.fillStyle = '#e3d8bb'; g.beginPath(); g.moveTo(X - 276, BY + 30); for (let i = 0; i <= 30; i++) { const u = -1 + i / 15; g.lineTo(X + u * 272, hp(u)); } g.lineTo(X + 270, BY + 80); g.lineTo(X - 270, BY + 80); g.fill();
    HEAP.forEach((q, i) => { const y0 = hp(q.u), y = y0 + q.d * (BY + 62 - y0); const s = i % 5 === 0 ? ((t * 3 + q.a) % 1) * 12 : 0; grain(X + q.u * 268 + Math.sign(q.u) * s * 0.7, y + s * 0.5, q.a, q.s, q.c); });
    [[-150, 0.55], [-60, 0.2], [70, 0.32], [170, 0.66], [10, 0.7]].forEach(([dx, d], i) => { const y0 = hp(dx / 272); coin(X + dx, y0 + d * 50, 34, i * 0.7, 0.55); });
    // aliran jatuh
    const pt = (q: {x: number}, u: number) => { const y = TY + 26 + u * u * (BY - 90 - TY) + u * 46; const sprd = 30 + u * 46; return [X - 6 - 60 * (1 - u) ** 2 + q.x * sprd, y]; };
    G.forEach((q) => { const u = (t * q.k + q.p) % 1; if (u > 0.94) return; const [x, y] = pt(q, u); grain(x, y, q.a + u * q.w, q.s, q.c); });
    CN.forEach((c) => { const u = (t * 2 + c.p) % 1; if (u > 0.9) return; const [x, y] = pt({x: c.x * 1.5}, u); coin(x, y, 34, c.a + u * 3, Math.cos(u * 12 * c.w + c.a)); });
    for (let i = 0; i < 50; i++) { const u = (t * 4 + i / 50) % 1, d = i % 2 ? 1 : -1; grain(X + d * (30 + u * (90 + WV[i] * 130)), BY - 84 - Math.sin(Math.PI * u) * (40 + WV[i + 60] * 70) + u * 60, u * 12 + i, 0.8, i % 4); }
    // guni hadapan
    const bg2 = g.createLinearGradient(X - 350, 0, X + 350, 0); bg2.addColorStop(0, '#8f6a3a'); bg2.addColorStop(0.35, '#d0a668'); bg2.addColorStop(0.7, '#b98d50'); bg2.addColorStop(1, '#6f4e27');
    const body = () => { g.beginPath(); g.moveTo(X - 316, BY + 2); g.bezierCurveTo(X - 300, BY + 96, X + 300, BY + 96, X + 316, BY + 2); g.bezierCurveTo(X + 356 + breathe, 800, X + 372 + breathe, 930, X + 320, 968); g.quadraticCurveTo(X, 992, X - 320, 968); g.bezierCurveTo(X - 372 - breathe, 930, X - 356 - breathe, 800, X - 316, BY + 2); g.closePath(); };
    body(); g.fillStyle = bg2; g.fill(); g.save(); body(); g.clip(); for (let i = 0; i < 100; i++) { g.strokeStyle = `rgba(70,42,14,${0.12 + WV[i] * 0.2})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(X - 390 + i * 8, 680); g.lineTo(X - 390 + i * 8 + WV[i] * 6, 1000); g.stroke(); if (i < 42) { g.strokeStyle = `rgba(255,226,170,${0.1 + WV[i + 200] * 0.2})`; g.beginPath(); g.moveTo(X - 390, 690 + i * 7.6); g.quadraticCurveTo(X, 760 + i * 7.6, X + 390, 690 + i * 7.6); g.stroke(); } }
    [[-210, 0.2], [-90, -0.1], [120, 0.1], [230, -0.2]].forEach(([d, b]) => { g.strokeStyle = 'rgba(60,34,10,.35)'; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(X + d, 800); g.quadraticCurveTo(X + d + b * 120, 880, X + d * 0.9, 960); g.stroke(); }); g.restore();
    g.lineCap = 'round'; g.strokeStyle = '#6b4a22'; g.lineWidth = 42; g.beginPath(); g.moveTo(X - 312, BY + 8); g.bezierCurveTo(X - 292, BY + 98, X + 292, BY + 98, X + 312, BY + 8); g.stroke(); g.strokeStyle = '#dcb67a'; g.lineWidth = 32; g.stroke(); g.strokeStyle = 'rgba(110,74,30,.7)'; g.lineWidth = 32; g.setLineDash([4, 13]); g.stroke(); g.setLineDash([]);
    // tampal hijau beras
    g.fillStyle = '#2f7a55'; g.beginPath(); g.arc(X, 878, 58, 0, TAU); g.fill(); g.strokeStyle = '#f6efdc'; g.lineWidth = 5; g.beginPath(); g.arc(X, 878, 48, 0, TAU); g.stroke(); for (let k = -1; k <= 1; k++) { g.save(); g.translate(X, 904); g.rotate(k * 0.55); g.fillStyle = '#f6efdc'; g.beginPath(); g.ellipse(0, -34, 9, 24, 0, 0, TAU); g.fill(); g.restore(); }
    // cedok kayu condong, mulut di kanan atas guni
    g.save(); g.translate(X - 96, TY); g.rotate(0.5 + wave(t, 2) * 0.03); g.fillStyle = 'rgba(10,20,14,.35)'; g.beginPath(); g.ellipse(-120, 74, 250, 60, 0, 0, TAU); g.fill();
    g.fillStyle = '#5c3416'; g.beginPath(); g.ellipse(-120, -4, 226, 66, 0, 0, TAU); g.fill();
    SC.forEach((q) => { const x = -300 + q.u * 380, y = -14 + (q.v - 0.5) * 78 * Math.sqrt(Math.max(0, 1 - ((x + 120) / 215) ** 2)); grain(x + ((t * 60 + q.v * 60) % 20), y, q.a, 0.95, q.c); }); coin(-210, -8, 32, 0.4, 0.5); coin(-70, 6, 32, 1.4, 0.45);
    const wd = g.createLinearGradient(0, -20, 0, 120); wd.addColorStop(0, '#d8944f'); wd.addColorStop(0.5, '#a9652c'); wd.addColorStop(1, '#5f3413'); g.fillStyle = wd; g.beginPath(); g.moveTo(-346, -4); g.bezierCurveTo(-320, 44, 60, 50, 106, 2); g.bezierCurveTo(86, 110, -60, 132, -150, 126); g.bezierCurveTo(-270, 120, -336, 70, -346, -4); g.fill(); g.strokeStyle = 'rgba(255,214,150,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-336, 6); g.bezierCurveTo(-310, 52, 56, 56, 100, 8); g.stroke(); g.strokeStyle = 'rgba(70,34,10,.4)'; g.lineWidth = 4; [30, 50, 72].forEach((d) => { g.beginPath(); g.moveTo(-300 + d, 36 + d * 0.5); g.quadraticCurveTo(-120, 66 + d * 0.6, 50 - d, 40 + d * 0.5); g.stroke(); });
    g.fillStyle = wd; g.beginPath(); g.roundRect(-660, -26, 330, 60, 28); g.fill(); g.fillStyle = 'rgba(255,214,150,.45)'; g.beginPath(); g.roundRect(-640, -18, 290, 11, 5); g.fill(); g.fillStyle = '#28563f'; g.beginPath(); g.arc(-626, 4, 11, 0, TAU); g.fill(); g.restore();
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
