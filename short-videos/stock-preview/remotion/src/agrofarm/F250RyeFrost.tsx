import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangkai rai berembun beku: hablur ais tumbuh berselirat pada misai lalu cair, salji halus turun. */
type P = {x: number; y: number; a: number};
const chain = (x: number, y: number, a0: number, n: number, len: number, turn: (s: number) => number): P[] => { const o: P[] = [{x, y, a: a0}]; for (let i = 1; i <= n; i++) { const a = a0 + turn(i / n), q = o[i - 1]; o.push({x: q.x + Math.cos(a) * len / n, y: q.y + Math.sin(a) * len / n, a}); } return o; };
const EARS = [{x: 90, h: 420, b: -0.45, s: 1, p: 0.75, f: 0.9}, {x: 350, h: 560, b: -0.3, s: 1.16, p: 0.05, f: 1}, {x: 650, h: 610, b: 0.32, s: 1.25, p: 0.3, f: 1}, {x: 930, h: 430, b: 0.62, s: 1.02, p: 0.55, f: 0.9}];
const RN = (() => { const r = mulberry32(61); return Array.from({length: 4000}, () => r()); })();

export const F250RyeFrost: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    let k = 0; const R = () => RN[k++ % 4000];
    const line = (x0: number, y0: number, x1: number, y1: number) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    // hablur: jarum bercabang dengan muka terang/gelap
    const crystal = (x: number, y: number, a: number, l: number, gr: number) => { if (gr < 0.02) return; const L = l * gr, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, w = Math.max(1.2, L * 0.16), nx = -Math.sin(a) * w, ny = Math.cos(a) * w, mx = x + Math.cos(a) * L * 0.42, my = y + Math.sin(a) * L * 0.42; g.fillStyle = 'rgba(232,248,255,0.92)'; g.beginPath(); g.moveTo(x, y); g.lineTo(mx + nx, my + ny); g.lineTo(ex, ey); g.closePath(); g.fill(); g.fillStyle = 'rgba(134,186,226,0.85)'; g.beginPath(); g.moveTo(x, y); g.lineTo(mx - nx, my - ny); g.lineTo(ex, ey); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 1.1; line(x, y, ex, ey); if (l > 26) for (const s of [-1, 1]) { g.lineWidth = 1.5; g.strokeStyle = 'rgba(226,244,255,0.9)'; const b = L * 0.42; line(mx, my, mx + Math.cos(a + s * 1.05) * b, my + Math.sin(a + s * 1.05) * b); const qx = x + Math.cos(a) * L * 0.7, qy = y + Math.sin(a) * L * 0.7; line(qx, qy, qx + Math.cos(a + s * 1.05) * b * 0.6, qy + Math.sin(a + s * 1.05) * b * 0.6); } };
    for (const e of EARS) {
      const sw = Math.sin(TAU * (t + e.p)) * 0.05 + Math.sin(TAU * (t * 2 + e.p)) * 0.014, st = chain(e.x, 1130, -Math.PI / 2 - e.b * 0.1, 60, e.h, (s) => e.b * s ** 2.6 + sw * s), S = e.s, tip = st[60];
      // gelombang beku naik dari bawah, kemudian cair
      const grow = (u: number, q: number) => { const c = 0.5 - 0.5 * Math.cos(TAU * (t - 0.14 * u + 0.3)); return Math.max(0.12, Math.min(1, c * 1.3 - q * 0.3)); };
      // batang
      for (const [w, c] of [[11 * S, '#5a5a48'], [7.6 * S, '#a59a6c'], [2.6 * S, '#e9e2bc']] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); st.forEach((p, i) => i ? g.lineTo(p.x - (w < 4 ? 2.4 : 0), p.y) : g.moveTo(p.x, p.y)); g.stroke(); }
      for (let i = 4; i < 56; i++) { const p = st[i]; for (let j = 0; j < 2; j++) { const q = R(), s = R() > 0.5 ? 1 : -1; crystal(p.x + s * 3.6 * S, p.y, p.a + s * (1 + R() * 0.7), 16 + R() * 34, grow(i / 90, q)); } }
      // bulir rai: spikelet berselang + misai panjang
      const EL = 330 * S, ear = chain(tip.x, tip.y, tip.a, 26, EL, (s) => e.b * 0.5 * s + sw * s), jobs: (() => void)[] = [];
      for (let i = 25; i >= 0; i--) for (const s of [-1, 1]) {
        const p = ear[i], u = i / 26, wd = 20 * S * Math.sin(Math.PI * (0.2 + u * 0.72)), a = p.a + s * 0.36, bx = p.x - Math.sin(p.a) * s * wd * 0.55, by = p.y + Math.cos(p.a) * s * wd * 0.55, l = 34 * S;
        const ax = bx + Math.cos(a) * l, ay = by + Math.sin(a) * l, al = (110 + R() * 90) * S * (1 - u * 0.25), aa = p.a + s * (0.2 + R() * 0.34 - u * 0.12) + Math.sin(TAU * (t * 2 + e.p + u * 0.4)) * 0.025, m = chain(ax, ay, aa, 7, al, (q) => -s * 0.12 * q), q0 = R(), cs = Array.from({length: 7}, () => [R(), R(), R()]);
        jobs.push(() => {
          g.strokeStyle = '#8f8760'; g.lineWidth = 3 * S; g.beginPath(); m.forEach((v, j) => j ? g.lineTo(v.x, v.y) : g.moveTo(v.x, v.y)); g.stroke(); g.strokeStyle = 'rgba(236,248,255,0.85)'; g.lineWidth = 1.5 * S; g.beginPath(); m.forEach((v, j) => j ? g.lineTo(v.x - 1, v.y - 1) : g.moveTo(v.x, v.y)); g.stroke();
          m.forEach((v, j) => { if (j) { const c = cs[j - 1]; for (const d of [-1, 1]) crystal(v.x, v.y, v.a + d * (0.9 + c[0] * 0.4), 16 + c[1] * 30, grow(0.6 + u * 0.3 + j * 0.03, (d > 0 ? c[2] : c[0]))); } });
          g.save(); g.translate(bx, by); g.rotate(a); const gd = g.createLinearGradient(0, -12 * S, 0, 12 * S); gd.addColorStop(0, '#e6d9a2'); gd.addColorStop(0.5, '#b7a568'); gd.addColorStop(1, '#6c6448'); g.fillStyle = gd; g.beginPath(); g.moveTo(-6 * S, 0); g.quadraticCurveTo(14 * S, -15 * S, 42 * S, 0); g.quadraticCurveTo(14 * S, 14 * S, -6 * S, 0); g.fill(); g.strokeStyle = 'rgba(74,70,54,0.7)'; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3 * S; g.beginPath(); g.moveTo(2 * S, -5 * S); g.quadraticCurveTo(14 * S, -10 * S, 30 * S, -4 * S); g.stroke(); g.restore();
          const gq = grow(0.6 + u * 0.3, q0); for (let j = 0; j < 4; j++) crystal(bx + Math.cos(a) * (6 + j * 10) * S, by + Math.sin(a) * (6 + j * 10) * S, a + s * (0.9 + cs[j][0] * 0.8), 24 + cs[j][1] * 40, gq * (0.6 + cs[j][2] * 0.4));
        });
      }
      jobs.forEach((j) => j());
    }
    // kilauan
    for (let i = 0; i < 40; i++) { const r = mulberry32(i + 900), x = 60 + r() * 1100, y = 60 + r() * 900, p = Math.max(0, Math.sin(TAU * (t * (1 + (i % 3)) + r()))) ** 12, s = 26 * p; if (s < 1) continue; g.fillStyle = `rgba(255,255,255,${p})`; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fill(); }
    // salji turun
    for (let i = 0; i < 230; i++) { const r = mulberry32(i + 2000), z = r(), n = 1 + Math.floor(z * 3), u = (t * n + r()) % 1, x = r() * (W + 100) - 50 + Math.sin(TAU * (t * n + r())) * (12 + z * 26), y = -30 + u * (H + 60), s = 1.2 + z * z * 7; g.fillStyle = `rgba(255,255,255,${0.9 - z * 0.45})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  }, [t]);
  return (
    <AbsoluteFill style={{background: '#b9d3e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35619a" /><stop offset="0.5" stopColor="#7fa9d2" /><stop offset="0.68" stopColor="#f6dccb" /><stop offset="0.78" stopColor="#dbe8f2" /><stop offset="1" stopColor="#8fb0d0" /></linearGradient>
          <radialGradient id="sn"><stop offset="0" stopColor="#fff6e2" stopOpacity="1" /><stop offset="0.12" stopColor="#ffe6c4" stopOpacity="0.85" /><stop offset="0.45" stopColor="#ffcfa6" stopOpacity="0.3" /><stop offset="1" stopColor="#ffcfa6" stopOpacity="0" /></radialGradient>
          <filter id="bl" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1360} cy={640} r={620 + wave(t, 1) * 16} fill="url(#sn)" />
        <g filter="url(#bl)"><path d="M0 730C300 690 560 726 860 704C1200 680 1560 730 1920 700V1080H0Z" fill="#e6eff7" />{Array.from({length: 30}, (_, i) => { const r = mulberry32(i + 7), x = i * 66 + r() * 30, h = 60 + r() * 90; return <path key={i} d={`M${x} 712L${x - 24} 716L${x} ${712 - h}L${x + 24} 716Z`} fill="#8fabc8" opacity={0.8} />; })}
          {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 70), x = i * 43 + r() * 20, h = 200 + r() * 190, b = (r() - 0.5) * 120 + wave(t, 1, r() * 0.3 - x / 3000) * 14; return <g key={i}><path d={`M${x} 1090Q${x} ${1090 - h * 0.6} ${x + b} ${1090 - h}`} stroke="#9fb0ba" strokeWidth={8} fill="none" /><ellipse cx={x + b * 1.1} cy={1090 - h - 24} rx={13} ry={46} fill="#cfd9dc" transform={`rotate(${b * 0.3} ${x + b} ${1090 - h})`} /></g>; })}</g>
        {Array.from({length: 24}, (_, i) => { const r = mulberry32(i + 200); return <circle key={i} cx={r() * W + wave(t, 1, r()) * 20} cy={r() * H + wave(t, 1, r()) * 16} r={16 + r() * 54} fill="#fff" opacity={0.08 + r() * 0.12} />; })}
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
