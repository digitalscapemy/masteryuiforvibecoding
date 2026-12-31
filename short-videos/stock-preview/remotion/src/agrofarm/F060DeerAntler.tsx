import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rusa ternak pandang depan, line art tembaga: tanduk bercabang tumbuh dan surut seperti musim, tunas daun di hujungnya. */
const LN = '#7c4a2d', CU = '#b87343';
type B = {d: string; s: number; e: number; w: number; tip: [number, number]};
/** Cabang tanduk kanan (dicermin ke kiri); s..e = selang tumbuh 0..1. */
const ANT: B[] = [
  {d: 'M58 -196C84 -250 150 -270 214 -300C300 -340 340 -410 330 -500C326 -548 300 -590 268 -620', s: 0, e: 0.72, w: 17, tip: [268, -620]},
  {d: 'M88 -236C70 -290 84 -340 62 -392', s: 0.14, e: 0.44, w: 12, tip: [62, -392]},
  {d: 'M176 -284C190 -340 178 -388 196 -440', s: 0.26, e: 0.58, w: 11, tip: [196, -440]},
  {d: 'M286 -350C340 -366 392 -400 420 -456', s: 0.4, e: 0.72, w: 11, tip: [420, -456]},
  {d: 'M330 -470C370 -500 396 -540 398 -590', s: 0.54, e: 0.84, w: 9, tip: [398, -590]},
  {d: 'M318 -560C300 -610 316 -650 340 -690', s: 0.62, e: 0.94, w: 8, tip: [340, -690]},
  {d: 'M268 -620C240 -650 226 -680 224 -716', s: 0.72, e: 1, w: 7, tip: [224, -716]},
];
const r = mulberry32(60);
const FUR = Array.from({length: 150}, () => { const y = -150 + r() * 560, w = y < 40 ? 86 : 60 + y * 0.32; return {x: (r() * 2 - 1) * w, y, l: 12 + r() * 20}; });
const HERB = Array.from({length: 34}, (_, i) => ({x: 40 + i * 57 + r() * 30, h: 90 + r() * 170, k: i % 4, ph: r(), s: 0.7 + r() * 0.5})).filter((h) => h.x < 640 || h.x > 1280);

export const F060DeerAntler: React.FC = () => {
  const t = useT(), g0 = 0.5 - 0.5 * Math.cos(TAU * t), grow = Math.min(1, g0 * 1.08), ear = wave(t, 4) * Math.max(0, wave(t, 1, 0.2)) * 12, nod = wave(t, 1, 0.1) * 1.6;
  const u = (b: B) => { const v = Math.max(0, Math.min(1, (grow - b.s) / (b.e - b.s))); return v * v * (3 - 2 * v); };
  const blink = 1 - Math.pow(Math.max(0, wave(t, 3, 0.05)), 50) * 0.92;
  return (
    <AbsoluteFill style={{background: '#dfe5d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#f5f4e6" /><stop offset="0.55" stopColor="#dde4d0" /><stop offset="1" stopColor="#b3c2a9" /></radialGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9c39c" /><stop offset="0.5" stopColor="#f0d6b6" /><stop offset="1" stopColor="#d9a97c" /></linearGradient>
          <linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cf9b6d" /><stop offset="1" stopColor="#e7caa4" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={960} cy={470} r={418} fill="none" stroke={CU} strokeWidth={2} opacity={0.45} /><circle cx={960} cy={470} r={434} fill="none" stroke={CU} strokeWidth={7} strokeDasharray={`2 ${(TAU * 434) / 72 - 2}`} opacity={0.5} transform={`rotate(${t * 60} 960 470)`} />
        {[0, 1, 2].map((k) => <path key={k} d={`M0 ${860 + k * 50}C300 ${800 + k * 54 + wave(t, 1, k * 0.2) * 8} 560 ${900 + k * 40} 960 ${870 + k * 50}C1360 ${840 + k * 50} 1620 ${820 + k * 60 + wave(t, 1, k * 0.2 + 0.4) * 8} 1920 ${870 + k * 44}`} stroke="#8fa383" strokeWidth={3} fill="none" opacity={0.55} />)}
        {HERB.map((h, i) => { const s = wave(t, 2, -h.x / 1500 + h.ph * 0.1) * 12; return <g key={i} stroke="#5f7d57" strokeWidth={3.4} fill="none" strokeLinecap="round" transform={`translate(${h.x} 1086)`}><path d={`M0 0Q0 ${-h.h * 0.5} ${s} ${-h.h}`} />{h.k === 0 && [0.3, 0.45, 0.6, 0.75, 0.9].map((q) => <path key={q} d={`M${s * q * q} ${-h.h * q}q-26 -6 -32 -26q26 2 32 26M${s * q * q} ${-h.h * q - 6}q26 -6 32 -26q-26 2 -32 26`} fill="#c6d4b4" />)}{h.k === 1 && <g transform={`translate(${s} ${-h.h})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a + s})`} d="M0 -6q-10 -16 0 -30q10 14 0 30" fill="#f7efdf" />)}<circle r={6} fill={CU} stroke="none" /></g>}{h.k === 2 && [0.5, 0.62, 0.74, 0.86, 0.98].map((q) => <circle key={q} cx={s * q * q + (q * 100) % 2 * 8 - 4} cy={-h.h * q} r={6} fill="#e3b98e" stroke={CU} strokeWidth={2} />)}{h.k === 3 && [0.4, 0.6, 0.8].map((q) => <path key={q} d={`M${s * q * q} ${-h.h * q}q34 -8 44 -44`} />)}</g>; })}
        <g transform={`translate(960 690) rotate(${nod} 0 300)`} strokeLinecap="round" strokeLinejoin="round">
          <path d="M-92 60C-110 200 -170 300 -260 420H260C170 300 110 200 92 60Z" fill="url(#nk)" stroke={LN} strokeWidth={5} /><path d="M-60 180C-40 260 -60 330 -90 410M60 180C40 260 60 330 90 410M0 220V410" stroke={LN} strokeWidth={3} opacity={0.4} fill="none" />
          {[-1, 1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}><g transform="translate(58 -190) scale(0.82) translate(-58 190)">
              {ANT.map((b, i) => { const v = u(b); return v > 0.001 && <g key={i} fill="none"><path d={b.d} pathLength={1} strokeDasharray={`${v} 2`} stroke={LN} strokeWidth={b.w * (0.45 + 0.55 * v) + 8} /></g>; })}
              {ANT.map((b, i) => { const v = u(b); return v > 0.001 && <g key={i} fill="none"><path d={b.d} pathLength={1} strokeDasharray={`${v} 2`} stroke="#e9c596" strokeWidth={b.w * (0.45 + 0.55 * v)} /><path d={b.d} pathLength={1} strokeDasharray={`${Math.max(0, v - 0.03)} 2`} stroke={CU} strokeWidth={2.6} transform="translate(2.5 2.5)" /></g>; })}
              {ANT.map((b, i) => { const v = Math.max(0, (u(b) - 0.8) / 0.2); return <g key={i} transform={`translate(${b.tip}) scale(${v}) rotate(${wave(t, 2, i * 0.15) * 8 + i * 17 - 40})`} stroke="#4f7049" strokeWidth={3} fill="#a9c096"><path d="M0 0C-26 -14 -30 -44 -16 -62C4 -48 10 -20 0 0Z" /><path d="M0 0C10 -24 36 -34 54 -26C48 -4 22 8 0 0Z" /></g>; })}
              </g><g transform={`rotate(${ear * (s > 0 ? 1 : 0.4) + 4} 80 -140)`}><path d="M74 -150C120 -210 210 -230 280 -196C250 -130 170 -86 88 -100Z" fill="#dba97b" stroke={LN} strokeWidth={5} /><path d="M104 -142C150 -184 204 -198 252 -184C222 -140 166 -112 108 -116Z" fill="#f6dccb" stroke={LN} strokeWidth={2.6} /><path d="M120 -130L170 -162M136 -124L200 -166M160 -122L226 -172" stroke={LN} strokeWidth={2.4} opacity={0.5} /></g>
              <ellipse cx={58} cy={-194} rx={20} ry={12} fill="#c98f63" stroke={LN} strokeWidth={4} />
            </g>
          ))}
          <path d="M-70 -196C-40 -222 40 -222 70 -196C112 -160 122 -100 108 -40C96 20 74 70 64 118C56 164 34 186 0 188C-34 186 -56 164 -64 118C-74 70 -96 20 -108 -40C-122 -100 -112 -160 -70 -196Z" fill="url(#sk)" stroke={LN} strokeWidth={5.5} />
          <path d="M-20 -190C-30 -100 -34 -20 -40 80M20 -190C30 -100 34 -20 40 80" stroke={LN} strokeWidth={2.6} opacity={0.45} fill="none" /><path d="M-62 110C-50 70 -30 60 0 60C30 60 50 70 62 110C56 160 34 184 0 185C-34 184 -56 160 -62 110Z" fill="#fbeedd" stroke={LN} strokeWidth={3} />
          {FUR.filter((f) => f.y < 60 || f.y > 200).map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${f.x * 0.03} ${f.l}`} stroke={LN} strokeWidth={2.2} opacity={0.3} />)}
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 82} -56) scale(${s} 1)`}><g transform={`scale(1 ${blink})`}><path d="M-26 6C-16 -26 18 -30 26 -8C22 18 -10 26 -26 6Z" fill="#23140e" stroke={LN} strokeWidth={4} /><circle cx={4} cy={-10} r={6} fill="#fff" /></g><path d="M-32 0C-20 -40 24 -46 36 -14M26 -34l12 -12M34 -22l14 -8" stroke={LN} strokeWidth={4} fill="none" /></g>)}
          <path d="M-36 92C-30 74 30 74 36 92C34 116 14 128 0 130C-14 128 -34 116 -36 92Z" fill="#3a2119" stroke={LN} strokeWidth={4} /><path d="M-18 90Q-8 84 2 88" stroke="#fff" strokeWidth={4} opacity={0.6} fill="none" /><path d="M0 130V150M-26 158Q-10 164 0 150Q10 164 26 158" stroke={LN} strokeWidth={4} fill="none" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
