import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro membran penyahgaraman: air masin bergelora, kristal garam melantun, air bersih menembusi; satu liang merah dipaksa terbuka dan garam bocor. */
const MX = 900, ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const SALT = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({y: 40 + r() * 1000, p: r(), k: 1 + Math.floor(r() * 2), s: 17 + r() * 24, a: r() * 360, d: r() < 0.5 ? 1 : -1, v: r()})); })();
const WAT = (() => { const r = mulberry32(6); return Array.from({length: 84}, () => ({y: Math.floor(r() * 9), p: r(), k: 1 + Math.floor(r() * 3), s: 7 + r() * 13, o: r()})); })();
const LEAK = Array.from({length: 9}, (_, i) => i / 9);
const py = (i: number) => 60 + i * 120;
export const Y376DesalinationMembrane: React.FC = () => {
  const t = useT(), al = ss(0.26, 0.4, t) * (1 - ss(0.72, 0.9, t)), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#0b4f78'); g.addColorStop(0.45, '#1c86ad'); g.addColorStop(0.5, '#6cc7e2'); g.addColorStop(0.75, '#bfeaf5'); g.addColorStop(1, '#e9f9fd'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // kaustik lembut
    for (let i = 0; i < 26; i++) { const y0 = i * 44; c.strokeStyle = `rgba(255,255,255,${0.08 + 0.05 * Math.sin(i * 2 + TAU * t * 2)})`; c.lineWidth = 9 + (i % 4) * 6; c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const y = y0 + 22 * Math.sin((x / W) * TAU * 2 - TAU * t * 2 + i) + 13 * Math.sin((x / W) * TAU * 5 - TAU * t * 3 + i * 1.7); if (x < 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); }
  }, [t]);
  return (
    <AbsoluteFill style={{background: '#1c86ad'}}>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="dr" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#a6e2f7" stopOpacity="0.85" /><stop offset="1" stopColor="#2b93c4" stopOpacity="0.9" /></radialGradient><linearGradient id="mb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9f4f8" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#8fb7c9" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3a2c" stopOpacity="0.85" /><stop offset="1" stopColor="#ff3a2c" stopOpacity="0" /></radialGradient></defs>
        {/* jet pada liang */}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${MX - 90} ${py(i)}H${MX + 420}`} stroke="#fff" strokeWidth={13} strokeDasharray="30 50" strokeDashoffset={-t * 80 * (9 + (i % 3))} strokeLinecap="round" opacity={0.32} />)}
        {/* titis air bersih menembusi */}
        {WAT.map((w, i) => { const k = (t * w.k + w.p) % 1, x = -40 + k * 2020, y = py(w.y), sq = Math.exp(-(((x - MX) / 95) ** 2)), sp = 1 - Math.exp(-(((x - MX) / 330) ** 2)), yy = y + (w.o - 0.5) * 118 * sp + 12 * sp * Math.sin(TAU * (k * 2 + w.o)); return <ellipse key={i} cx={x} cy={yy} rx={w.s * (1 + sq * 0.7)} ry={w.s * (1 - sq * 0.35)} fill="url(#dr)" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />; })}
        {/* membran */}
        <circle cx={MX} cy={py(4)} r={310} fill="url(#rg)" opacity={al * (0.65 + 0.35 * wave(t, 9))} />
        {Array.from({length: 10}, (_, i) => { const near = i === 4 || i === 5, sh = near ? al * 24 * (i === 4 ? -1 : 1) : 0, y0 = i === 0 ? -60 : py(i - 1) + 25, y1 = i === 9 ? 1140 : py(i) - 25, a = i === 5 ? y0 + sh : y0, b = i === 4 ? y1 + sh : y1; return <g key={i}><rect x={MX - 47} y={a + 9} width={110} height={b - a} rx={33} fill="#0b4f78" opacity={0.3} /><rect x={MX - 55} y={a} width={110} height={b - a} rx={33} fill="url(#mb)" stroke={near && al > 0.3 ? '#ff4a3a' : '#5f93ab'} strokeWidth={near ? 5 + 3 * al : 5} />{[0, 1, 2].map((k) => <path key={k} d={`M${MX - 34 + k * 30} ${a + 18}V${b - 18}`} stroke="#7fb0c4" strokeWidth={5} strokeLinecap="round" strokeDasharray="3 12" opacity={0.75} />)}<path d={`M${MX - 42} ${a + 26}V${b - 26}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>; })}
        {/* kristal garam: mendekat lalu melantun */}
        {SALT.map((s, i) => { const k = (t * s.k + s.p) % 1, b = 1 - Math.abs(2 * k - 1), e = b * b * (3 - 2 * b), x = 40 + s.v * 200 + e * (MX - 110 - s.s - 40 - s.v * 200), y = s.y + 70 * s.d * (k - 0.5) * Math.sin(Math.PI * k) * 2 + 14 * wave(t, 2, s.p), hit = Math.exp(-(((k - 0.5) / 0.045) ** 2)); return <g key={i} transform={`translate(${x} ${y}) rotate(${s.a + s.d * 360 * k})`}><path d={`M${-s.s} ${-s.s * 0.45}L0 ${-s.s}L${s.s} ${-s.s * 0.45}V${s.s * 0.55}L0 ${s.s * 1.1}L${-s.s} ${s.s * 0.55}Z`} fill="#dfe9f2" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /><path d={`M0 ${s.s * 0.12}V${s.s * 1.1}L${s.s} ${s.s * 0.55}V${-s.s * 0.45}Z`} fill="#8ea9c2" /><path d={`M0 ${s.s * 0.12}V${s.s * 1.1}L${-s.s} ${s.s * 0.55}V${-s.s * 0.45}Z`} fill="#b9cbdc" />{hit > 0.05 && <circle r={s.s * (1.2 + hit * 0.9)} fill="none" stroke="#fff" strokeWidth={4} opacity={hit} />}</g>; })}
        {/* garam bocor merah */}
        {LEAK.map((p, i) => { const k = (t * 4 + p) % 1, x = MX - 210 + k * 900, d = Math.max(0, k - 0.24), y = py(4) + (i % 3 - 1) * 170 * d + 16 * Math.sin(k * 9 + i), s = 17 + (i % 3) * 5; return <g key={i} transform={`translate(${x} ${y}) rotate(${k * 360 + i * 40})`} opacity={al * Math.sin(Math.PI * k) ** 0.6}><path d={`M${-s} ${-s * 0.45}L0 ${-s}L${s} ${-s * 0.45}V${s * 0.55}L0 ${s * 1.1}L${-s} ${s * 0.55}Z`} fill="#ff6a58" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /><path d={`M0 ${s * 0.12}V${s * 1.1}L${s} ${s * 0.55}V${-s * 0.45}Z`} fill="#c22a1e" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
