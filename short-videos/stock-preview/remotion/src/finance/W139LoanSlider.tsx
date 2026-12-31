import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca UI gelap: panel pinjaman; gelangsar ditarik, faedah (merah) menelan pokok (biru), bar tempoh meninggi. */
const r = mulberry32(3), N = 14, X0 = 960, PX = 900;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const DOT = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.5, p: r()}));
const arc = (cx: number, cy: number, R: number, a0: number, a1: number) => { const f = (a: number) => `${cx + Math.sin(a) * R} ${cy - Math.cos(a) * R}`; return `M${f(a0)}A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f(a1)}`; };

export const W139LoanSlider: React.FC = () => {
  const t = (useT() + 0.4) % 1, v = 0.12 + 0.8 * (ss(0.05, 0.3, t) * 0.55 + ss(0.36, 0.52, t) * 0.45) * (1 - ss(0.72, 0.96, t)), grab = Math.max(ss(0.02, 0.06, t) * (1 - ss(0.52, 0.58, t)), ss(0.69, 0.73, t) * (1 - ss(0.96, 0.99, t)));
  const hot = Math.max(0, (v - 0.45) / 0.47), mix = (a: number[], b: number[]) => `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * hot)).join(',')})`, warm = Math.min(1, Math.max(0, (v - 0.12) / 0.33)), HC = hot > 0 ? mix([255, 190, 70], [255, 72, 96]) : `rgb(${Math.round(64 + 191 * warm)},${Math.round(220 - 30 * warm)},${Math.round(200 - 130 * warm)})`;
  const sx = X0 + 60 + v * 680, share = 0.12 + v * 0.62;
  return (
    <AbsoluteFill style={{background: '#0b0f2a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b1" cx=".7" cy=".3" r=".6"><stop offset="0" stopColor={HC} stopOpacity=".42" /><stop offset="1" stopColor={HC} stopOpacity="0" /></radialGradient><radialGradient id="b2" cx=".25" cy=".85" r=".6"><stop offset="0" stopColor="#3f5bff" stopOpacity=".45" /><stop offset="1" stopColor="#3f5bff" stopOpacity="0" /></radialGradient>
          <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".5" stopColor="#fff" stopOpacity=".07" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></linearGradient>
          <linearGradient id="tr" gradientUnits="userSpaceOnUse" x1={X0 + 60} y1="0" x2={X0 + 740} y2="0"><stop offset="0" stopColor="#40dcc8" /><stop offset=".5" stopColor="#ffc64a" /><stop offset="1" stopColor="#ff4860" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa2ff" /><stop offset="1" stopColor="#3f5bff" /></linearGradient><linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a7a" /><stop offset="1" stopColor="#f0355a" /></linearGradient>
          <radialGradient id="kn"><stop offset="0" stopColor={HC} stopOpacity=".7" /><stop offset="1" stopColor={HC} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#0b0f2a" /><rect width={W} height={H} fill="url(#b1)" /><rect width={W} height={H} fill="url(#b2)" />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={260} cy={940} r={150 + i * 110 + wave(t, 1, i * 0.12) * 14} fill="none" stroke="#8aa2ff" strokeWidth={2} opacity={0.16 - i * 0.017} />)}
        {DOT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill="#cfdcff" opacity={0.25 + 0.25 * wave(t, 2, d.p)} />)}
        <rect x={X0 - 40} y={96} width={PX} height={890} rx={56} fill="#03051a" opacity={0.45} transform="translate(18 28)" /><rect x={X0 - 40} y={96} width={PX} height={890} rx={56} fill="#1a2152" opacity={0.75} /><rect x={X0 - 40} y={96} width={PX} height={890} rx={56} fill="url(#pn)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} />
        {/* bar tempoh */}
        <rect x={X0 + 10} y={146} width={490} height={400} rx={34} fill="#0b0f2a" opacity={0.55} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${X0 + 40} ${206 + i * 92}H${X0 + 470}`} stroke="#fff" strokeWidth={2} opacity={0.1} />)}
        {Array.from({length: N}, (_, i) => { const u = i / (N - 1), on = 1, p = (120 - u * 60) * on, q = (18 + v * 250 * Math.pow(u, 1.5) + v * 26) * (1 + 0.03 * wave(t, 3, u)), x = X0 + 44 + i * 30.6, y = 516; return <g key={i}><rect x={x} y={y - p} width={20} height={p} rx={6} fill="url(#bl)" /><rect x={x} y={y - p - q - 5} width={20} height={q} rx={6} fill="url(#rd)" /></g>; })}
        {/* gelang nisbah */}
        <g><path d={arc(X0 + 668, 300, 116, 0, TAU * 0.9999)} stroke="#fff" strokeOpacity={0.09} strokeWidth={40} fill="none" /><path d={arc(X0 + 668, 300, 116, TAU * share + 0.12, TAU - 0.12)} stroke="#6b8cff" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={arc(X0 + 668, 300, 116, 0.12, TAU * share - 0.12)} stroke="#ff4d66" strokeWidth={36 + 6 * hot} fill="none" strokeLinecap="round" />
          <g transform={`translate(${X0 + 668} 300) scale(${1 + hot * 0.12 * (1 + 0.5 * wave(t, 8))})`}><circle r={52} fill={HC} opacity={0.22} />{hot > 0.35 ? <><path d="M0 -30V8" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><circle cy={28} r={8} fill="#fff" /></> : <path d="M-22 2L-6 18L24 -16" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g></g>
        <rect x={X0 + 560} y={466} width={90} height={13} rx={6} fill="#6b8cff" /><rect x={X0 + 560} y={496} width={90 + 120 * v} height={13} rx={6} fill="#ff4d66" />
        {/* gelangsar */}
        <rect x={X0 + 60} y={612} width={150} height={16} rx={8} fill="#fff" opacity={0.75} /><rect x={X0 + 600} y={604} width={140} height={32} rx={16} fill={HC} opacity={0.35} /><rect x={X0 + 622} y={613} width={96} height={14} rx={7} fill="#fff" />
        <rect x={X0 + 60} y={690} width={680} height={22} rx={11} fill="#fff" opacity={0.14} /><rect x={X0 + 60} y={690} width={sx - X0 - 60} height={22} rx={11} fill="url(#tr)" />{Array.from({length: 11}, (_, i) => <rect key={i} x={X0 + 58 + i * 68} y={734} width={4} height={i % 5 ? 12 : 22} rx={2} fill="#fff" opacity={i / 10 < v ? 0.85 : 0.3} />)}
        <circle cx={sx} cy={701} r={92 + grab * 26} fill="url(#kn)" /><circle cx={sx} cy={709} r={39} fill="#03051a" opacity={0.4} /><circle cx={sx} cy={701} r={37 + grab * 6} fill="#fff" /><circle cx={sx} cy={701} r={19} fill={HC} /><circle cx={sx} cy={701} r={43 + grab * 22} fill="none" stroke="#fff" strokeWidth={4} opacity={grab * 0.55} />
        {/* butang */}
        <rect x={X0 + 60} y={820} width={680} height={102} rx={51} fill={HC} /><rect x={X0 + 66} y={826} width={668} height={44} rx={22} fill="#fff" opacity={0.18} /><rect x={X0 + 280} y={862} width={200} height={18} rx={9} fill="#0b0f2a" opacity={0.75} /><path d={`M${X0 + 510 + wave(t, 4) * 7} 853l18 18l-18 18`} stroke="#0b0f2a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
