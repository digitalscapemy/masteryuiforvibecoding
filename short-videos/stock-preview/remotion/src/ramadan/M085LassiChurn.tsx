import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya miniatur Mughal: pengacau lassi (madhani) ditarik tali, buih naik di tempayan. */
const CX = 1260, GOLD = '#e8b548', INK = '#3a1a1c';
const FLW = (() => { const r = mulberry32(5); return Array.from({length: 74}, (_, i) => ({x: 190 + ((i * 211) % 1540), y: 700 + ((i * 97) % 220), s: 0.6 + r() * 0.6, k: Math.floor(r() * 4), ph: r()})).sort((a, b) => a.y - b.y); })();
const BUB = (() => { const r = mulberry32(15); return Array.from({length: 60}, () => ({a: r() * TAU, d: Math.sqrt(r()), s: 6 + r() * 15, ph: r(), k: 1 + Math.floor(r() * 3)})); })();
const Flower: React.FC<{k: number; s: number; sw: number}> = ({k, s, sw}) => (<g transform={`scale(${s}) rotate(${sw})`}><path d="M0 0Q-4 -34 0 -62M0 -18Q-20 -22 -26 -38M0 -26Q20 -30 26 -44" stroke="#0f4a34" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-26 -38Q-10 -40 0 -18Q-20 -16 -26 -38ZM26 -44Q10 -46 0 -26Q20 -22 26 -44Z" fill="#2f8a58" />{Array.from({length: 5}, (_, i) => <ellipse key={i} cy={-12} rx={8} ry={12} transform={`translate(0 -66) rotate(${i * 72})`} fill={['#f2789a', '#fff1e0', '#e8483f', '#f5b94a'][k]} />)}<circle cy={-66} r={6} fill={k === 3 ? '#a8302a' : GOLD} /></g>);

export const M085LassiChurn: React.FC = () => {
  const t = useT(), pull = wave(t, 3), rot = pull * 2.6, froth = 0.5 + 0.5 * wave(t, 3, 0.3);
  const rib = Array.from({length: 8}, (_, i) => { const a = rot * 2 + (i / 8) * TAU; return {x: Math.sin(a), z: Math.cos(a)}; }).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#1c5a45'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c6a0" /><stop offset="0.6" stopColor="#fbe7c4" /><stop offset="1" stopColor="#fdf2d8" /></linearGradient>
          <linearGradient id="pt" x1="0" x2="1"><stop offset="0" stopColor="#8a3a24" /><stop offset="0.3" stopColor="#e08a5a" /><stop offset="0.65" stopColor="#bf5f38" /><stop offset="1" stopColor="#74301e" /></linearGradient>
          <linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#7a3f22" /><stop offset="0.4" stopColor="#e0a566" /><stop offset="1" stopColor="#6b341c" /></linearGradient>
          <clipPath id="in"><rect x={118} y={118} width={W - 236} height={H - 236} /></clipPath></defs>
        {/* bingkai */}
        <rect width={W} height={H} fill="#14503c" /><rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke={GOLD} strokeWidth={6} />
        {Array.from({length: 24}, (_, i) => [62, H - 62].map((y) => <g key={`${i}${y}`} transform={`translate(${56 + i * 78.6} ${y}) rotate(${45 * wave(t, 1, i / 24) * 0.3})`}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-11 -11 -9 -24 0 -30C9 -24 11 -11 0 0Z" fill={i % 2 ? '#f2789a' : '#fff1e0'} />)}<circle r={6} fill={GOLD} /></g>))}
        {Array.from({length: 11}, (_, i) => [62, W - 62].map((x) => <g key={`${i}${x}`} transform={`translate(${x} ${148 + i * 78.4})`}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-11 -11 -9 -24 0 -30C9 -24 11 -11 0 0Z" fill={i % 2 ? '#fff1e0' : '#f2789a'} />)}<circle r={6} fill={GOLD} /></g>))}
        <rect x={104} y={104} width={W - 208} height={H - 208} fill={GOLD} /><rect x={110} y={110} width={W - 220} height={H - 220} fill="#a8302a" />
        <g clipPath="url(#in)">
          <rect x={118} y={118} width={W - 236} height={600} fill="url(#sk)" />
          {[[300, 230, 1], [760, 190, 0.8], [1600, 220, 0.9]].map((c, i) => <path key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 24} ${c[1]}) scale(${c[2]})`} d="M-110 0C-120 -26 -84 -36 -70 -20C-66 -52 -16 -52 -8 -26C10 -50 56 -38 50 -12C80 -26 104 -8 96 6C60 22 -80 20 -110 0Z" fill="#fff8ea" stroke="#d99a7a" strokeWidth={4} />)}
          {/* bukit & pokok cypress */}
          <path d="M118 660C360 560 560 640 800 590C1060 540 1300 620 1500 570C1640 540 1740 580 1802 600V760H118Z" fill="#e9a6a0" /><path d="M118 700C400 640 700 700 1000 660C1300 630 1560 690 1802 650V800H118Z" fill="#c9857f" />
          {[[1000, 700, 0.95], [1540, 706, 1.1], [1680, 710, 0.86]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2]}) rotate(${wave(t, 1, i * 0.3) * 1.2})`}><rect x={-7} y={-20} width={14} height={40} fill="#6b341c" /><path d="M0 -330C58 -220 66 -90 40 -14H-40C-66 -90 -58 -220 0 -330Z" fill="#1f6b48" />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${-30 + (k % 3) * 24} ${-50 - k * 26}q8 -14 16 0`} stroke="#5cae72" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}
          {/* padang */}
          <path d="M118 716C500 690 1300 690 1802 716V980H118Z" fill="#2f8f62" /><path d="M118 716C500 690 1300 690 1802 716" stroke="#8fd09a" strokeWidth={7} fill="none" />
          {FLW.filter((f) => Math.abs(f.x - CX) > 330 || f.y > 926).map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y + 50})`}><Flower k={f.k} s={f.s} sw={wave(t, 2, f.ph) * 5} /></g>)}
          {/* permaidani */}
          <path d={`M${CX - 330} 820H${CX + 330}L${CX + 410} 950H${CX - 410}Z`} fill="#a8302a" stroke={GOLD} strokeWidth={7} /><path d={`M${CX - 300} 836H${CX + 300}L${CX + 360} 934H${CX - 360}Z`} fill="none" stroke="#fff1e0" strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" />
          {/* tali: hujung ke luar bingkai */}
          {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 14} ${386}Q${CX + s * (s < 0 ? 520 : 260)} ${400 + (s * pull > 0 ? 0 : 70 * Math.abs(pull))} ${s < 0 ? 40 : CX + 700} ${470}`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M${CX + s * 14} ${386}Q${CX + s * (s < 0 ? 520 : 260)} ${400 + (s * pull > 0 ? 0 : 70 * Math.abs(pull))} ${s < 0 ? 40 : CX + 700} ${470}`} stroke="#f3dca6" strokeWidth={11} fill="none" /><path d={`M${CX + s * 14} ${386}Q${CX + s * (s < 0 ? 520 : 260)} ${400 + (s * pull > 0 ? 0 : 70 * Math.abs(pull))} ${s < 0 ? 40 : CX + 700} ${470}`} stroke="#b9853a" strokeWidth={11} fill="none" strokeDasharray="6 14" strokeDashoffset={-s * pull * 120 * s * (s > 0 ? -1 : 1)} /></g>)}
          {/* batang */}
          <rect x={CX - 17} y={150} width={34} height={560} rx={10} fill="url(#wd)" stroke={INK} strokeWidth={4} />{rib.filter((r) => r.z > 0).map((r, i) => <rect key={i} x={CX + r.x * 14 - 2} y={160} width={3.6} height={500} fill="#5c2c16" opacity={0.6 * r.z} />)}
          {[176, 236, 300].map((y, i) => <g key={i}><rect x={CX - 27} y={y} width={54} height={20} rx={10} fill={['#a8302a', GOLD, '#2f8f62'][i]} stroke={INK} strokeWidth={3.6} />{rib.filter((r) => r.z > 0).map((r, k) => <circle key={k} cx={CX + r.x * 22} cy={y + 10} r={3.6 * r.z} fill="#fff1e0" />)}</g>)}
          <ellipse cx={CX} cy={148} rx={27} ry={33} fill="url(#wd)" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX - 21} ${366 + i * 13}Q${CX} ${376 + i * 13} ${CX + 21} ${366 + i * 13}`} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX - 20} ${366 + i * 13}Q${CX} ${376 + i * 13} ${CX + 20} ${366 + i * 13}`} stroke="#f3dca6" strokeWidth={9} fill="none" strokeLinecap="round" />)}
          {/* tempayan */}
          <ellipse cx={CX} cy={906} rx={230} ry={24} fill="#5c1512" />
          <ellipse cx={CX} cy={600} rx={158} ry={42} fill={INK} /><ellipse cx={CX} cy={612} rx={142} ry={34} fill="#fff6e4" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={CX} cy={612} rx={40 + i * 38} ry={10 + i * 9} fill="none" stroke="#e6cfa8" strokeWidth={6} pathLength={1} strokeDasharray="0.3 0.2" strokeDashoffset={-rot * 0.32 - i * 0.1} strokeLinecap="round" />)}
          <rect x={CX - 17} y={560} width={34} height={54} fill="url(#wd)" /><path d={`M${CX - 38} 614Q${CX} ${636} ${CX + 38} 614Q${CX} ${598 - froth * 10} ${CX - 38} 614Z`} fill="#fff6e4" />
          {BUB.map((b, i) => { const p = (t * b.k + b.ph) % 1, a = b.a + rot * 0.5; return <circle key={i} cx={CX + Math.cos(a) * b.d * 132} cy={606 + Math.sin(a) * b.d * 28 - froth * 15 * (1 - b.d * 0.4)} r={b.s * Math.sin(p * Math.PI)} fill="#fffdf6" stroke="#e0c49a" strokeWidth={2.4} />; })}
          <path d={`M${CX - 168} 600C${CX - 168} 650 ${CX - 130} 646 ${CX - 140} 676C${CX - 270} 716 ${CX - 270} 906 ${CX - 120} 912H${CX + 120}C${CX + 270} 906 ${CX + 270} 716 ${CX + 140} 676C${CX + 130} 646 ${CX + 168} 650 ${CX + 168} 600A168 44 0 0 1 ${CX - 168} 600Z`} fill="url(#pt)" stroke={INK} strokeWidth={6} />
          <path d={`M${CX - 168} 600A168 44 0 0 0 ${CX + 168} 600`} stroke="#f2b08a" strokeWidth={9} fill="none" />
          <path d={`M${CX - 216} 742Q${CX} 796 ${CX + 216} 742M${CX - 226} 846Q${CX} 900 ${CX + 226} 846`} stroke="#fff1e0" strokeWidth={7} fill="none" />{Array.from({length: 9}, (_, i) => { const f = (i - 4) / 4.6; return <g key={i} transform={`translate(${CX + f * 226} ${818 - f * f * 34}) scale(${1 - Math.abs(f) * 0.4} 1)`}><path d="M0 -34C16 -14 16 12 0 30C-16 12 -16 -14 0 -34Z" fill={i % 2 ? GOLD : '#fff1e0'} /><circle r={6} fill="#a8302a" /></g>; })}
          {/* limpahan buih */}
          <path d={`M${CX - 128} 632C${CX - 132} ${676 + froth * 10} ${CX - 96} ${690 + froth * 14} ${CX - 94} ${660 + froth * 6}C${CX - 88} 646 ${CX - 70} 650 ${CX - 66} ${668 + froth * 14}C${CX - 62} ${694 + froth * 16} ${CX - 30} ${690 + froth * 14} ${CX - 32} 648Z`} fill="#fffaf0" stroke="#e0c49a" strokeWidth={3} />
          {/* gelas lassi */}
          {[[CX + 300, 900, 1], [CX + 372, 922, 0.9]].map((g, i) => <g key={i} transform={`translate(${g[0]} ${g[1]}) scale(${g[2]})`}><path d="M-34 -104H34L26 0H-26Z" fill="#e5a052" stroke={INK} strokeWidth={5} /><path d="M-36 -106Q0 -146 36 -106Z" fill="#fffaf0" stroke={INK} strokeWidth={4} /><path d="M-31 -70H31M-28 -30H28" stroke="#a8562a" strokeWidth={5} /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
