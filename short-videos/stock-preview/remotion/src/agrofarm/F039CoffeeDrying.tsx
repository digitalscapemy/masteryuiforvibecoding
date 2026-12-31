import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Biji kopi atas para jemur, top-down: penggaruk kayu ke kanan membuat alur lurus, kembali ke kiri membuat alur beralun. */
const X0 = 70, X1 = 1850, Y0 = 70, Y1 = 1010, TEETH = 7, RAKE = 560, RY = 540, PITCH = RAKE / TEETH;
const ease = (u: number) => u * u * (3 - 2 * u);
type B = {x: number; y: number; a: number; s: number; c: number; h: number; f: boolean};
const BEANS: B[] = (() => { const r = mulberry32(39), o: B[] = []; const n = 9200; for (let i = 0; i < n; i++) o.push({x: X0 + r() * (X1 - X0), y: Y0 + r() * (Y1 - Y0), a: r() * TAU, s: 0.86 + r() * 0.34, c: r(), h: r(), f: r() > 0.42}); return o.sort((a, b) => a.h - b.h); })();
const RAKED = (y: number) => Math.min(1, Math.max(0, (RAKE / 2 + 24 - Math.abs(y - RY)) / 40));
/** Fasa alur: 0 lembah pada gigi. */
const groove = (x: number, y: number, st: 0 | 1) => { const yy = y - RY - (st ? 26 * Math.sin((TAU * x) / 445) : 0); return yy / PITCH + 0.5; };

export const F039CoffeeDrying: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  const u = t < 0.5 ? ease(t * 2) : 1 - ease(t * 2 - 1), back = t >= 0.5, rx = X0 + 90 + (X1 - X0 - 180) * u, ry = RY + (back ? 26 * Math.sin((TAU * rx) / 445) * Math.sin(Math.PI * Math.min(1, (1 - u) * 6, 1)) ** 0 : 0);
  const mixEnd = (() => { const k = Math.min(1, Math.max(0, t < 0.5 ? t / 0.05 : (t - 0.5) / 0.05)); return back ? k * (1 - Math.max(0, (t - 0.95) / 0.05)) : 0; })();
  const rakeY = RY + 26 * Math.sin((TAU * rx) / 445) * mixEnd; void ry;
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d'); if (!c) return; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H);
    // jejaring para
    c.fillStyle = '#b99468'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0); c.strokeStyle = 'rgba(80,50,28,.5)'; c.lineWidth = 1.6; c.beginPath(); for (let x = X0; x < X1; x += 13) { c.moveTo(x, Y0); c.lineTo(x, Y1); } for (let y = Y0; y < Y1; y += 13) { c.moveTo(X0, y); c.lineTo(X1, y); } c.stroke();
    const st = (b: B): [number, number, number] => {
      // sebelum/selepas garu: keadaan 1 (beralun) atau 0 (lurus), dengan peralihan di sekeliling kepala garu
      const d = back ? rx - b.x : rx - b.x, k = Math.min(1, Math.max(0, (d + 26) / 52)), w0 = k, ed = RAKED(b.y); // w0 1 = kiri kepala garu
      const f = (s: 0 | 1) => { const g = groove(b.x, b.y, s), fr = g - Math.floor(g), q = (fr - 0.5) * 2, push = Math.sign(q) * (1 - Math.abs(q)) ** 1.6 * 0; void push; const out = Math.sign(q) * (Math.abs(q) ** 0.5 - Math.abs(q)) * PITCH * 0.5; return [out, Math.abs(q) ** 0.5]; };
      // kiri = lurus (0) semasa ke kanan; kiri = beralun? semasa balik, kanan = beralun
      const A = f(0), Bq = f(1), wS = w0; // kiri sentiasa keadaan lurus, kanan keadaan beralun
      const nearEnd = 1; void nearEnd;
      const dy = (A[0] * wS + Bq[0] * (1 - wS)) * ed, ht = (A[1] * wS + Bq[1] * (1 - wS)) * ed + (1 - ed) * 0.72;
      return [b.x + 9 * Math.exp(-(((b.x - rx) / 40) ** 2)) * Math.sin(TAU * t) * ed, b.y + dy, ht]; };
    for (const b of BEANS) { const [x, y, ht] = st(b), agit = Math.exp(-(((x - rx) / 34) ** 2)) * RAKED(b.y), a = b.a + agit * 1.6, L = 13.5 * b.s, w = 9.2 * b.s, lit = 0.5 + 0.62 * ht;
      const base = b.c > 0.8 ? [150, 96, 56] : b.c > 0.4 ? [116, 68, 38] : [92, 52, 30], col = (m: number) => `rgb(${base.map((v) => Math.min(255, Math.round(v * m))).join(',')})`;
      c.save(); c.translate(x, y); c.fillStyle = 'rgba(28,12,4,.5)'; c.beginPath(); c.ellipse(2.4 + 2 * ht, 3.4 + 2 * ht, L, w, a, 0, TAU); c.fill(); c.rotate(a); c.fillStyle = col(lit * 0.9); c.beginPath(); c.ellipse(0, 0, L, w, 0, 0, TAU); c.fill();
      const la = Math.atan2(-0.75, -0.65) - a; c.fillStyle = col(lit * 1.5); c.beginPath(); c.ellipse(Math.cos(la) * 2.6, Math.sin(la) * 2.2, L * 0.7, w * 0.62, 0, 0, TAU); c.fill();
      if (b.f) { c.strokeStyle = 'rgba(38,16,6,.9)'; c.lineWidth = 1.9; c.beginPath(); c.moveTo(-L * 0.86, 0.6); c.bezierCurveTo(-L * 0.3, -3.4, L * 0.3, 3.4, L * 0.86, -0.6); c.stroke(); } c.restore(); }
  }, [t]);
  return (
    <AbsoluteFill style={{background: '#5f7a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><rect width={W} height={H} fill="#5f7a3c" /></svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="f39h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3b57c" /><stop offset="0.5" stopColor="#bd8449" /><stop offset="1" stopColor="#7c5026" /></linearGradient>
          <linearGradient id="f39v"><stop offset="0" stopColor="#e3b57c" /><stop offset="0.5" stopColor="#bd8449" /><stop offset="1" stopColor="#7c5026" /></linearGradient>
          <linearGradient id="f39l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.34" /><stop offset="0.5" stopColor="#fff0c0" stopOpacity="0" /><stop offset="1" stopColor="#1c0c04" stopOpacity="0.45" /></linearGradient>
        </defs>
        {/* bingkai kayu */}
        <path d={`M${X0} ${Y0}H${X1}V${Y0 + 26}H${X0 + 26}V${Y1}H${X0}Z`} fill="#1c0c04" opacity={0.4} />
        <rect x={0} y={0} width={W} height={Y0} fill="url(#f39h)" /><rect x={0} y={Y1} width={W} height={H - Y1} fill="url(#f39h)" /><rect x={0} y={Y0 - 4} width={X0} height={Y1 - Y0 + 8} fill="url(#f39v)" /><rect x={X1} y={Y0 - 4} width={W - X1} height={Y1 - Y0 + 8} fill="url(#f39v)" />
        {[18, 40, 56].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 6 + i * 4} 1300 ${y + 6} ${W} ${y}M0 ${1010 + y}C600 ${1016 + y} 1200 ${1004 + y} ${W} ${1012 + y}`} stroke="#6b431e" strokeWidth={2.600} fill="none" opacity={0.6} />)}{[[34, 34], [1886, 34], [34, 1046], [1886, 1046]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#4c4038" /><circle cx={x - 2} cy={y - 3} r={5} fill="#c9bcae" /></g>)}
        {/* penggaruk */}
        <g transform={`translate(${rx + 26} ${rakeY + 34})`} opacity={0.4}><rect x={-26} y={-RAKE / 2 - 20} width={52} height={RAKE + 40} rx={14} fill="#1c0c04" /><rect x={-2300} y={-17} width={2300} height={34} fill="#1c0c04" /></g>
        <g transform={`translate(${rx} ${rakeY})`}><rect x={-2300} y={-17} width={2300} height={34} rx={15} fill="url(#f39h)" /><path d="M-2300 -7H-20" stroke="#ffe6b8" strokeWidth={4} opacity={0.6} />
          {Array.from({length: TEETH}, (_, i) => { const y = -RAKE / 2 + (i + 0.5) * PITCH; return <path key={i} d={`M-14 ${y - 17}H36L48 ${y}L36 ${y + 17}H-14Z`} fill="#8a5a2c" stroke="#4e2f14" strokeWidth={3} />; })}
          <rect x={-28} y={-RAKE / 2 - 20} width={48} height={RAKE + 40} rx={13} fill="url(#f39v)" stroke="#5e3a1a" strokeWidth={2.500} /><path d={`M-16 ${-RAKE / 2 - 4}V${RAKE / 2 + 4}`} stroke="#ffe6b8" strokeWidth={5} opacity={0.6} strokeLinecap="round" /><path d="M-60 -26L-24 -70M-60 26L-24 70" stroke="#a56f38" strokeWidth={15} strokeLinecap="round" /><circle r={9} cx={-4} fill="#4c4038" /><circle r={4} cx={-6} cy={-2} fill="#d8ccbf" /></g>
        <rect width={W} height={H} fill="url(#f39l)" />
        {/* bayang daun di sudut */}
      </svg>
    </AbsoluteFill>
  );
};
