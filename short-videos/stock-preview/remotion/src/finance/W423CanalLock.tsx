import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Diorama keratan: bot masuk pintu air, paras naik, pintu hadapan terbuka, bot keluar di aras tinggi. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const LO = 790, HI = 560, XL = 700, XR = 1300;
const DP = [120, -62];
const Boat: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${wave(t, 3) * 0.8})`}><path d="M-190 -34H190L230 -52C222 0 200 34 160 44H-160C-190 34 -200 0 -190 -34Z" fill="#b8322b" /><path d="M-190 -34H190L230 -52L340 -92H-90Z" fill="#e8c08a" /><path d="M-190 -34H190L226 -50L224 -36L186 -18H-192Z" fill="#fff4dc" /><path d="M-190 8H214L200 26H-184Z" fill="#7e1d1b" />
    <g><path d="M-140 -34V-116H40V-34Z" fill="#2f8f86" /><path d="M40 -34V-116L104 -148V-68Z" fill="#1c625f" /><path d="M-152 -116H46L112 -150H-84Z" fill="#fff4dc" />{[-118, -62, -6].map((x) => <rect key={x} x={x} y={-98} width={36} height={34} rx={5} fill="#ffe08a" />)}<path d="M58 -96l30 -15v30l-30 15Z" fill="#ffe08a" /></g>
    {[[80, 0], [128, 0], [104, -34]].map(([x, y], i) => <g key={i} transform={`translate(${x + 34} ${-58 + y})`}><path d="M-24 0A24 9 0 0 0 24 0V20A24 9 0 0 1 -24 20Z" fill="#c4861f" /><ellipse rx={24} ry={9} fill="#f7c552" /></g>)}
    <path d="M-104 -136V-180" stroke="#4a3a34" strokeWidth={9} />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <circle key={i} cx={-104 - u * 50} cy={-190 - u * 80} r={10 + u * 20} fill="#fff" opacity={0.6 * (1 - u)} />; })}</g>
);
export const W423CanalLock: React.FC = () => {
  const t = useT(), inn = ez(t / 0.2), cl = ez((t - 0.2) / 0.08), rise = ez((t - 0.3) / 0.28), op = ez((t - 0.6) / 0.08), out = ez((t - 0.67) / 0.22), reset = ez((t - 0.88) / 0.12);
  const lvl = LO + (HI - LO) * rise * (1 - reset), x = -340 + 1330 * inn + 1330 * out, y = lvl - 24 + wave(t, 2) * 3, lower = (1 - cl) + ez((t - 0.93) / 0.07), upper = op * (1 - ez((t - 0.86) / 0.06));
  const wat = (x0: number, x1: number, yy: number, id: string, ph: number) => { const n = 24; let d = ''; for (let i = 0; i <= n; i++) d += `${i ? 'L' : 'M'}${x0 + ((x1 - x0) * i) / n} ${(yy + wave(t, 3, i / 9 + ph) * 3).toFixed(1)}`; return <g key={id}><path d={`M${x0} ${yy}L${x0 + DP[0]} ${yy + DP[1]}H${x1 + DP[0]}L${x1} ${yy}Z`} fill="#8fdcd3" />{Array.from({length: Math.round((x1 - x0) / 90)}, (_, i) => <path key={i} d={`M${x0 + 40 + i * 90 + wave(t, 1, i * 0.2 + ph) * 16} ${yy - 16 - (i % 3) * 13}h38`} stroke="#e8fffa" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}<path d={d + `V910H${x0}Z`} fill="url(#wt)" /><path d={d} stroke="#e8fffa" strokeWidth={6} fill="none" /></g>; };
  const gate = (gx: number, o: number, top: number) => { const w = 1 - 0.8 * o; return <g><path d={`M${gx} ${top}L${gx + DP[0]} ${top + DP[1]}V${910 + DP[1] * 0.2}L${gx} 910Z`} fill="#3a2a24" opacity={o > 0.5 ? 0 : 0.001} /><g transform={`translate(${gx} 0)`}><path d={`M0 ${top}L${DP[0] * w} ${top + DP[1] * w}V${900 + DP[1] * w}L0 910Z`} fill="#6b4630" />{[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M${DP[0] * w * k} ${top + DP[1] * w * k}V${906 + DP[1] * w * k}`} stroke="#4a2f20" strokeWidth={4} />)}{[0.12, 0.5, 0.86].map((k) => <path key={k} d={`M0 ${top + (900 - top) * k}L${DP[0] * w} ${top + (900 - top) * k + DP[1] * w}`} stroke="#2b2b33" strokeWidth={11} />)}<path d={`M${-10 * (1 - o)} ${top - 12}L${DP[0] * w - 170 * o - 40} ${top + DP[1] * w - 20 - 18 * o}`} stroke="#fff4dc" strokeWidth={17} strokeLinecap="round" /><circle cy={top - 10} r={13} fill="#2b2b33" /></g></g>; };
  const brick = (x0: number, x1: number, y0: number, y1: number) => <g>{Array.from({length: Math.floor((y1 - y0) / 26)}, (_, r) => <path key={r} d={`M${x0} ${y0 + r * 26}H${x1}` + Array.from({length: Math.floor((x1 - x0) / 60) + 1}, (_, c) => { const q = x0 + c * 60 + (r % 2) * 30; return q < x1 ? `M${q} ${y0 + r * 26}v26` : ''; }).join('')} stroke="#7b3b2a" strokeWidth={3} fill="none" opacity={0.6} />)}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe9e4" /><stop offset="1" stopColor="#fbeed6" /></linearGradient><linearGradient id="wt" gradientUnits="userSpaceOnUse" x1="0" y1="540" x2="0" y2="920"><stop offset="0" stopColor="#3bb3ab" /><stop offset="1" stopColor="#12606b" /></linearGradient><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9694a" /><stop offset="1" stopColor="#8d4230" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />{[[300, 170, 1.1], [1150, 120, 0.9], [1650, 220, 1]].map(([cx, cy, s], i) => <path key={i} transform={`translate(${cx + wave(t, 1, i * 0.3) * 26} ${cy}) scale(${s})`} d="M-140 30C-176 26 -168 -16 -132 -12C-124 -56 -58 -64 -42 -28C-16 -58 46 -48 50 -8C90 -28 134 -4 124 30Z" fill="#fff" opacity={0.9} />)}
      <path d="M0 640C200 560 420 600 700 560S1300 420 1920 400V700H0Z" fill="#a9cf9a" /><path d="M0 720C300 660 520 700 720 650V760H0ZM1240 500C1500 440 1700 470 1920 430V600H1240Z" fill="#7fb47c" />
      {[[90, 700, 1], [210, 690, 0.8], [430, 688, 0.95], [1500, 470, 0.9], [1610, 462, 1.1], [1840, 450, 0.95]].map(([px, py, s], i) => <g key={i} transform={`translate(${px} ${py}) scale(${s})`}><rect x={-6} y={-40} width={12} height={46} fill="#6b4630" /><circle cx={wave(t, 1, i * 0.2) * 3} cy={-76} r={48} fill="#4f9463" /><circle cx={-14 + wave(t, 1, i * 0.2) * 3} cy={-90} r={26} fill="#77b57c" /></g>)}
      {/* dinding belakang kamar */}
      <path d={`M${XL + DP[0]} ${HI - 60 + DP[1]}H${XR + DP[0]}V${850}H${XL + DP[0]}Z`} fill="#a9583f" />{brick(XL + DP[0], XR + DP[0], HI - 60 + DP[1], 850)}
      {wat(-20, XL, LO, 'a', 0)}{wat(XR, W + 20, HI, 'c', 0.4)}{wat(XL, XR, lvl, 'b', 0.2)}
      <path d={`M${XR} ${HI}L${XR + DP[0]} ${HI + DP[1]}V${lvl + DP[1]}L${XR} ${lvl}Z`} fill="#8d4230" opacity={upper > 0.1 ? 0 : 1} />
      {gate(XR, upper, HI - 40)}{lower < 0.5 && gate(XL, lower, HI - 40)}
      <g transform={`translate(${x} ${y}) scale(0.94)`}><Boat t={t} /></g>
      {lower >= 0.5 && gate(XL, lower, HI - 40)}
      {/* air hadapan bot */}
      <path d={`M-20 ${LO + 16}H${XL}V910H-20Z`} fill="#1f8089" opacity={0.62} /><path d={`M${XL} ${lvl + 16}H${XR}V910H${XL}Z`} fill="#1f8089" opacity={0.62} /><path d={`M${XR} ${HI + 16}H${W + 20}V910H${XR}Z`} fill="#1f8089" opacity={0.62} />
      {rise > 0.02 && rise < 0.98 && Array.from({length: 18}, (_, i) => { const u = (t * 8 + i * 0.17) % 1; return <circle key={i} cx={XL + 40 + ((i * 97) % 520)} cy={890 - u * (860 - lvl)} r={5 + (i % 4) * 3} fill="#d8fff8" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      {/* dasar keratan */}
      <path d={`M-20 900H${XL - 40}V${HI - 30}H${XL}V900H${XR}V${HI - 30}H${XR + 40}V800H${W + 20}V1100H-20Z`} fill="url(#bk)" opacity={0} /><rect x={-20} y={905} width={W + 40} height={180} fill="url(#bk)" />{brick(-20, W + 20, 905, 1080)}<rect x={XR + 26} y={760} width={W} height={150} fill="url(#bk)" />{brick(XR + 26, W + 20, 760, 910)}<path d={`M-20 905H${XR + 26}V760H${W + 20}`} stroke="#fff4dc" strokeWidth={12} fill="none" />
      <path d={`M${XR + 20} ${850}C${XR - 20} ${850} ${XR - 40} ${870} ${XR - 90} 880`} stroke="#e8fffa" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-38 * 16 * t} opacity={rise > 0.01 && rise < 0.99 ? 0.9 : 0} />
    </svg></AbsoluteFill>
  );
};
