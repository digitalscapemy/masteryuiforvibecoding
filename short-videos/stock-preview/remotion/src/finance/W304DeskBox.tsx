import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kotak pejabat gaya plastisin: pasu, mug, bingkai, lampu dan pengokot melompat masuk, kotak menutup lalu bergerak keluar; kotak kosong seterusnya masuk. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const Lump: React.FC<{d: string; f: string; hi?: string}> = ({d, f, hi}) => <g><path d={d} fill={f} /><path d={d} fill="url(#sh304)" />{hi && <path d={hi} stroke="#fff" strokeOpacity={0.45} strokeWidth={12} strokeLinecap="round" fill="none" />}</g>;
const ITEMS: React.ReactNode[] = [
  <g key="p">{[-46, -22, 0, 24, 48].map((a, i) => <g key={a} transform={`translate(0 -40) rotate(${a})`}><Lump d="M0 0C-40 -60 -30 -140 0 -170C30 -140 40 -60 0 0Z" f={i % 2 ? '#4f9a5a' : '#6fb866'} /></g>)}<Lump d="M-66 -50C-66 -66 66 -66 66 -50L50 62C46 78 -46 78 -50 62Z" f="#e2704a" hi="M-44 -30L-36 30" /></g>,
  <g key="m"><path d="M58 -40C120 -50 120 40 54 34" stroke="#2f7f9e" strokeWidth={24} fill="none" /><Lump d="M-64 -66C-64 -80 64 -80 64 -66V56C64 76 -64 76 -64 56Z" f="#3b9dbf" hi="M-42 -44V26" /><ellipse cy={-68} rx={62} ry={15} fill="#5a2f1c" /></g>,
  <g key="f"><Lump d="M-86 -86C-86 -100 86 -100 86 -86V66C86 80 -86 80 -86 66Z" f="#c98a3d" hi="M-70 -66V30" /><rect x={-60} y={-66} width={120} height={110} rx={10} fill="#cfe9ea" /><path d="M-60 44V10L-20 -28L10 6L30 -14L60 20V44Z" fill="#5e9f86" /><circle cx={30} cy={-40} r={14} fill="#ffcf5c" /></g>,
  <g key="l"><path d="M0 70V-10L-46 -70" stroke="#5b4a8a" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Lump d="M-60 74C-60 54 60 54 60 74C60 88 -60 88 -60 74Z" f="#6f5ab0" /><Lump d="M-110 -40C-100 -110 -30 -120 -10 -76Z" f="#7d67c4" hi="M-90 -62C-80 -90 -56 -98 -40 -94" /></g>,
  <g key="b">{[['#d9534f', 0], ['#f0b84a', -36], ['#3f8f86', -70]].map(([c, y], i) => <g key={i} transform={`translate(${i * 8 - 8} ${y})`}><Lump d="M-90 34C-90 20 90 20 90 34V56C90 68 -90 68 -90 56Z" f={c as string} /><path d="M76 34V56" stroke="#fff5dc" strokeWidth={12} /></g>)}</g>,
];
export const W304DeskBox: React.FC = () => {
  const t = useT(), out = ss((t - 0.84) / 0.16), shut = ss((t - 0.7) / 0.1), BX = 620, BY = 610;
  const sq = ITEMS.reduce((a, _, i) => { const q = t - (0.12 + i * 0.11 + 0.1); return a + (q > 0 ? Math.sin(q * 110) * Math.exp(-q * 45) * 0.05 : 0); }, 0);
  const box = (dx: number, closed: number, full: boolean) => (
    <g transform={`translate(${BX + dx} ${BY}) rotate(${dx ? 2.4 * Math.sin(dx / 60) : 0} 0 280) translate(0 280) scale(${1 + sq} ${1 - sq}) translate(0 -280)`}>
      <ellipse cy={286} rx={400} ry={36} fill="#8a4f24" opacity={0.45} />
      <path d="M-270 -10L-220 -70H220L270 -10Z" fill="#6f4222" /><path d={`M-220 -70L-250 ${-70 - 150 * (1 - closed)}H250L220 -70Z`} fill="#b57e48" />
      {full && ITEMS.map((it, i) => { const q = (t - 0.12 - i * 0.11) / 0.1; if (q <= 0) return null; const e = Math.min(1, q), x = [-150, 130, -10, 90, -90][i], arc = -560 * (1 - e) * 1.25 + (1 - e) * e * -420, y = q >= 1 ? 40 + (i % 2) * 16 : arc + 40 * e; return <g key={i} transform={`translate(${x + (1 - e) * (i % 2 ? 330 : -260)} ${y + closed * 90}) rotate(${(1 - e) * (i % 2 ? 150 : -170) + (i % 2 ? 8 : -9)}) scale(${0.92 * Math.min(1, q * 5)})`}>{it}</g>; })}
      <Lump d="M-280 -8C-280 -22 280 -22 280 -8L262 262C260 286 -260 286 -262 262Z" f="#d99d5b" hi="M-244 30L-234 220" /><rect x={-84} y={70} width={168} height={52} rx={26} fill="#7a4a26" /><rect x={-84} y={70} width={168} height={18} rx={9} fill="#5a3218" />
      <path d={`M-280 -8L${-280 + closed * 285} ${-8 - 130 * Math.sin(closed * Math.PI) - 10}L${-210 + closed * 215} ${-60 - 60 * (1 - closed)}L-220 -66Z`} fill="#eab472" opacity={1} /><path d={`M280 -8L${280 - closed * 285} ${-8 - 130 * Math.sin(closed * Math.PI) - 10}L${210 - closed * 215} ${-60 - 60 * (1 - closed)}L220 -66Z`} fill="#c98d4e" />
      {closed > 0.9 && <rect x={-20} y={-66} width={40} height={90} rx={6} fill="#f7e2b8" opacity={(closed - 0.9) * 10} />}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f3cf7a'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg304" cx=".34" cy=".36" r=".8"><stop offset="0" stopColor="#ffe9b0" /><stop offset=".6" stopColor="#f3c969" /><stop offset="1" stopColor="#d99a3e" /></radialGradient><linearGradient id="sh304" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1206" stopOpacity=".42" /></linearGradient><linearGradient id="d304" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c7783c" /><stop offset="1" stopColor="#8f4d22" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg304)" /><path d="M0 822C400 808 1500 812 1920 824V1080H0Z" fill="url(#d304)" /><path d="M0 822C400 808 1500 812 1920 824V842C1500 830 400 826 0 840Z" fill="#e79a5a" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 + i * 60} ${890 + i * 48}C500 ${876 + i * 48} 1300 ${900 + i * 48} 1960 ${884 + i * 48}`} stroke="#7a3f1b" strokeOpacity={0.35} strokeWidth={6} fill="none" />)}
      {/* bekas getah pemadam dan klip kertas kekal di meja */}
      <g transform={`translate(1130 868) rotate(${3 * wave(t, 1)})`}><Lump d="M-60 -20C-60 -34 60 -34 60 -20V18C60 32 -60 32 -60 18Z" f="#ef8f9a" /><path d="M10 -31V29" stroke="#3b6fb0" strokeWidth={34} opacity={0.75} /></g>
      <g transform="translate(1310 900) rotate(-16)"><rect x={-130} y={-13} width={240} height={26} rx={9} fill="#f7c83e" /><path d="M110 -13L154 0L110 13Z" fill="#f6dcb0" /><path d="M140 -4L154 0L140 4Z" fill="#40312a" /><rect x={-150} y={-13} width={30} height={26} rx={8} fill="#ef8f9a" /></g>
      {out < 1 && box(out * 1700, shut, true)}{out > 0 && box((1 - out) * -1100, 0, false)}
    </svg></AbsoluteFill>
  );
};
