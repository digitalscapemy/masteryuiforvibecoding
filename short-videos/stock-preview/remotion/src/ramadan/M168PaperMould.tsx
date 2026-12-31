import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kertas buatan tangan, cat air: acuan diangkat dari tab bubur kertas, air berjurai dan kelopak bunga tertanam. */
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const blob = (seed: number, rx: number, ry: number, j = 0.16) => { const r = mulberry32(seed), n = 14, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 + (r() - 0.5) * 2 * j; return [Math.cos(a) * rx * q, Math.sin(a) * ry * q]; }); let d = ''; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; } return d + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
const WASH = (() => { const r = mulberry32(61); return Array.from({length: 26}, (_, i) => ({x: r() * W, y: r() * 620, d: blob(100 + i, 160 + r() * 280, 70 + r() * 130), c: ['#a9cfe0', '#cfe3e2', '#f3dcc0', '#bcd9ea', '#e9d3dc'][i % 5], o: 0.14 + r() * 0.2})); })();
const PET = (() => { const r = mulberry32(12); return Array.from({length: 24}, (_, i) => ({x: 40 + r() * 720, y: 30 + r() * 250, a: r() * 360, s: 0.7 + r() * 0.8, c: ['#d9667c', '#e8a0a8', '#6f9a58', '#e6b450', '#8fb36c'][i % 5]})); })();
const FIB = (() => { const r = mulberry32(13); return Array.from({length: 110}, () => ({x: r() * 800, y: r() * 310, a: r() * 360, l: 10 + r() * 34, o: 0.12 + r() * 0.25})); })();
const BL = (() => { const r = mulberry32(14); return Array.from({length: 34}, (_, i) => ({x: 340 + r() * 1300, y: 760 + r() * 230, d: blob(300 + i, 50 + r() * 140, 8 + r() * 14), p: r(), o: 0.14 + r() * 0.25})); })();
const DR = Array.from({length: 27}, (_, i) => ({x: 26 + i * 29.5, k: 3 + (i * 7) % 3, p: (i * 0.387) % 1, w: 3 + (i * 5) % 5}));

export const M168PaperMould: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.4) % 1, up = sm(t / 0.3) * (1 - sm((t - 0.74) / 0.26)), y = 700 - up * 480, tilt = wave(t0, 2) * 1.6 * up, flow = up * (0.35 + 0.65 * (1 - sm((t - 0.3) / 0.5)));
  const X0 = 560, SURF = 742;
  return (
    <AbsoluteFill style={{background: '#fbf6ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98a5c" /><stop offset="0.5" stopColor="#8f6238" /><stop offset="1" stopColor="#5d3c20" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe6ea" /><stop offset="1" stopColor="#6fa6bd" /></linearGradient>
          <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcae78" /><stop offset="1" stopColor="#9a6636" /></linearGradient>
          <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#efe5cf" /></linearGradient>
          <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9cc7d8" stopOpacity="0.85" /><stop offset="1" stopColor="#cfe8ee" stopOpacity="0.35" /></linearGradient>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.9" fill="#7a6a50" opacity="0.13" /><circle cx="5.5" cy="5" r="0.7" fill="#fff" opacity="0.5" /></pattern>
          <clipPath id="ab"><rect width={W} height={SURF + 14} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#fbf6ea" />
        {WASH.map((w, i) => <g key={i} transform={`translate(${w.x + wave(t0, 1, i / 26) * 10} ${w.y})`}><path d={w.d} fill={w.c} opacity={w.o} /><path d={w.d} fill="none" stroke={w.c} strokeWidth={5} opacity={w.o * 0.8} /></g>)}
        {/* kertas dijemur pada tali */}
        <path d="M-20 150C500 214 1300 214 1940 130" stroke="#8a6a48" strokeWidth={4} fill="none" opacity={0.7} />
        {[120, 330].map((x, i) => <g key={x} transform={`translate(${x} ${168 + i * 17}) rotate(${wave(t0, 1, i * 0.2) * 2.2})`}><path d="M0 0H160L166 214L-4 208Z" fill="#fffdf6" stroke="#d5c6a6" strokeWidth={2.5} /><path d="M10 120H156L166 214L-4 208Z" fill="#bcd9ea" opacity={0.22} />{[18, 134].map((q) => <rect key={q} x={q} y={-14} width={12} height={34} rx={3} fill="#c99258" />)}</g>)}
        {/* tab */}
        <path d={`M250 ${SURF}H1670L1610 1090H310Z`} fill="url(#tb)" /><ellipse cx={960} cy={SURF} rx={710} ry={92} fill="#7a5330" /><ellipse cx={960} cy={SURF + 6} rx={676} ry={78} fill="url(#wa)" />
        {[360, 560, 780, 1000, 1220, 1430, 1600].map((x, i) => <path key={x} d={`M${x} ${SURF + 60 + (i === 0 || i === 6 ? -30 : 10)}L${960 + (x - 960) * 0.92} 1090`} stroke="#4a2f18" strokeWidth={4} opacity={0.4} />)}
        <path d="M282 900C600 985 1320 985 1638 900" stroke="#59636a" strokeWidth={20} fill="none" opacity={0.75} /><path d="M282 894C600 979 1320 979 1638 894" stroke="#c3ccd0" strokeWidth={5} fill="none" opacity={0.7} />
        {BL.filter((b) => b.y < 815).map((b, i) => <path key={i} transform={`translate(${b.x + wave(t0, 1, b.p) * 26} ${b.y - 14})`} d={b.d} fill={i % 2 ? '#fff' : '#8fc0d2'} opacity={b.o} />)}
        {[0, 1, 2].map((i) => { const p = (t0 * 3 + i / 3) % 1; return <ellipse key={i} cx={960} cy={SURF + 8} rx={420 + p * 230} ry={40 + p * 36} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6 * Math.sin(Math.PI * p)} />; })}
        {/* acuan */}
        <g clipPath="url(#ab)">
          {DR.map((d, i) => { const by = y + 350 + Math.abs(tilt) * 2; return by < SURF ? <g key={i} opacity={flow > 0.03 ? 1 : 0}><path d={`M${X0 + d.x - d.w * flow} ${by}Q${X0 + d.x - d.w * 0.4 * flow + wave(t0, d.k, d.p) * 3} ${(by + SURF) / 2} ${X0 + d.x - 1.5} ${SURF + 8}H${X0 + d.x + 1.5}Q${X0 + d.x + d.w * 0.4 * flow} ${(by + SURF) / 2} ${X0 + d.x + d.w * flow} ${by}Z`} fill="url(#dp)" opacity={Math.min(1, flow * 1.5)} />{(() => { const p = (t0 * d.k * 2 + d.p) % 1; return <ellipse cx={X0 + d.x} cy={by + p * p * (SURF - by)} rx={4.6} ry={8} fill="#8dbdd0" opacity={0.85} />; })()}</g> : null; })}
          <g transform={`translate(${X0} ${y}) rotate(${tilt} 400 170)`}>
            <path d="M-34 -34H834V350H-34Z" fill="#3b2a18" opacity={0.18} transform="translate(12 16)" />
            <path d="M0 0H800V316H0Z" fill="#a7b39c" />{Array.from({length: 54}, (_, i) => <path key={i} d={`M${i * 15} 0V316`} stroke="#66705d" strokeWidth={2} opacity={0.6} />)}
            <path d="M8 10C200 2 600 14 792 6C798 100 788 220 794 306C600 312 220 300 6 308C12 200 2 100 8 10Z" fill="url(#pp)" opacity={0.95} />
            {FIB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} ${f.l * 0.3} ${f.l} 0`} stroke="#a89468" strokeWidth={1.8} opacity={f.o} fill="none" />)}
            {PET.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`}><path d="M0 0C-16 -12 -16 -34 0 -46C16 -34 16 -12 0 0Z" fill={p.c} opacity={0.6} /><path d="M0 -2V-38" stroke={p.c} strokeWidth={2.5} opacity={0.7} /></g>)}
            <path d="M20 40C240 10 420 120 780 60V20H20Z" fill="#a9cfe0" opacity={0.2 + 0.25 * flow} />
            <path d="M-36 -36H836V352H-36ZM2 2V314H798V2Z" fillRule="evenodd" fill="url(#fr)" stroke="#6d4522" strokeWidth={3} />
            <path d="M-24 -22H824" stroke="#ffe7c0" strokeWidth={6} opacity={0.7} strokeLinecap="round" />{[[-17, -17], [817, -17], [-17, 333], [817, 333]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#6d4522" />)}
          </g>
        </g>
        {/* bibir tab hadapan + air di hadapan acuan */}
        <path d={`M284 ${SURF + 8}A676 78 0 0 0 1636 ${SURF + 8}L1670 ${SURF}A710 92 0 0 1 250 ${SURF}Z`} fill="#c99a68" /><path d={`M250 ${SURF}A710 92 0 0 0 1670 ${SURF}`} stroke="#5d3c20" strokeWidth={3} fill="none" opacity={0.6} />
        <path d={`M300 ${SURF + 18}C600 ${SURF + 2 + wave(t0, 1) * 6} 1300 ${SURF + 2 - wave(t0, 1) * 6} 1620 ${SURF + 18}A676 78 0 0 1 300 ${SURF + 18}Z`} fill="#9fcbd9" opacity={0.86} />
        {BL.filter((b) => b.y > 900).map((b, i) => <path key={i} transform={`translate(${Math.max(560, Math.min(1360, b.x)) + wave(t0, 1, b.p) * 26} ${SURF + 40})`} d={b.d} fill="#fff" opacity={b.o} />)}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
