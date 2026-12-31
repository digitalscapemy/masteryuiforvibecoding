import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster mid-century: dhow di laut malam, papan kamal bertali simpul meluncur hingga menyentuh bintang kutub dan ufuk. */
const HOR = 742, EX = 1385, EY = HOR - 4;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const R = mulberry32(6);
const STARS = Array.from({length: 80}, () => ({x: R() * W, y: R() * 640, s: 2 + R() * 4, k: 1 + Math.floor(R() * 3), p: R(), c: R() > 0.8}));
const wv = (y: number, amp: number, len: number, dir: number, ph: number, t: number) => { let d = `M0 ${H}V${y}`; for (let x = 0; x <= W; x += 24) d += `L${x} ${(y + amp * Math.sin(TAU * (x / len + dir * t + ph))).toFixed(1)}`; return d + `V${H}Z`; };

export const M259KamalNavigation: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const open = sm(t / 0.4) * (1 - sm((t - 0.78) / 0.2)), A = 0.62; // sudut sasaran
  const L = 1050, sx = EX - L * Math.cos(A), sy = EY - L * Math.sin(A);
  const a = A * open, hit = sm((open - 0.93) / 0.07);
  const d = 640 - 60 * open, h = d * Math.tan(a), bx = EX - d; // papan: tepi bawah di ufuk, tepi atas pada garis bintang
  const hh = Math.max(16, h), rock = wave(t, 2) * 2.6, bob = wave(t, 2, 0.2) * 7;
  const arc = (r: number) => `M${EX - r} ${EY}A${r} ${r} 0 0 1 ${EX - r * Math.cos(a)} ${EY - r * Math.sin(a)}`;
  return (
    <AbsoluteFill style={{background: '#0f4c56'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2f42" /><stop offset="0.6" stopColor="#156570" /><stop offset="1" stopColor="#e88a4a" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7e3b4" /><stop offset="1" stopColor="#f0a24e" /></linearGradient>
          <pattern id="gr" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.9" fill="#fff" opacity="0.16" /><circle cx="5" cy="5" r="0.8" fill="#001820" opacity="0.2" /></pattern>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a75d2a" /><stop offset="0.6" stopColor="#d98d4a" /><stop offset="1" stopColor="#8a4519" /></linearGradient>
        </defs>
        <rect width={W} height={HOR + 10} fill="url(#sk)" />
        {[620, 460, 320].map((r, i) => <circle key={r} cx={EX + 140} cy={HOR + 30} r={r + wave(t, 1, i * 0.2) * 8} fill={['#1f7a7c', '#c9764a', '#f2a65a'][i]} opacity={0.34} />)}
        {STARS.map((s, i) => { const q = s.s * (0.75 + 0.35 * wave(t, s.k, s.p)); return s.c ? <path key={i} transform={`translate(${s.x} ${s.y})`} d={`M0 ${-q * 3}L${q * 0.7} ${-q * 0.7}L${q * 3} 0L${q * 0.7} ${q * 0.7}L0 ${q * 3}L${-q * 0.7} ${q * 0.7}L${-q * 3} 0L${-q * 0.7} ${-q * 0.7}Z`} fill="#fbe9bd" /> : <circle key={i} cx={s.x} cy={s.y} r={q * 0.8} fill="#d9efe6" />; })}
        {/* pulau jauh dan pohon kelapa */}
        <path d={`M0 ${HOR + 4}V676C90 640 190 660 260 690C330 716 400 730 470 ${HOR + 4}Z`} fill="#0c3f49" />
        {[[120, 660, 1], [172, 668, -0.8]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k} ${Math.abs(k)})`} fill="none" stroke="#0c3f49" strokeWidth={9} strokeLinecap="round"><path d="M0 10C4 -40 14 -80 34 -110" />{[-160, -120, -60, -20, 20].map((q, j) => <path key={j} transform={`translate(34 -110) rotate(${q + wave(t, 1, j * 0.2) * 4})`} d="M0 0Q34 -14 66 14" />)}</g>)}
        {/* baji sudut */}
        <path d={`M${EX} ${EY}L${EX - 420} ${EY}A420 420 0 0 1 ${EX - 420 * Math.cos(a)} ${EY - 420 * Math.sin(a)}Z`} fill="#fbe3a2" opacity={0.3} />
        {[180, 260, 340, 420].map((r) => <path key={r} d={arc(r)} fill="none" stroke="#fff3cf" strokeWidth={r === 420 ? 5 : 2.6} strokeDasharray={r === 420 ? undefined : '4 10'} />)}
        <path d={`M${EX} ${EY}H60`} stroke="#fff3cf" strokeWidth={3} strokeDasharray="18 12" strokeDashoffset={t * 30 * 6} /><path d={`M${EX} ${EY}L${EX - L * Math.cos(a)} ${EY - L * Math.sin(a)}`} stroke="#fff3cf" strokeWidth={4} />
        {/* bintang kutub */}
        <g transform={`translate(${sx} ${sy})`}><circle r={74 + 34 * hit} fill="#ffe9a8" opacity={0.16 + 0.2 * hit} /><circle r={44 + 14 * hit} fill="#ffe9a8" opacity={0.3} /><g transform={`rotate(${t * 90}) scale(${0.85 + 0.35 * hit})`}>{[0, 45].map((q) => <path key={q} transform={`rotate(${q}) scale(${q ? 0.62 : 1})`} d="M0 -76L10 -10L76 0L10 10L0 76L-10 10L-76 0L-10 -10Z" fill={q ? '#f7b45c' : '#fff6da'} />)}</g></g>
        {/* laut belakang */}
        <path d={wv(HOR + 2, 4, 480, 1, 0, t)} fill="#1a7078" />
        {/* papan kamal + tali simpul */}
        <path d={`M${EX} ${EY}Q${(EX + bx) / 2} ${EY - hh * 0.25 + 40 * (1 - open)} ${bx + 14} ${EY - hh / 2}`} fill="none" stroke="#fbe3a2" strokeWidth={6} />
        {Array.from({length: 9}, (_, i) => { const u = (i + 1) / 10, x0 = EX, y0 = EY, x1 = (EX + bx) / 2, y1 = EY - hh * 0.25 + 40 * (1 - open), x2 = bx + 14, y2 = EY - hh / 2, x = (1 - u) ** 2 * x0 + 2 * u * (1 - u) * x1 + u * u * x2, y = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * y1 + u * u * y2; return <circle key={i} cx={x} cy={y} r={11} fill="#c4502f" stroke="#fbe3a2" strokeWidth={3} />; })}
        <g><path d={`M${bx - 58} ${EY - hh}L${bx + 14} ${EY - hh}V${EY}H${bx - 58}Z`} fill="url(#wd)" stroke="#5b2a10" strokeWidth={4} /><path d={`M${bx - 44} ${EY - hh * 0.93}V${EY - hh * 0.07}M${bx - 24} ${EY - hh * 0.93}V${EY - hh * 0.07}M${bx - 4} ${EY - hh * 0.93}V${EY - hh * 0.07}`} stroke="#7c3f18" strokeWidth={3} opacity={0.6} /><circle cx={bx - 22} cy={EY - hh / 2} r={Math.min(15, hh / 3)} fill="#fbe3a2" stroke="#5b2a10" strokeWidth={4} /></g>
        <circle cx={bx - 22} cy={EY - h} r={10 + 10 * hit} fill="#fff6da" opacity={hit} />
        {/* dhow */}
        <g transform={`translate(1480 ${HOR + 34 + bob}) rotate(${rock})`}>
          <path d="M40 -40L120 -470" stroke="#4a2412" strokeWidth={16} strokeLinecap="round" /><path d="M232 -46L252 -330" stroke="#4a2412" strokeWidth={12} strokeLinecap="round" />
          <path d={`M-150 -110C-30 -220 70 -400 142 -600C200 -420 190 -240 ${128 + rl(t)} -92C40 -130 -60 -130 -150 -110Z`} fill="url(#sl)" /><path d={`M142 -600C200 -420 190 -240 ${128 + rl(t)} -92C100 -104 70 -112 40 -116C110 -260 142 -420 142 -600Z`} fill="#d9682f" opacity={0.75} />
          <path d={`M160 -80C210 -160 250 -250 282 -356C314 -240 312 -150 ${288 + rl(t) * 0.6} -72C246 -92 200 -90 160 -80Z`} fill="#f7e3b4" /><path d={`M282 -356C314 -240 312 -150 ${288 + rl(t) * 0.6} -72C270 -80 254 -84 240 -85C274 -170 286 -260 282 -356Z`} fill="#f0a24e" />
          <path d="M-206 -72C-120 -20 180 -20 300 -112L390 -150C350 -60 300 30 220 66H-110C-160 30 -190 -20 -206 -72Z" fill="#7c3517" /><path d="M-206 -72C-120 -20 180 -20 300 -112L390 -150L380 -122C300 -20 120 10 -40 4C-120 0 -180 -26 -206 -72Z" fill="#b8562a" />{[-120, -60, 0, 60, 120, 180].map((x) => <circle key={x} cx={x} cy={14 - Math.abs(x) * 0.03} r={6} fill="#fbe3a2" />)}
          <path d="M300 -112V-190M280 -190H322L316 -222H286Z" stroke="#4a2412" strokeWidth={6} fill="#ffe08a" /><circle cx={301} cy={-204} r={52} fill="#ffd36b" opacity={0.22 + 0.08 * wave(t, 3)} />
        </g>
        <path d={wv(HOR + 74, 12, 640, -1, 0.2, t)} fill="#125a63" /><path d={wv(HOR + 84, 12, 640, -1, 0.2, t)} fill="none" stroke="#7fc9bd" strokeWidth={4} opacity={0.5} />
        <path d={wv(HOR + 150, 16, 960, 1, 0.5, t)} fill="#0c444f" /><path d={wv(HOR + 162, 16, 960, 1, 0.5, t)} fill="none" stroke="#5aa9a3" strokeWidth={4} opacity={0.4} /><path d={wv(HOR + 236, 20, 960, -1, 0.1, t)} fill="#082f3a" />
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
const rl = (t: number) => wave(t, 2, 0.35) * 16;
