import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(83), CY = 540;
const DATA = Array.from({length: 120}, () => ({x: r() * W, y: CY + (r() - 0.5) * 360, w: 14 + r() * 70, p: r(), c: Math.floor(r() * 3), k: 1 + Math.floor(r() * 2)}));
const SL = Array.from({length: 240}, () => [r() * W, r() * H, 20 + r() * 90, r()]);
/** Zip denim dengan mangga tembaga: gelangsar terbuka mendedahkan aliran data bercahaya, kemudian ditutup rapat. */
export const Y050ZipperLock: React.FC = () => {
  const t = useT(), op = ss(0.06, 0.4, t) - ss(0.52, 0.9, t), SX = 1660 - 1230 * op;
  const gap = (x: number) => { const d = x - SX; if (d <= 0) return 0; const k = Math.min(1, d / 420); return 158 * (k * k * (3 - 2 * k)) * Math.min(1, 0.25 + op * 1.3) + Math.min(14, d * 0.2); };
  const xs = Array.from({length: 65}, (_, i) => i * 30), up = xs.map((x) => `${x} ${(CY - gap(x)).toFixed(1)}`), lo = xs.map((x) => `${x} ${(CY + gap(x)).toFixed(1)}`);
  const teeth = Array.from({length: 76}, (_, i) => i * 26 - 10);
  const pull = 6 * wave(t, 4) * (op > 0.01 && op < 0.99 ? 1 : 0.3) + (t < 0.5 ? 18 : -18) * Math.sin(Math.PI * Math.min(1, Math.max(0, op))) ;
  return (
    <AbsoluteFill style={{background: '#22406e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="dn" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><rect width="12" height="12" fill="#2f5790" /><rect width="12" height="5" fill="#3d6aa8" /><rect width="12" height="1.6" y="2" fill="#7ea3d2" opacity="0.6" /><rect width="2" height="12" fill="#1f3d6c" opacity="0.5" /></pattern>
          <linearGradient id="tu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2140" stopOpacity="0.55" /><stop offset="0.4" stopColor="#0f2140" stopOpacity="0" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.1" /><stop offset="1" stopColor="#0f2140" stopOpacity="0.4" /></linearGradient>
          <linearGradient id="td" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#0f2140" stopOpacity="0.65" /><stop offset="0.4" stopColor="#0f2140" stopOpacity="0" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.08" /><stop offset="1" stopColor="#0f2140" stopOpacity="0.4" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe0b8" /><stop offset="0.35" stopColor="#d98a4c" /><stop offset="1" stopColor="#7a3d17" /></linearGradient>
          <linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6c4" /><stop offset="0.45" stopColor="#d07f42" /><stop offset="1" stopColor="#6e3412" /></linearGradient>
          <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#02101c" /><stop offset="0.5" stopColor="#06384a" /><stop offset="1" stopColor="#02101c" /></linearGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#0a1730" stopOpacity="0" /><stop offset="1" stopColor="#0a1730" stopOpacity="0.55" /></radialGradient>
        </defs>
        {/* dalam */}
        <rect y={CY - 200} width={W} height={400} fill="url(#dp)" />
        {DATA.map((d, i) => { const P = W + 200, x = (d.x + t * P * d.k) % P - 100; return x > SX - 80 && <rect key={i} x={x} y={d.y} width={d.w} height={9} rx={4.5} fill={['#4dffd2', '#6fd0ff', '#ffe08a'][d.c]} opacity={0.55 + 0.4 * wave(t, 2, d.p)} />; })}
        {/* kain */}
        {[[up, 0, 'url(#tu)', -1], [lo, H, 'url(#td)', 1]].map(([e, y, sh, s]) => { const E = e as string[]; return <g key={y as number}><path d={`M0 ${y}L${E.join('L')}L${W} ${y}Z`} fill="url(#dn)" /><path d={`M0 ${y}L${E.join('L')}L${W} ${y}Z`} fill={sh as string} /><path d={`M${E.join('L')}`} fill="none" stroke="#16294c" strokeWidth={64} opacity={0.9} transform={`translate(0 ${(s as number) * 32})`} /><path d={`M${E.join('L')}`} fill="none" stroke="#24416f" strokeWidth={56} transform={`translate(0 ${(s as number) * 34})`} />
          <path d={`M${E.join('L')}`} fill="none" stroke="#0d1c38" strokeWidth={7} strokeDasharray="30 16" transform={`translate(3 ${(s as number) * 92 + 4})`} opacity={0.5} /><path d={`M${E.join('L')}`} fill="none" stroke="#f0a35c" strokeWidth={7} strokeDasharray="30 16" strokeLinecap="round" transform={`translate(0 ${(s as number) * 92})`} /><path d={`M${E.join('L')}`} fill="none" stroke="#f0a35c" strokeWidth={7} strokeDasharray="30 16" strokeLinecap="round" transform={`translate(0 ${(s as number) * 122})`} /></g>; })}
        {SL.map(([x, y, l, o], i) => Math.abs(y - CY) > 330 && <path key={i} d={`M${x} ${y}l${l * 0.85} ${-l * 0.5}`} stroke={o > 0.5 ? '#b9d2f0' : '#12274a'} strokeWidth={1.8} opacity={0.22} />)}
        {/* gigi */}
        {teeth.map((x, i) => { const s = i % 2 ? 1 : -1, g = gap(x), sl = (gap(x + 12) - gap(x - 12)) / 24, a = (Math.atan(sl) * 180) / Math.PI * s; return Math.abs(x - SX) > 26 && <g key={i} transform={`translate(${x} ${CY + s * g}) rotate(${a}) scale(1 ${s})`}><rect x={-10} y={-9} width={21} height={42} rx={5} fill="#3a1c08" opacity={0.6} transform="translate(2 3)" /><rect x={-10} y={-12} width={20} height={44} rx={5} fill="url(#cu)" /><rect x={-6} y={-9} width={5} height={36} rx={2.5} fill="#fff" opacity={0.5} /></g>; })}
        {/* gelangsar */}
        <g transform={`translate(${SX} ${CY})`}>
          <path d="M-70 -56Q-20 -92 66 -70Q94 -40 94 0T66 70Q-20 92 -70 56Q-92 0 -70 -56Z" fill="#0a1730" opacity={0.5} transform="translate(8 14)" /><path d="M-70 -56Q-20 -92 66 -70Q94 -40 94 0T66 70Q-20 92 -70 56Q-92 0 -70 -56Z" fill="url(#cv)" stroke="#5e2d0e" strokeWidth={4} /><path d="M-58 -46Q-14 -76 56 -58" stroke="#fff4e0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /><rect x={-44} y={-17} width={92} height={34} rx={17} fill="#5e2d0e" /><rect x={-38} y={-15} width={80} height={22} rx={11} fill="url(#cu)" />
          {/* mangga sebagai penarik */}
          <g transform={`rotate(${pull})`}><path d="M-40 150V60A44 44 0 0 1 48 60V150" fill="none" stroke="#0a1730" strokeWidth={26} opacity={0.4} transform="translate(8 12)" /><path d="M-40 150V56A44 44 0 0 1 48 56V150" fill="none" stroke="#59646e" strokeWidth={24} /><path d="M-40 150V56A44 44 0 0 1 48 56V150" fill="none" stroke="#dfe7ec" strokeWidth={13} /><rect x={-88} y={136} width={184} height={150} rx={24} fill="#0a1730" opacity={0.45} transform="translate(9 14)" /><rect x={-88} y={136} width={184} height={150} rx={24} fill="url(#cv)" stroke="#5e2d0e" strokeWidth={4} /><path d="M-72 160Q-70 150 -58 150H50" stroke="#fff4e0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /><circle cx={4} cy={200} r={19} fill="#3a1c08" /><path d="M-4 204L-10 248H18L12 204Z" fill="#3a1c08" />{[-74, 82].map((x) => [150, 272].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#5e2d0e" />))}</g>
        </g>
        <rect width={W} height={H} fill="url(#vg)" /><path d="" stroke={`rgb(0,0,${Math.round(TAU)})`} />
      </svg>
    </AbsoluteFill>
  );
};
