import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran garis: sekstan pelaut di atas ombak, lengan indeks menyapu arka dan garis cahaya bintang turun ke ufuk. */
const INK = '#1d2a3a', PAP = '#f3ead3';
const PX = 690, PY = 210; // pangsi
const rad = (d: number) => (d * Math.PI) / 180;
const at = (d: number, r: number) => `${(PX + r * Math.sin(rad(d))).toFixed(1)} ${(PY + r * Math.cos(rad(d))).toFixed(1)}`;
const HATCH = (() => { const r = mulberry32(12); return Array.from({length: 44}, (_, i) => ({y: 40 + i * 15, a: r(), b: r(), g: r()})); })();
const seaY = (x: number, r: number, t: number) => { const k = 1, amp = 3 + r * 1.15; return 720 + r * 10 + r * r * 0.14 + amp * (Math.sin(TAU * (x / (640 / k * 1.0) - 1 * t + r * 0.045)) * 0.8 + Math.sin(TAU * (x / 310 + 2 * t + r * 0.07)) * 0.35); };

export const M257SextantEngraving: React.FC = () => {
  const t = useT();
  const sw = 26 * Math.sin(TAU * t - Math.PI / 2), sway = wave(t, 1, 0.1) * 2.2;
  const rows = Array.from({length: 27}, (_, r) => {
    let top = '', bot = '';
    for (let x = -20; x <= W + 20; x += 26) { const y = seaY(x, r, t), sl = seaY(x + 10, r, t) - y, th = Math.min(1.6 + r * 0.17, Math.max(0.6, 1.2 + r * 0.07 + sl * 0.9)); top += `${top ? 'L' : 'M'}${x} ${(y - th).toFixed(1)}`; bot = `L${x} ${(y + th).toFixed(1)}` + bot; }
    return top + bot + 'Z';
  });
  const star = 0.75 + 0.25 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: PAP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.55" cy="0.4" r="0.8"><stop offset="0" stopColor="#fbf5e4" /><stop offset="1" stopColor="#e2d2ad" /></radialGradient>
          <pattern id="h1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="7" height="2.6" fill={INK} /></pattern>
          <pattern id="h2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><rect width="6" height="3.4" fill={INK} /></pattern>
          <pattern id="h3" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="1.6" fill={INK} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        {/* langit garis mendatar terputus mengelilingi bintang */}
        {HATCH.map((h, i) => { const dy = h.y - 190, hole = Math.sqrt(Math.max(0, 150 * 150 - dy * dy)), d = wave(t, 1, h.a) * 14, w = 0.8 + (i / 44) * 1.6; return <g key={i} stroke={INK} strokeWidth={w} opacity={0.62}><path d={`M${40 + h.a * 120} ${h.y}H${230 - hole - 14 + d * 0.3}M${230 + hole + 14 - d * 0.3} ${h.y}H${430 + h.b * 110 + d}`} />{i > 24 && <path d={`M${1180 + h.g * 260 + d} ${h.y}H${1880 - h.a * 160}`} opacity={(i - 24) / 24} />}</g>; })}
        {/* bintang kutub bersinar */}
        <g transform="translate(230 190)">{Array.from({length: 32}, (_, i) => <path key={i} transform={`rotate(${i * 11.25})`} d={`M0 ${-64}V${-(i % 2 ? 96 : 128) * (0.85 + 0.15 * wave(t, 2, i / 8))}`} stroke={INK} strokeWidth={2} />)}
          <g transform={`scale(${0.9 + star * 0.12})`}>{Array.from({length: 8}, (_, i) => { const L = i % 2 ? 34 : 58; return <g key={i} transform={`rotate(${i * 45})`}><path d={`M0 0L9 -13L0 ${-L}Z`} fill={INK} /><path d={`M0 0L-9 -13L0 ${-L}Z`} fill={PAP} stroke={INK} strokeWidth={2} /></g>; })}</g></g>
        {/* laut */}
        <rect y={724} width={W} height={400} fill="#efe4c8" /><path d={`M0 ${716}H${W}`} stroke={INK} strokeWidth={3} />
        {rows.map((d, i) => <path key={i} d={d} fill={INK} />)}
        {/* kapal jauh */}
        <g transform={`translate(1560 ${708 + wave(t, 1) * 4}) rotate(${wave(t, 1, 0.2) * 2}) scale(1.25)`} stroke={INK} strokeWidth={3} strokeLinejoin="round"><path d="M-110 -14C-80 -4 60 -4 128 -34L98 14H-78Z" fill="url(#h2)" /><path d="M-10 -12L22 -190M66 -18L82 -136" /><path d="M-78 -40C-30 -90 10 -150 34 -206C54 -130 50 -80 26 -36C-10 -46 -40 -46 -78 -40Z" fill={PAP} /><path d="M30 -200C54 -130 50 -80 26 -36C10 -40 0 -42 -10 -43C20 -90 32 -140 30 -200Z" fill="url(#h1)" stroke="none" /><path d="M36 -40C62 -76 76 -110 86 -144C102 -100 104 -70 94 -40C74 -46 56 -44 36 -40Z" fill={PAP} /></g>
        {/* sekstan */}
        <g transform={`rotate(${sway} ${PX} 420)`}>
          <path d={`M230 190L${PX} ${PY}L${PX - 178} 470`} fill="none" stroke="#a8402c" strokeWidth={4} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 12} /><path d={`M${PX - 178} 470L${PX + 260} 476`} fill="none" stroke="#a8402c" strokeWidth={4} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 12} />
          {/* rangka */}
          <path fillRule="evenodd" d={`M${at(-36, -26)}L${at(-37, 640)}A640 640 0 0 0 ${at(37, 640)}L${at(36, -26)}ZM${at(-28, 70)}L${at(-31, 540)}A540 540 0 0 0 ${at(31, 540)}L${at(28, 70)}Z`} fill={PAP} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${at(-31, 540)}A540 540 0 0 0 ${at(31, 540)}L${at(32, 566)}A566 566 0 0 1 ${at(-32, 566)}Z`} fill="url(#h1)" /><path d={`M${at(33, 60)}L${at(36.4, 636)}L${at(33, 600)}L${at(30, 80)}Z`} fill="url(#h2)" /><path d={`M${at(-34, 60)}L${at(-31, 540)}L${at(-33, 540)}L${at(-36, 60)}Z`} fill="url(#h1)" />
          {/* kerawang bintang lapan */}
          {[[-15, 400], [15, 400], [0, 240]].map(([d, r], i) => { const [x, y] = at(d, r).split(' ').map(Number); return <g key={i} transform={`translate(${x} ${y})`} fill={PAP} stroke={INK} strokeWidth={5}><circle r={66} /><rect x={-36} y={-36} width={72} height={72} fill="url(#h3)" /><rect x={-36} y={-36} width={72} height={72} transform="rotate(45)" fill="none" /><circle r={17} /></g>; })}
          <path d={`M${at(-31, 470)}L${at(31, 470)}M${at(-29, 320)}L${at(-9, 310)}M${at(29, 320)}L${at(9, 310)}`} stroke={INK} strokeWidth={8} />
          {/* skala */}
          {Array.from({length: 61}, (_, i) => { const d = -33 + i * 1.1; return <path key={i} d={`M${at(d, 628)}L${at(d, i % 5 ? 606 : 588)}`} stroke={INK} strokeWidth={i % 5 ? 2 : 4} />; })}<path d={`M${at(-34, 584)}A584 584 0 0 0 ${at(34, 584)}`} fill="none" stroke={INK} strokeWidth={2.4} />
          {/* teropong dan cermin ufuk */}
          <g transform={`translate(${PX + 210} 474)`}><path d="M-120 -20H70V-28H150V28H70V20H-120Z" fill={PAP} stroke={INK} strokeWidth={5} /><path d="M-116 4H70V18H-116ZM70 8H146V26H70Z" fill="url(#h3)" /><path d="M150 -34H172V34H150Z" fill={INK} /><path d="M-60 20L-80 60M30 20L10 70" stroke={INK} strokeWidth={9} /></g>
          <g transform={`translate(${PX - 178} 470) rotate(-22)`}><rect x={-9} y={-52} width={18} height={104} fill={PAP} stroke={INK} strokeWidth={5} /><rect x={-9} y={0} width={18} height={52} fill="url(#h2)" /></g>
          {/* lengan indeks */}
          <g transform={`rotate(${-sw} ${PX} ${PY})`}><path d={`M${PX - 24} ${PY}L${PX - 15} ${PY + 560}L${PX - 44} ${PY + 584}V${PY + 652}H${PX + 44}V${PY + 584}L${PX + 15} ${PY + 560}L${PX + 24} ${PY}Z`} fill="#e9d9b2" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={`M${PX + 4} ${PY + 40}L${PX + 2} ${PY + 556}H${PX + 13}L${PX + 20} ${PY + 40}Z`} fill="url(#h1)" /><path d={`M${PX - 28} ${PY + 596}H${PX + 28}V${PY + 622}H${PX - 28}Z`} fill={PAP} stroke={INK} strokeWidth={3} /><path d={`M${PX} ${PY + 592}V${PY + 640}`} stroke="#a8402c" strokeWidth={4} /><circle cx={PX} cy={PY + 668} r={19} fill={PAP} stroke={INK} strokeWidth={5} /><path d={`M${PX - 13} ${PY + 662}H${PX + 13}M${PX - 13} ${PY + 672}H${PX + 13}`} stroke={INK} strokeWidth={3} />
            <rect x={PX - 52} y={PY - 11} width={104} height={22} fill={PAP} stroke={INK} strokeWidth={5} transform={`rotate(-18 ${PX} ${PY})`} /><circle cx={PX} cy={PY} r={27} fill={PAP} stroke={INK} strokeWidth={6} /><circle cx={PX} cy={PY} r={9} fill={INK} /></g>
        </g>
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={INK} strokeWidth={4} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={INK} strokeWidth={1.6} />
      </svg>
    </AbsoluteFill>
  );
};
