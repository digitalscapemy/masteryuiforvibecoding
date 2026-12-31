import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Steampunk: suis pemilih telefon automatik; lengan penyapu loyang melangkah atas lengkung kontak. */
const K = '#2a130c', CX = 900, CY = 800, NB = 13;
const gear = (r: number, n: number, d: number) => 'M' + Array.from({length: n * 4}, (_, i) => { const a = ((i + 0.5) / (n * 4)) * TAU, R = i % 4 < 2 ? r + d : r; return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('L') + 'Z';
const ang = (i: number) => -168 + (i * 156) / (NB - 1);
// urutan sasaran lengan (indeks kontak), kembali ke mula
const SEQ = [2, 9, 5, 11, 2];

export const Y191StrowgerSwitch: React.FC = () => {
  const t = useT();
  const q = t * 4, s = Math.floor(q) % 4, f = q - Math.floor(q), A = SEQ[s], B = SEQ[s + 1], n = Math.abs(B - A), dir = Math.sign(B - A);
  // melangkah: setiap kontak satu detik pendek dalam 60% fasa pertama
  const mv = Math.min(1, f / 0.6) * n, st = Math.min(n, Math.floor(mv)), g = mv - Math.floor(mv), e = f >= 0.6 ? n : st + Math.min(1, g / 0.55) ** 2, pos = A + dir * e, land = f > 0.6, a = ang(pos);
  const kick = land ? Math.exp(-(f - 0.6) * 26) * Math.sin((f - 0.6) * 110) * 1.6 : 0, on = land ? 1 : 0;
  const G = (x: number, y: number, r: number, n2: number, rot: number, k = 'url(#br)') => <g transform={`translate(${x} ${y}) rotate(${rot})`}><path d={gear(r, n2, 13)} fill={k} stroke={K} strokeWidth={4} /><circle r={r * 0.74} fill="#5c3412" stroke={K} strokeWidth={3} />{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d={`M-8 0L-5 ${-r * 0.76}H5L8 0Z`} fill={k} stroke={K} strokeWidth={2.4} />)}<circle r={r * 0.24} fill="#ffe3a0" stroke={K} strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#3b1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".47" cy=".6" r=".8"><stop offset="0" stopColor="#8a3240" /><stop offset=".55" stopColor="#541d2b" /><stop offset="1" stopColor="#220a12" /></radialGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffeab0" /><stop offset=".4" stopColor="#d9a040" /><stop offset="1" stopColor="#7a4a12" /></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc7a0" /><stop offset=".5" stopColor="#bb6a38" /><stop offset="1" stopColor="#5c2a10" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4526" /><stop offset="1" stopColor="#3c1d0f" /></linearGradient><radialGradient id="lp"><stop offset="0" stopColor="#fff3c4" /><stop offset=".25" stopColor="#ffc65a" stopOpacity=".8" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 13 * 6}, (_, i) => <path key={i} transform={`translate(${(i % 13) * 160 + (Math.floor(i / 13) % 2) * 80 - 20} ${Math.floor(i / 13) * 170 + 30})`} d="M0 -50C26 -20 26 20 0 50C-26 20 -26 -20 0 -50ZM-42 0C-20 -16 20 -16 42 0C20 16 -20 16 -42 0Z" fill="#b04a56" opacity={0.17} />)}
        {G(1640, 300, 150, 22, t * 360 + 4, 'url(#cp)')}{G(1815, 520, 94, 14, -t * 720)}{G(170, 760, 128, 18, -t * 360, 'url(#cp)')}{G(60, 540, 84, 12, t * 720)}
        {/* plat lengkung */}
        <path d={`M${CX - 640} ${CY + 90}A640 640 0 0 1 ${CX + 640} ${CY + 90}Z`} fill="url(#wd)" stroke={K} strokeWidth={10} /><path d={`M${CX - 604} ${CY + 60}A604 604 0 0 1 ${CX + 604} ${CY + 60}`} fill="none" stroke="url(#br)" strokeWidth={13} /><path d={`M${CX - 420} ${CY + 60}A420 420 0 0 1 ${CX + 420} ${CY + 60}`} fill="none" stroke="#1f0d08" strokeWidth={80} opacity={0.4} />
        {/* kontak, wayar, lampu */}
        {Array.from({length: NB}, (_, i) => { const r = (ang(i) * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r), hit = on && i === B ? 1 : 0, near = Math.max(hit, Math.exp(-(((pos - i) / 0.35) ** 2)) * 0.45); return <g key={i}><path d={`M${CX + c * 452} ${CY + sn * 452}Q${CX + c * 500 - sn * 16} ${CY + sn * 500 + c * 16} ${CX + c * 548} ${CY + sn * 548}`} stroke={K} strokeWidth={15} fill="none" /><path d={`M${CX + c * 452} ${CY + sn * 452}Q${CX + c * 500 - sn * 16} ${CY + sn * 500 + c * 16} ${CX + c * 548} ${CY + sn * 548}`} stroke={['#c9434e', '#e0a94a', '#5f9e8c'][i % 3]} strokeWidth={8} fill="none" />{hit ? <path d={`M${CX + c * 452} ${CY + sn * 452}L${CX + c * 548} ${CY + sn * 548}`} stroke="#fff3c4" strokeWidth={6} strokeDasharray="12 16" strokeDashoffset={-t * 1120} strokeLinecap="round" /> : null}
          <g transform={`translate(${CX + c * 420} ${CY + sn * 420}) rotate(${ang(i) + 90})`}><path d="M-22 -34H22L17 34H-17Z" fill="url(#br)" stroke={K} strokeWidth={4.5} /><path d="M-10 -24V20" stroke="#fff3cf" strokeWidth={5} strokeLinecap="round" /></g>
          <g transform={`translate(${CX + c * 568} ${CY + sn * 568})`}>{near > 0.04 && <circle r={118} fill="url(#lp)" opacity={near * (0.85 + 0.15 * wave(t, 12))} />}<circle r={27} fill="url(#br)" stroke={K} strokeWidth={5} /><circle r={18} fill={near > 0.3 ? '#fff0b4' : '#6b3a1a'} /><circle cx={-6} cy={-7} r={5} fill="#fff" opacity={0.7} /></g></g>; })}
        {/* percikan di hujung lengan */}
        {!land && (() => { const r = (a * Math.PI) / 180, o = 1 - Math.min(1, g / 0.5); return <g transform={`translate(${CX + Math.cos(r) * 392} ${CY + Math.sin(r) * 392})`} opacity={o}>{Array.from({length: 7}, (_, i) => <path key={i} transform={`rotate(${i * 51 + st * 23})`} d="M8 0L30 -4L26 4L48 0" stroke="#d9f6ff" strokeWidth={5} fill="none" strokeLinejoin="round" />)}</g>; })()}
        {/* roda gegancu + pawl */}
        <circle cx={CX + 10} cy={CY + 16} r={196} fill="#120605" opacity={0.45} /><g transform={`translate(${CX} ${CY}) rotate(${a * 2 + kick})`}><path d={Array.from({length: 30}, (_, i) => { const p = (i / 30) * TAU, r = (i + 1) / 30 * TAU; return `${i ? 'L' : 'M'}${(Math.cos(p) * 192).toFixed(1)} ${(Math.sin(p) * 192).toFixed(1)}L${(Math.cos(r) * 162).toFixed(1)} ${(Math.sin(r) * 162).toFixed(1)}`; }).join('') + 'Z'} fill="url(#cp)" stroke={K} strokeWidth={5} strokeLinejoin="round" /><circle r={128} fill="#4a2010" stroke={K} strokeWidth={4} />{[0, 60, 120, 180, 240, 300].map((p) => <circle key={p} cx={Math.cos((p * Math.PI) / 180) * 98} cy={Math.sin((p * Math.PI) / 180) * 98} r={17} fill="url(#br)" stroke={K} strokeWidth={4} />)}</g>
        {/* lengan */}
        <g transform={`translate(${CX} ${CY}) rotate(${a + kick})`}><path d="M-86 -24L300 -12L396 -7V7L300 12L-86 24Q-116 0 -86 -24Z" fill="#120605" opacity={0.4} transform="translate(10 16)" /><path d="M-86 -24L300 -12L396 -7V7L300 12L-86 24Q-116 0 -86 -24Z" fill="url(#br)" stroke={K} strokeWidth={5.5} strokeLinejoin="round" /><path d="M-60 -11L290 -4" stroke="#fff6da" strokeWidth={6} strokeLinecap="round" opacity={0.8} /><path d="M340 -16H398V16H340Z" fill="url(#cp)" stroke={K} strokeWidth={4.5} /><circle cx={190} r={12} fill="#7a4a12" stroke={K} strokeWidth={4} /></g>
        <circle cx={CX} cy={CY} r={56} fill="url(#br)" stroke={K} strokeWidth={6} /><circle cx={CX} cy={CY} r={24} fill="#c9434e" stroke={K} strokeWidth={5} /><circle cx={CX - 8} cy={CY - 9} r={7} fill="#fff" opacity={0.8} />
        {/* elektromagnet pada tapak */}
        <rect y={CY + 90} width={W} height={200} fill="url(#wd)" /><path d={`M0 ${CY + 90}H${W}`} stroke="url(#br)" strokeWidth={14} />{[430, 1290].map((x, i) => <g key={x}><rect x={x - 90} y={CY + 118} width={180} height={104} rx={12} fill="url(#cp)" stroke={K} strokeWidth={6} />{Array.from({length: 11}, (_, k) => <path key={k} d={`M${x - 74 + k * 15} ${CY + 122}V${CY + 218}`} stroke={K} strokeWidth={3.6} opacity={0.6} />)}<rect x={x - 112} y={CY + 108} width={24} height={124} rx={6} fill="url(#br)" stroke={K} strokeWidth={5} /><rect x={x + 88} y={CY + 108} width={24} height={124} rx={6} fill="url(#br)" stroke={K} strokeWidth={5} />{!land && [0, 1].map((k) => <path key={k} d={`M${x - 60 + k * 0} ${CY + 104 - k * 18}Q${x} ${CY + 76 - k * 26} ${x + 60} ${CY + 104 - k * 18}`} stroke="#9fe6ff" strokeWidth={5} fill="none" opacity={(1 - g) * 0.8 * (i ? 1 : 0.8)} />)}</g>)}
        {[80, 700, 1100, 1560, 1840].map((x) => <g key={x}><circle cx={x} cy={CY + 170} r={19} fill="url(#br)" stroke={K} strokeWidth={5} /><path d={`M${x - 11} ${CY + 163}L${x + 11} ${CY + 177}`} stroke={K} strokeWidth={5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
