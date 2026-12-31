import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Jambatan gerbang dua tingkat Isfahan waktu senja: lampu gerbang menyala berlari dari kiri ke kanan, pantulan bergerak di sungai. */
const N = 17, BW = 104, WL = 742; // gerbang, lebar modul, paras air
const X0 = 960 - (N * BW) / 2 + 40;
const r = mulberry32(52);
const STR = Array.from({length: 90}, () => { const y = WL + 12 + r() ** 1.4 * 320; return {x: r() * W, y, w: 40 + r() * 150 * (0.5 + (y - WL) / 300), p: r(), k: 1 + Math.floor(r() * 2)}; });
const STARS = Array.from({length: 60}, () => ({x: r() * W, y: r() * 330, s: 0.8 + r() * 1.6, p: r()}));
const REEDS = Array.from({length: 74}, (_, i) => { const L = i < 40; return {x: L ? r() * 420 - 20 : 1600 + r() * 340, y: 1090, h: 90 + r() * 170 * (L ? 1 - 0 : 0.8), l: (r() - 0.5) * 40, p: r(), t: r() > 0.7}; });
const arch = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}V${y - h * 0.52}C${x - w} ${y - h * 0.82} ${x - w * 0.5} ${y - h * 0.9} ${x} ${y - h}C${x + w * 0.5} ${y - h * 0.9} ${x + w} ${y - h * 0.82} ${x + w} ${y - h * 0.52}V${y}Z`;

export const M126IsfahanBridge: React.FC = () => {
  const t = useT();
  const lit = (i: number) => { const p = (((t * 2 - i / (N * 1.0)) % 1) + 1) % 1; return 0.5 + 0.5 * Math.min(1, p / 0.05) * Math.exp(-p * 2.6) + 0.05 * wave(t, 6, i * 0.37); };
  const bridge = (ref: boolean) => (
    <g>
      <path d={`M-20 ${WL}V${WL - 250}H${X0 - 30}V${WL - 262}H${X0 + N * BW + 30}V${WL - 250}H${W + 20}V${WL}Z`} fill="url(#br)" />
      <path d={`M-20 ${WL - 250}H${W + 20}`} stroke="#f0bb82" strokeWidth={7} /><path d={`M-20 ${WL - 138}H${W + 20}`} stroke="#f0bb82" strokeWidth={6} opacity={0.75} /><path d={`M-20 ${WL - 131}H${W + 20}`} stroke="#5f2f3a" strokeWidth={5} opacity={0.6} />
      {Array.from({length: N + 2}, (_, k) => k - 1).map((i) => { const x = X0 + (i + 0.5) * BW, l = lit(i); return (
        <g key={i}>
          <path d={arch(x, WL, 37, 118)} fill="#33203f" /><path d={arch(x, WL, 37, 118)} fill="url(#wm)" opacity={l} /><path d={arch(x, WL, 37, 118)} fill="none" stroke="#f3c48c" strokeWidth={4.5} />
          {[-26, 26].map((d) => <g key={d}><path d={arch(x + d, WL - 144, 19, 88)} fill="#33203f" /><path d={arch(x + d, WL - 144, 19, 88)} fill="url(#wm)" opacity={l * 0.92} /><path d={arch(x + d, WL - 144, 19, 88)} fill="none" stroke="#f3c48c" strokeWidth={3.4} /></g>)}
          {!ref && <><path d={`M${x - 52 - 13} ${WL}V${WL - 34}L${x - 52} ${WL - 50}L${x - 52 + 13} ${WL - 34}V${WL + 10}L${x - 52} ${WL + 17}L${x - 65} ${WL + 10}Z`} fill="#c98660" stroke="#6b3640" strokeWidth={2.5} /><path d={`M${x - 52} ${WL - 50}L${x - 39} ${WL - 34}V${WL + 10}L${x - 52} ${WL + 17}Z`} fill="#8a4c4c" />
            <path d={`M${x - 14} ${WL - 112}h28M${x - 48} ${WL - 238}l10 -7l10 7l10 -7l10 7l10 -7l10 7l10 -7l10 7`} stroke="#3aa0a8" strokeWidth={4} fill="none" /></>}
          <circle cx={x} cy={WL - 56} r={i % 1 === 0 ? 5 : 0} fill="#fff6d2" opacity={l} />
        </g>); })}
      {/* paviliun tengah */}
      <path d={`M${960 - 118} ${WL}V${WL - 300}L${960 - 82} ${WL - 322}H${960 + 82}L${960 + 118} ${WL - 300}V${WL}Z`} fill="url(#pv)" stroke="#6b3640" strokeWidth={4} /><path d={`M${960 - 126} ${WL - 300}H${960 + 126}M${960 - 118} ${WL - 150}H${960 + 118}`} stroke="#f7cf9b" strokeWidth={7} /><path d={`M${960 - 112} ${WL - 286}h224v18h-224Z`} fill="#2b8f9c" />
      {[[-68, 0, 27, 110], [0, 0, 36, 126], [68, 0, 27, 110], [-68, -158, 24, 90], [0, -158, 33, 102], [68, -158, 24, 90]].map(([dx, dy, w, h], k) => { const l = lit(N / 2 + dx / 200); return <g key={k}><path d={arch(960 + dx, WL + dy, w, h)} fill="#33203f" /><path d={arch(960 + dx, WL + dy, w, h)} fill="url(#wm)" opacity={Math.min(1, l * 1.15)} /><path d={arch(960 + dx, WL + dy, w, h)} fill="none" stroke="#ffd9a6" strokeWidth={4} /></g>; })}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#2b2560'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1c55" /><stop offset="0.5" stopColor="#5a3f8c" /><stop offset="0.8" stopColor="#d9728a" /><stop offset="1" stopColor="#ffb07a" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99368" /><stop offset="1" stopColor="#93505a" /></linearGradient><linearGradient id="pv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#edab78" /><stop offset="1" stopColor="#a35a58" /></linearGradient>
          <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a3c" /><stop offset="0.6" stopColor="#ffcf66" /><stop offset="1" stopColor="#fff3b8" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8637f" stopOpacity="0.35" /><stop offset="0.4" stopColor="#4b3a86" stopOpacity="0.6" /><stop offset="1" stopColor="#191a4a" stopOpacity="0.93" /></linearGradient>
          <pattern id="bk" width="26" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H26M0 6H26M7 0V6M20 6V12" stroke="#5f2f3a" strokeWidth="1.2" opacity="0.35" /></pattern>
        </defs>
        <rect width={W} height={WL} fill="url(#sk)" />
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff3dc" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), s.p)} />)}
        {[[300, 250, 1.3], [1480, 190, 1.1], [980, 350, 0.9], [1800, 380, 1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 4) * 30} ${y}) scale(${s})`} d="M-240 6Q-120 -22 0 -8T250 0Q120 20 0 12T-240 6Z" fill="#ff9a8c" opacity={0.34} />)}
        <path d={`M0 560L190 430L300 480L470 350L640 470L760 420L930 500L1120 400L1290 480L1440 380L1650 500L1770 440L1920 520V${WL}H0Z`} fill="#6a4590" opacity={0.75} />
        <path d={`M0 ${WL}V520Q80 470 150 510T320 500T470 520T640 500T820 520T1000 500T1180 520T1380 496T1560 520T1740 494T1920 520V${WL}Z`} fill="#3c2c62" />
        {[[210, 480, 60], [1640, 474, 66]].map(([x, y, s]) => <g key={x} fill="#4a3474"><path d={`M${x - s} ${y + 20}C${x - s * 1.3} ${y - s * 0.6} ${x - 10} ${y - s} ${x} ${y - s * 1.6}C${x + 10} ${y - s} ${x + s * 1.3} ${y - s * 0.6} ${x + s} ${y + 20}Z`} fill="#3f7f97" /><path d={`M${x + s + 20} ${y + 30}V${y - s * 1.5}h12V${y + 30}ZM${x - s - 32} ${y + 30}V${y - s * 1.5}h12V${y + 30}Z`} fill="#5b4186" /></g>)}
        {bridge(false)}<rect x={-20} y={WL - 250} width={W + 40} height={112} fill="url(#bk)" />
        {/* pantulan */}
        <rect y={WL} width={W} height={H - WL} fill="#d9728a" /><g transform={`translate(0 ${2 * WL + 14}) scale(1 -1)`} opacity={0.92}>{bridge(true)}</g><rect y={WL} width={W} height={H - WL} fill="url(#wt)" />
        {STR.map((s, i) => <path key={i} d={`M${s.x - s.w / 2 + wave(t, s.k, s.p) * 24} ${s.y}q${s.w / 4} ${-3 - (s.y - WL) / 60} ${s.w / 2} 0t${s.w / 2} 0`} stroke={i % 3 === 0 ? '#ffd58c' : i % 3 === 1 ? '#2a2560' : '#f0909a'} strokeWidth={2.5 + (s.y - WL) / 60} fill="none" strokeLinecap="round" opacity={0.3 + 0.22 * wave(t, s.k, s.p + 0.3)} />)}
        <path d={`M-20 ${WL + 2}H${W + 20}`} stroke="#ffe0b0" strokeWidth={4} opacity={0.5} strokeDasharray="60 44" strokeDashoffset={-t * 104 * 5} />
        {REEDS.map((q, i) => { const s = (wave(t, 1, -q.x / 1700) * 16 + wave(t, 2, q.p) * 5) * (q.h / 200) + q.l; return <g key={i}><path d={`M${q.x - 5} ${q.y}Q${q.x + s * 0.2} ${q.y - q.h * 0.6} ${q.x + s} ${q.y - q.h}Q${q.x + s * 0.3 + 6} ${q.y - q.h * 0.5} ${q.x + 6} ${q.y}Z`} fill={i % 2 ? '#141238' : '#1f1a4a'} />{q.t && <ellipse cx={q.x + s} cy={q.y - q.h} rx={6} ry={22} fill="#141238" transform={`rotate(${s * 0.4} ${q.x + s} ${q.y - q.h})`} />}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
