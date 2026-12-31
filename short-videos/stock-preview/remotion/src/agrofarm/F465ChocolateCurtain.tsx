import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Makro: biskut lalu di bawah tirai coklat cair, keluar bersalut kilat, kemudian dihias garis zigzag krim. */
const D = 420, STEP = 5, BY = 700, C1 = 760, C2 = 1440, BW = 300, BH = 104;
const top = BY - BH;
const drip = (x: number, t: number, k: number, ph: number) => 26 + 10 * wave(t, k, ph) + ((x * 7) % 13);
const Bis: React.FC = () => (
  <g><path d={`M${-BW / 2 + 16} ${top + 8}H${BW / 2 - 16}Q${BW / 2 + 4} ${top + 10} ${BW / 2 + 2} ${top + 40}V${BY - 24}Q${BW / 2} ${BY} ${BW / 2 - 20} ${BY}H${-BW / 2 + 20}Q${-BW / 2} ${BY} ${-BW / 2 - 2} ${BY - 24}V${top + 40}Q${-BW / 2 - 4} ${top + 10} ${-BW / 2 + 16} ${top + 8}Z`} fill="url(#bis)" />
    <path d={`M${-BW / 2 + 6} ${top + 54}H${BW / 2 - 6}`} stroke="#fff0cf" strokeWidth={24} /><path d={`M${-BW / 2 + 4} ${top + 42}q18 -7 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0`} stroke="#b06f33" strokeWidth={4} fill="none" /><path d={`M${-BW / 2 + 4} ${top + 68}q18 6 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0`} stroke="#b06f33" strokeWidth={4} fill="none" />
    {Array.from({length: 11}, (_, i) => <circle key={i} cx={-BW / 2 + 28 + i * 24} cy={(i % 2 ? top + 24 : BY - 16)} r={3.4} fill="#a5632b" />)}</g>
);
const Coat: React.FC<{t: number; i: number}> = ({t, i}) => {
  const L = -BW / 2 - 12, R = BW / 2 + 12, n = 9; let d = `M${L} ${BY - 4}V${top + 34}Q${L} ${top - 12} ${L + 46} ${top - 14}H${R - 46}Q${R} ${top - 12} ${R} ${top + 34}V${BY - 4}`;
  for (let k = n - 1; k >= 0; k--) { const x1 = L + ((R - L) * (k + 1)) / n, x0 = L + ((R - L) * k) / n, m = (x0 + x1) / 2, h = drip(k * 31 + i * 17, 0, 1, 0) * (k % 2 ? 0.45 : 0.9) * 0.6; d += `C${x1} ${BY + h} ${m + 6} ${BY + h + 8} ${m} ${BY + h}C${m - 6} ${BY + h + 6} ${x0 + 2} ${BY + 4} ${x0} ${BY - 2}`; }
  return <g><path d={d + 'Z'} fill="url(#choc)" /><path d={`M${L + 18} ${top + 40}Q${L + 18} ${top + 6} ${L + 56} ${top + 4}H${R - 90}`} stroke="#d69a6c" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} /><path d={`M${L + 30} ${top + 40}V${BY - 40}`} stroke="#a5653b" strokeWidth={12} strokeLinecap="round" opacity={0.55} /><path d={`M${R - 66} ${top + 4}h22`} stroke="#ffe0c0" strokeWidth={8} strokeLinecap="round" /><path d={`M${L + 60} ${BY - 12}H${R - 30}`} stroke="#7a3f20" strokeWidth={6} opacity={0.5} strokeLinecap="round" /></g>;
};
const ZIG = (() => { let d = ''; const n = 14; for (let i = 0; i <= n * 8; i++) { const u = i / (n * 8), x = -BW / 2 + 8 + u * (BW - 16), y = top - 11 + 15 * Math.sin(u * n * Math.PI) ; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y + 6).toFixed(1)}`; } return d; })();

export const F465ChocolateCurtain: React.FC = () => {
  const t = useT(), off = (t * STEP * D) % D, items = Array.from({length: 7}, (_, i) => ({x: i * D - 380 + off, i: (((i - Math.floor(t * STEP)) % STEP) + STEP) % STEP}));
  const under = (x: number) => items.some((q) => Math.abs(q.x - x) < BW / 2 + 6);
  const cw = 118, hit = under(C1);
  const nz = C2 + 0, near = items.find((q) => Math.abs(q.x - C2) < BW / 2 - 8), zy = near ? top - 5 + 15 * Math.sin(((C2 - near.x + BW / 2 - 8) / (BW - 16)) * 14 * Math.PI) : top;
  return (
    <AbsoluteFill style={{background: '#f3c9ae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9dcc6" /><stop offset="0.65" stopColor="#f0b999" /><stop offset="1" stopColor="#c98264" /></linearGradient>
          <linearGradient id="bis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c27c" /><stop offset="0.6" stopColor="#dc9a52" /><stop offset="1" stopColor="#a86630" /></linearGradient>
          <linearGradient id="choc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c3f22" /><stop offset="0.35" stopColor="#552711" /><stop offset="1" stopColor="#2c1107" /></linearGradient>
          <linearGradient id="cur"><stop offset="0" stopColor="#2c1107" /><stop offset="0.14" stopColor="#8a4a29" /><stop offset="0.24" stopColor="#d39a6e" /><stop offset="0.32" stopColor="#6c3419" /><stop offset="0.62" stopColor="#4a200e" /><stop offset="0.82" stopColor="#8a4a29" /><stop offset="1" stopColor="#2a1006" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c9d2d6" /><stop offset="1" stopColor="#7d8a92" /></linearGradient>
          <linearGradient id="sv"><stop offset="0" stopColor="#8d9aa1" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="1" stopColor="#77858d" /></linearGradient>
          <clipPath id="L"><rect x={-600} width={600 + C1} height={H} /></clipPath><clipPath id="R"><rect x={C1} width={1600} height={H} /></clipPath><clipPath id="Z"><rect x={C2} width={900} height={H} /></clipPath>
          <radialGradient id="lt" cx="0.7" cy="0.15" r="0.7"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lt)" />
        {Array.from({length: 13}, (_, i) => <circle key={i} cx={90 + i * 150} cy={150 + ((i * 97) % 300)} r={(40 + ((i * 53) % 60)) * (1 + 0.06 * wave(t, 1, i * 0.13))} fill="#fff" opacity={0.1} />)}
        {/* dulang bawah dan pulangan coklat */}
        <path d={`M430 900H1160L1110 1010H480Z`} fill="url(#st)" /><path d={`M452 ${914 + 2 * wave(t, 3)}q88 -12 176 0t176 0t176 0t158 0L1108 996H482Z`} fill="url(#choc)" />
        {Array.from({length: 4}, (_, i) => { const q = (i / 4 + t * 5) % 1; return <path key={i} d={`M${C1 - 60 - q * 220} 924A${60 + q * 220} ${10 + q * 14} 0 0 0 ${C1 + 60 + q * 220} 924`} stroke="#b97850" strokeWidth={5 * (1 - q) + 1} fill="none" opacity={Math.sin(Math.PI * q)} />; })}
        {/* tirai di bawah sawat: jatuh berjurai */}
        {Array.from({length: 11}, (_, i) => { const x = C1 - cw + 12 + (i * (2 * cw - 24)) / 10, w = 9 + 4 * wave(t, 5, i * 0.23); return <g key={i}><path d={`M${x - w - 4} ${BY + 8}C${x - w * 0.6} ${BY + 80} ${x - w * 0.5} 860 ${x - w * 0.8} 922H${x + w * 0.8}C${x + w * 0.5} 860 ${x + w * 0.6} ${BY + 80} ${x + w + 4} ${BY + 8}Z`} fill="#4a200e" /><path d={`M${x - 2} ${BY + 20}V915`} stroke="#b97850" strokeWidth={3} strokeDasharray="60 40" strokeDashoffset={-t * 100 * 20 - i * 23} opacity={0.8} /></g>; })}
        {[[1010, 0], [1180, 0.3], [1330, 0.55], [1620, 0.8], [1770, 0.15]].map(([x, p], i) => { const q = (p + t * 5) % 1, y = BY + 40 + q * q * 420; return <path key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, q * 5)})`} d="M0 -22C8 -6 12 2 12 9A12 12 0 0 1 -12 9C-12 2 -8 -6 0 -22Z" fill="#4a200e" />; })}
        {/* tirai belakang item */}
        <path d={`M${C1 - cw} 250V${BY + 10}H${C1 + cw}V250Z`} fill="#35160a" />
        {/* sawat dawai */}
        <rect y={BY + 4} width={W} height={12} fill="#6f7c84" /><rect y={BY + 4} width={W} height={4} fill="#fff" opacity={0.8} />
        {Array.from({length: 50}, (_, i) => <g key={i} transform={`translate(${i * 42 - 60 + (off % 42)} ${BY + 10})`}><circle r={8} fill="#8d9aa1" /><circle r={8} cx={-2} cy={-3} fill="#e6edf0" opacity={0.6} /></g>)}
        {[150, 1250, 1680].map((x, i) => <g key={i} transform={`translate(${x} ${BY + 66})`}><circle r={44} fill="url(#sv)" /><circle r={44} fill="none" stroke="#5f6d75" strokeWidth={4} /><g transform={`rotate(${t * 360 * 7})`}>{[0, 1, 2].map((k) => <rect key={k} x={-5} y={-32} width={10} height={20} rx={5} fill="#5f6d75" transform={`rotate(${k * 120})`} />)}</g><circle r={9} fill="#5f6d75" /></g>)}
        <g clipPath="url(#L)">{items.map((q, i) => <g key={i} transform={`translate(${q.x} 0)`}><ellipse cy={BY + 10} rx={150} ry={9} fill="#5a2a14" opacity={0.3} /><Bis /></g>)}</g>
        <g clipPath="url(#R)">{items.map((q, i) => <g key={i} transform={`translate(${q.x} 0)`}><Coat t={t} i={q.i} /></g>)}</g>
        <g clipPath="url(#Z)">{items.map((q, i) => <g key={i} transform={`translate(${q.x} 0)`}><path d={ZIG} stroke="#c9a27c" strokeWidth={12} fill="none" strokeLinejoin="round" transform="translate(2 4)" opacity={0.6} /><path d={ZIG} stroke="#fff7e8" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>)}</g>
        {/* tirai hadapan */}
        {(() => { const e = BY + 6, w = (y: number, s: number) => C1 + s * (cw - 12 * Math.sin(((y - 250) / 450) * Math.PI) + 4 * wave(t, 4, y / 300)); const ys = Array.from({length: 13}, (_, i) => 250 + ((e - 250) * i) / 12); return <g><path d={`M${ys.map((y) => `${w(y, -1).toFixed(1)} ${y}`).join('L')}L${ys.slice().reverse().map((y) => `${w(y, 1).toFixed(1)} ${y}`).join('L')}Z`} fill="url(#cur)" opacity={0.97} />
          {Array.from({length: 9}, (_, i) => { const x = C1 - 92 + i * 23; return <path key={i} d={`M${x} 256C${x + 6 * wave(t, 3, i * 0.2)} 400 ${x - 6 * wave(t, 3, i * 0.31)} 540 ${x} ${e}`} stroke={i === 2 ? '#ffe0c0' : i % 2 ? '#a5653b' : '#2a1006'} strokeWidth={i === 2 ? 7 : 5} strokeDasharray="110 50 60 30" strokeDashoffset={-t * 250 * 10 - i * 60} strokeLinecap="round" fill="none" opacity={0.6} />; })}
          {hit && <path opacity={0.0} d={`M${C1 - cw - 14} ${top + 12}C${C1 - cw + 10} ${top - 14} ${C1 - 40} ${top - 6} ${C1} ${top - 8}C${C1 + 50} ${top - 6} ${C1 + cw - 10} ${top - 14} ${C1 + cw + 8} ${top - 10}V${top + 14}H${C1 - cw - 10}Z`} fill="#552711" />}</g>; })()}
        {/* corong */}
        <path d={`M${C1 - 210} 60H${C1 + 210}L${C1 + 150} 214H${C1 - 150}Z`} fill="url(#sv)" /><rect x={C1 - 232} y={36} width={464} height={34} rx={12} fill="url(#st)" /><rect x={C1 - 156} y={208} width={312} height={48} rx={10} fill="url(#st)" /><path d={`M${C1 - 128} 254H${C1 + 128}`} stroke="#35160a" strokeWidth={8} /><path d={`M${C1 - 150} 86L${C1 - 108} 196`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85} />
        {/* muncung zigzag */}
        {near && <path d={`M${nz} 470C${nz + 3} 520 ${nz} ${zy - 30} ${nz} ${zy + 2}`} stroke="#fff7e8" strokeWidth={9} strokeLinecap="round" fill="none" />}
        <g transform={`translate(0 ${2 * wave(t, 35)})`}><rect x={nz - 13} y={-20} width={26} height={360} fill="url(#sv)" /><path d={`M${nz - 62} 270H${nz + 62}V380Q${nz + 60} 410 ${nz + 14} 440L${nz + 9} 474H${nz - 9}L${nz - 14} 440Q${nz - 60} 410 ${nz - 62} 380Z`} fill="#fff7e8" /><path d={`M${nz + 20} 270H${nz + 62}V380Q${nz + 60} 410 ${nz + 14} 440Z`} fill="#dcb793" opacity={0.6} /><rect x={nz - 72} y={252} width={144} height={30} rx={9} fill="url(#st)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
