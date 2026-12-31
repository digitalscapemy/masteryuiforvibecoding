import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Selimut kait: bulan sabit mustard di atas navy, jahitan V beralun seperti kain ditiup, bebola benang bergolek. */
const SX = 25, SY = 20, NX = 80, NY = 60;
const R = (() => { const r = mulberry32(5); return Array.from({length: NX * NY}, () => r()); })();
const STARS = [[53, 9], [66, 17], [57, 25], [71, 34], [50, 40], [63, 47], [8, 7], [6, 46], [74, 7]];
const col = (i: number, j: number) => {
  const x = i * SX, y = j * SY, d1 = Math.hypot(x - 640, y - 510), d2 = Math.hypot(x - 780, y - 430);
  if (d1 < 380 && d2 > 312) return 1;
  for (const [a, b] of STARS) { const u = Math.abs(i - a), v = Math.abs(j - b); if (u + v * 0.8 < 1.7 || (u === 0 && v < 4) || (v === 0 && u < 3)) return 2; }
  if (j < 2 || j > 51) return Math.floor((i + (j % 2)) / 2) % 2 ? 3 : 4;
  return 0;
};
const MAP = Array.from({length: NX * NY}, (_, n) => col(n % NX, Math.floor(n / NX)));
const C = [[30, 48, 92], [232, 172, 52], [250, 236, 208], [188, 74, 62], [250, 236, 208]];

const Knit: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#0f1a38'; g.fillRect(0, 0, W, H);
    const hgt = (x: number, y: number) => 0.55 * Math.sin(TAU * (x / 1150 + y / 1500 - t * 2)) + 0.3 * Math.sin(TAU * (x / 560 - y / 900 + t)) + 0.15 * Math.sin(TAU * (y / 420 + t * 2));
    for (let j = NY - 1; j >= 0; j--) for (let i = -1; i < NX; i++) {
      const n = j * NX + Math.max(0, i), x0 = i * SX + 12, y0 = j * SY - 20, h = hgt(x0, y0), dx = (hgt(x0 + 24, y0) - h) * 3.2, dy = (hgt(x0, y0 + 24) - h) * 3.2;
      const x = x0 + dx * -14 + h * 9, y = y0 + h * 15 + dy * -10, c = C[MAP[n]], r = R[n], l = Math.max(0.6, Math.min(1.16, 0.95 - dx * 0.62 - dy * 0.5 + (r - 0.5) * 0.12)), s = 1 + h * 0.05;
      const f = (k: number, a: number) => `rgba(${c.map((v) => Math.min(255, Math.round(v * l * k + (k > 1.2 ? 26 : 0)))).join(',')},${a})`;
      for (const m of [-1, 1]) { // dua kaki huruf V
        g.save(); g.translate(x + m * 6.3 * s, y + 10); g.rotate(m * -0.5); g.scale(s, s);
        g.fillStyle = f(0.42, 1); g.beginPath(); g.ellipse(0.8, 2.4, 6.6, 14, 0, 0, TAU); g.fill();
        g.fillStyle = f(1, 1); g.beginPath(); g.ellipse(0, 0, 5.9, 13.2, 0, 0, TAU); g.fill();
        g.strokeStyle = f(1.3, 0.6); g.lineWidth = 1.7; g.beginPath(); g.moveTo(-2.6, -9); g.quadraticCurveTo(-4.4, 0, -1.4, 9); g.stroke();
        g.strokeStyle = f(0.62, 0.6); g.lineWidth = 1.2; g.beginPath(); g.moveTo(-3.4, 6); g.lineTo(3.8, 0.5); g.moveTo(-4, 0); g.lineTo(3.2, -6); g.stroke();
        if (r > 0.72) { g.strokeStyle = f(1.35, 0.42); g.lineWidth = 0.9; g.beginPath(); g.moveTo(3 * m, -8); g.quadraticCurveTo(12 * m, -14 + r * 6, 15 * m, -6 - r * 8); g.stroke(); }
        g.restore();
      }
    }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};

export const M046KnitMoon: React.FC = () => {
  const t = useT(), roll = wave(t, 1), bx = 1560 + roll * 110, by = 800, rr = 150, ang = ((roll * 110) / rr) * 57.3;
  // benang dari kain ke bebola
  return (
    <AbsoluteFill style={{background: '#0f1a38'}}>
      <Knit t={t} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="bl" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1c02" stopOpacity="0.75" /></radialGradient>
          <radialGradient id="sd"><stop offset="0" stopColor="#040816" stopOpacity="0.75" /><stop offset="1" stopColor="#040816" stopOpacity="0" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7dcb0" /><stop offset="0.5" stopColor="#c98f55" /><stop offset="1" stopColor="#6e4220" /></linearGradient>
          <radialGradient id="vg" cx="0.45" cy="0.42" r="0.8"><stop offset="0.55" stopColor="#050a1c" stopOpacity="0" /><stop offset="1" stopColor="#050a1c" stopOpacity="0.55" /></radialGradient>
        </defs>
        {/* jarum kait */}
        {[[1210, 1010, -22, 0], [1240, 940, -31, 0.1]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y + 7 * wave(t, 2, p)}) rotate(${a + 1.6 * wave(t, 2, p + 0.2)})`}><rect x={6} y={16} width={700} height={20} rx={10} fill="url(#sd)" opacity={0.9} /><path d="M0 0L40 -10H690V10H40Z" fill="url(#nd)" /><circle cx={702} r={25} fill={i ? '#bc4a3e' : '#2f9c95'} /><circle cx={694} cy={-8} r={7} fill="#fff" opacity={0.6} /></g>)}
        <ellipse cx={bx + 26} cy={by + 130} rx={200} ry={62} fill="url(#sd)" />
        {[1, 0].map((k) => <path key={k} d={`M${bx - 40} ${by + 138}C${bx - 170} ${by + 200} ${1240} ${by + 150 + 14 * wave(t, 2)} ${1150} ${by + 40 + 12 * wave(t, 2, 0.2)}C1060 ${by - 80} 1040 ${by - 170} 940 ${by - 128}`} stroke={k ? '#040816' : '#e8ac34'} strokeWidth={k ? 15 : 13} fill="none" strokeLinecap="round" opacity={k ? 0.5 : 1} transform={k ? 'translate(5 9)' : ''} />)}
        <path d={`M${bx - 40} ${by + 138}C${bx - 170} ${by + 200} ${1240} ${by + 150 + 14 * wave(t, 2)} ${1150} ${by + 40 + 12 * wave(t, 2, 0.2)}C1060 ${by - 80} 1040 ${by - 170} 940 ${by - 128}`} stroke="#a8721a" strokeWidth={10} fill="none" strokeDasharray="4 11" opacity={0.6} />
        <g transform={`translate(${bx} ${by})`}><circle r={rr} fill="#c98a1e" /><g transform={`rotate(${ang})`}>
          {[0, 62, 124].map((a, q) => <g key={a} transform={`rotate(${a})`}>{Array.from({length: q ? 9 : 17}, (_, i) => { const v = q ? -0.55 + i * 0.137 : -0.94 + i * 0.1175, h = Math.sqrt(1 - v * v) * rr, y = v * rr, k = q ? 0.74 : 1; return <g key={i}><path d={`M${-h * k} ${y}Q0 ${y + (q ? 30 : 46)} ${h * k} ${y}`} stroke="#7d5210" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${-h * k} ${y - 2}Q0 ${y + (q ? 28 : 44)} ${h * k} ${y - 2}`} stroke={i % 2 ? '#f2bd4e' : '#e3a531'} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M${-h * k} ${y - 4}Q0 ${y + (q ? 26 : 42)} ${h * k} ${y - 4}`} stroke="#fff0bd" strokeWidth={2.4} fill="none" strokeDasharray="7 9" opacity={0.6} /></g>; })}</g>)}
        </g><circle r={rr + 2} fill="url(#bl)" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
