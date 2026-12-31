import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan dakwat sumi: seikat serai dan cawan teh tanah liat, wap naik berpintal sebagai basuhan dakwat. */
type P = [number, number];
const bez = (a: P, b: P, c: P, d: P, u: number): P => { const v = 1 - u; return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]) as P; };
const paper = (() => { const r = mulberry32(2); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 44, a: r() * TAU, o: 0.03 + r() * 0.07})); })();
const splat = (() => { const r = mulberry32(8); return Array.from({length: 40}, () => { const a = r() * TAU, d = 90 + r() ** 2 * 520; return {x: 980 + Math.cos(a) * d, y: 850 + Math.sin(a) * d * 0.3, r: 1.5 + r() ** 3 * 13, o: 0.15 + r() * 0.5}; }); })();
const HAIR = (() => { const r = mulberry32(6); return Array.from({length: 40}, () => ({o: 0.25 + r() * 0.75, g: r(), e: 0.7 + r() * 0.3, w: 0.6 + r()})); })();

export const F175LemongrassInk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const bg = g.createRadialGradient(900, 480, 100, 960, 540, 1250); bg.addColorStop(0, '#fbf8ef'); bg.addColorStop(0.7, '#f1ebdc'); bg.addColorStop(1, '#ddd2b9'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const q of paper) { g.strokeStyle = `rgba(120,100,60,${q.o})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x + Math.cos(q.a) * q.l, q.y + Math.sin(q.a) * q.l); g.stroke(); }
    // sapuan berus: banyak bulu selari, kering di hujung
    const brush = (a: P, b: P, c: P, d: P, w0: number, w1: number, ink: string, dens = 1, dry = 0.25, seed = 0) => {
      const N = 30, pts = Array.from({length: N + 1}, (_, i) => bez(a, b, c, d, i / N)), nh = Math.max(7, Math.round(((w0 + w1) / 2) * 0.8));
      for (let h = 0; h < nh; h++) { const q = HAIR[(h + seed) % 40], k = (h / (nh - 1)) * 2 - 1, end = 1 - dry * (1 - q.e) * 3 - Math.abs(k) * dry * 0.3; g.strokeStyle = ink; g.globalAlpha = Math.min(1, q.o * dens); g.lineWidth = (Math.max(w0, w1) / nh) * 2.5 * q.w; g.beginPath(); let on = false;
        for (let i = 0; i <= N; i++) { const u = i / N; if (u > end) break; const p = pts[i], n = pts[Math.min(N, i + 1)], m = pts[Math.max(0, i - 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1, w = (w0 + (w1 - w0) * u) * Math.min(1, 0.35 + u * 9) * 0.5; const x = p[0] - ((n[1] - m[1]) / l) * k * w, y = p[1] + ((n[0] - m[0]) / l) * k * w; if (dry > 0.2 && u > 0.55 && ((u * 37 + q.g * 9) % 1) < (u - 0.55) * dry * 1.6) { on = false; continue; } on ? g.lineTo(x, y) : g.moveTo(x, y); on = true; } g.stroke(); }
      g.globalAlpha = 1;
    };
    // gunung jauh
    for (const [y, o, s] of [[560, 0.1, 1], [640, 0.13, 2]] as const) { const m = g.createLinearGradient(0, y - 170, 0, y + 90); m.addColorStop(0, `rgba(70,86,78,${o * 2})`); m.addColorStop(1, 'rgba(70,86,78,0)'); g.fillStyle = m; g.beginPath(); g.moveTo(-20, y + 90); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y - 60 - 80 * Math.sin(x / 260 + s * 2) - 34 * Math.sin(x / 97 + s) - 12 * Math.sin(x / 37)); g.lineTo(W + 20, y + 90); g.fill(); }
    // wap: reben basuhan
    g.lineCap = 'butt';
    for (let k = 0; k < 5; k++) for (let h = 0; h < 26; h++) {
      const q = h / 25 - 0.5; g.beginPath();
      for (let i = 0; i <= 46; i++) { const u = i / 46, amp = 30 + 190 * u, ph = u * 1.35 - t + k * 0.2, x = 1420 + (k - 2) * 26 + Math.sin(TAU * ph) * amp * (0.55 + 0.1 * k) + q * (26 + 150 * u) * (0.35 + 0.65 * Math.abs(Math.cos(TAU * (ph * 0.5 + k * 0.17) * 2 / 2 * 1 + 0))) * 1, y = 690 - u * 760 - q * 18 * Math.cos(TAU * ph);
        if (i % 6 === 0 && i) { g.lineTo(x, y); g.strokeStyle = `rgba(52,64,62,${0.075 * Math.sin(Math.PI * Math.min(1, u * 1.04)) * (1 - u * 0.55) * (0.5 + HAIR[h].o)})`; g.lineWidth = 5 + 9 * u; g.stroke(); g.beginPath(); g.moveTo(x, y); } else i ? g.lineTo(x, y) : g.moveTo(x, y); }
    }
    g.lineCap = 'round'; // bayang tanah
    brush([330, 912], [700, 884], [1200, 930], [1720, 898], 70, 34, '#4a544e', 0.2, 0.5, 3); brush([420, 940], [800, 930], [1200, 960], [1600, 930], 26, 14, '#2a302c', 0.3, 0.5, 9);
    for (const s of splat) { g.globalAlpha = s.o * 0.7; g.fillStyle = '#1e2421'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
    // daun panjang
    for (let i = 0; i < 9; i++) { const s = wave(t, 1, i * 0.09) * 26, y = 742 + (i - 4) * 13; brush([800, y], [1010 - i * 8, y - 90 - i * 18], [330 + i * 30 + 640, 420 - i * 34 + s], [900 + i * 58 + s, 180 + ((i * 97) % 210) + s], 24, 5, i % 3 === 0 ? '#1f2623' : i % 3 === 1 ? '#56704a' : '#7c9566', 0.62, 0.32, i * 5); }
    // batang serai
    const ST = [[0, 0], [1, 44], [2, 86], [3, 20], [4, 64], [5, 104]];
    for (const [i, dy] of ST) { const y0 = 800 + dy, y1 = 700 + dy * 0.72; brush([300 + i * 13, y0 + 30], [480, y0 + 10], [650, y1 + 34], [850 + i * 12, y1], 44, 25, '#dfe3c6', 1, 0, i * 3); brush([300 + i * 13, y0 + 34], [480, y0 + 16], [650, y1 + 40], [850 + i * 12, y1 + 6], 20, 9, '#7c9060', 0.42, 0.1, i * 7); brush([298 + i * 13, y0 + 12], [480, y0 - 8], [650, y1 + 18], [846 + i * 12, y1 - 12], 5, 4, '#1b211e', 0.95, 0.15, i); brush([298 + i * 13, y0 + 52], [480, y0 + 32], [650, y1 + 48], [846 + i * 12, y1 + 14], 7, 4, '#1b211e', 0.95, 0.15, i + 4); g.fillStyle = '#c9b3a8'; g.strokeStyle = '#1b211e'; g.lineWidth = 4; g.beginPath(); g.ellipse(300 + i * 13, y0 + 32, 12, 22, 0.1, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 2; g.beginPath(); g.ellipse(300 + i * 13, y0 + 32, 5, 11, 0.1, 0, TAU); g.stroke(); }
    // tali
    for (let k = 0; k < 5; k++) brush([596 + k * 11, 746 + k * -1], [576 + k * 11, 790], [580 + k * 11, 860], [612 + k * 11, 894 - k * 3], 8, 7, k % 2 ? '#7a2f1c' : '#a5452a', 0.95, 0, k); const sw = wave(t, 2) * 9; brush([636, 760], [700, 690], [760 + sw, 720], [720 + sw, 790], 7, 5, '#a5452a', 0.95, 0, 2); brush([630, 760], [560, 690], [520 + sw, 700], [540 + sw, 770], 7, 5, '#a5452a', 0.95, 0, 6); brush([634, 770], [660, 830], [700 + sw, 860], [742 + sw * 1.5, 930], 6, 3, '#7a2f1c', 0.95, 0.1, 1);
    // cawan
    g.fillStyle = '#4b5049'; g.beginPath(); g.moveTo(1262, 716); g.bezierCurveTo(1268, 850, 1320, 906, 1360, 912); g.lineTo(1480, 912); g.bezierCurveTo(1520, 906, 1572, 850, 1578, 716); g.closePath(); g.fill();
    for (let k = 0; k < 6; k++) brush([1270 + k * 6, 742 + k * 26], [1340, 792 + k * 27], [1500, 792 + k * 27], [1570 - k * 6, 742 + k * 26], 30, 26, k % 2 ? '#20261f' : '#6a7065', 0.42, 0.15, k * 4); brush([1300, 760], [1310, 830], [1330, 870], [1352, 890], 16, 6, '#dfe2d2', 0.5, 0.4, 3);
    g.fillStyle = '#2a2f2a'; g.beginPath(); g.ellipse(1420, 716, 160, 38, 0, 0, TAU); g.fill(); g.fillStyle = '#b9b27a'; g.beginPath(); g.ellipse(1420, 722, 142, 28, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,253,225,.75)'; g.lineWidth = 3; for (let k = 0; k < 2; k++) { const u = (t * 2 + k / 2) % 1; g.globalAlpha = Math.sin(Math.PI * u); g.beginPath(); g.ellipse(1420, 722, 20 + 110 * u, 4 + 21 * u, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
