import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Line art dua warna: tin penyembur antivirus menyembur kabus titik; pepijat bergerak masuk lalu terbalik. */
const INK = '#1c2b52', MI = '#7fdcb8', R = mulberry32(257);
const DOT = Array.from({length: 130}, () => ({p: R(), a: (R() - 0.5) * 0.62, k: 3 + Math.floor(R() * 2), v: 0.75 + R() * 0.4, r: 4 + R() * 12, f: R() > 0.5}));
const BUGS = [{y: 330, p: 0, s: 1}, {y: 560, p: 0.36, s: 1.2}, {y: 760, p: 0.68, s: 0.9}];
const Bug: React.FC<{l: number; dead: number}> = ({l, dead}) => (
  <g stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">{[-1, 1].map((s) => [-34, 0, 34].map((x, i) => <path key={`${s}${i}`} d={`M${x} ${s * 32}L${x - 14 + 9 * Math.sin(l + i * 2 + (s > 0 ? 3 : 0)) * (1 - dead)} ${s * (56 - 14 * dead)}L${x - 24 + 15 * Math.sin(l + i * 2 + (s > 0 ? 3 : 0)) * (1 - dead) + 20 * dead} ${s * (78 - 34 * dead)}`} />))}
    <ellipse rx={66} ry={42} fill="#fffdf5" /><path d="M-60 0H62M10 -41C26 -16 26 16 10 41" /><circle cx={-28} cy={-18} r={8} fill={MI} /><circle cx={-28} cy={18} r={8} fill={MI} /><circle cx={0} cy={-22} r={6} fill={INK} /><circle cx={0} cy={22} r={6} fill={INK} /><path d="M62 -24C92 -26 92 26 62 24" fill={INK} /><path d={`M84 -14C104 -30 112 -30 122 ${-38 + 5 * Math.sin(l)}M84 14C104 30 112 30 122 ${38 + 5 * Math.sin(l)}`} />{dead > 0.5 ? <path d="M66 -12l12 12M78 -12l-12 12" stroke="#fffdf5" strokeWidth={4} /> : <circle cx={76} cy={-6} r={4} fill="#fffdf5" stroke="none" />}</g>
);

export const Y257SprayCan: React.FC = () => {
  const t = useT(), NX = 640, NY = 356, sh = wave(t, 40) * 1.5, press = 5 + 2 * wave(t, 20);
  return (
    <AbsoluteFill style={{background: '#fdf9ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke={INK} strokeWidth="1.2" fill="none" opacity="0.07" /></pattern><pattern id="h" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" stroke={INK} strokeWidth="3" /></pattern><radialGradient id="m" cx="0" cy="0.5" r="1"><stop offset="0" stopColor={MI} stopOpacity="0.75" /><stop offset="1" stopColor={MI} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="#fdf9ec" /><rect width={W} height={H} fill="url(#g)" />
        <circle cx={1200} cy={540} r={380} fill={MI} opacity={0.16} /><circle cx={1200} cy={540} r={380} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="3 16" strokeLinecap="round" transform={`rotate(${360 * t / 8 * 0} 1200 540)`} strokeDashoffset={-t * 19 * 12} />
        <path d="M90 950H1830" stroke={INK} strokeWidth={6} strokeLinecap="round" /><path d="M200 972H760M840 972H900M1100 972H1700" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
        {/* kabus */}
        <path d={`M${NX} ${NY}C${NX + 260} ${NY - 60 + 8 * wave(t, 4)} ${NX + 620} ${NY - 210} ${NX + 900} ${NY - 190 + 20 * wave(t, 3)}C${NX + 1010} ${NY + 60} ${NX + 990} ${NY + 330} ${NX + 880} ${NY + 470 + 18 * wave(t, 3, 0.3)}C${NX + 560} ${NY + 330} ${NX + 260} ${NY + 90} ${NX} ${NY + 14}Z`} fill="url(#m)" />
        {DOT.map((d, i) => { const u = (d.p + t * d.k) % 1, e = 1 - (1 - u) ** 1.6, a = d.a + 0.16, l = 940 * d.v * e, r = d.r * (0.35 + 0.9 * u) * Math.min(1, (1 - u) * 5); return <circle key={i} cx={NX + 14 + Math.cos(a) * l} cy={NY + Math.sin(a) * l + 40 * u * u} r={r} fill={d.f ? MI : '#fffdf5'} stroke={INK} strokeWidth={d.f ? 0 : 3} opacity={0.95} />; })}
        {/* pepijat */}
        {BUGS.map((b, i) => { const u = (b.p + t) % 1; let x: number, y = b.y, r = 180, o = 1, dead = 0; if (u < 0.5) { x = 2010 - (2010 - 1330) * (u / 0.5); } else { const q = (u - 0.5) / 0.5; x = 1330 + 90 * (1 - (1 - Math.min(1, q * 3)) ** 2); dead = Math.min(1, q * 5); r = 180 + 0; y = b.y + (q > 0.15 ? (918 - b.y) * Math.min(1, ((q - 0.15) / 0.28) ** 2) : 0) - 46 * Math.sin(Math.PI * Math.min(1, q / 0.15)); o = q > 0.84 ? (1 - q) / 0.16 : 1; } const fx = dead ? -1 : 1; return <g key={i} transform={`translate(${x} ${y + (u < 0.5 ? 12 * wave(t, 6, b.p) : 0)}) scale(${b.s} ${b.s * (dead ? 1 - 1.55 * dead : 1)}) rotate(${r})`} opacity={o} data-f={fx}><Bug l={t * 6.2832 * 14 + i} dead={dead} />{dead > 0 && dead < 1 ? null : null}</g>; })}
        {BUGS.map((b, i) => { const q = (((b.p + t) % 1) - 0.5) / 0.12; return q > 0 && q < 1 ? <g key={i} stroke={INK} strokeWidth={7} strokeLinecap="round">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`translate(1350 ${b.y}) rotate(${a})`} d={`M${100 + 60 * q} 0h${44 * (1 - q)}`} />)}</g> : null; })}
        {/* tin */}
        <g transform={`translate(${430 + sh} 950)`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-150 -14V-440C-150 -500 -96 -506 -70 -520H70C96 -506 150 -500 150 -440V-14Q150 0 130 0H-130Q-150 0 -150 -14Z" fill="#fffdf5" /><path d="M66 -4V-512C96 -506 150 -500 150 -440V-14Q150 0 130 0H66Z" fill="url(#h)" stroke="none" opacity={0.42} />
          <path d="M-150 -396H150V-96H-150Z" fill={MI} /><path d="M92 -396H150V-96H92Z" fill="url(#h)" stroke="none" opacity={0.5} /><path d="M-150 -396H150M-150 -96H150" /><path d="M-150 -40H150M-150 -444H150" strokeWidth={5} />
          <path d="M0 -356C34 -338 58 -336 80 -338C82 -264 60 -206 0 -172C-60 -206 -82 -264 -80 -338C-58 -336 -34 -338 0 -356Z" fill="#fffdf5" /><path d="M-32 -264L-6 -236L38 -296" strokeWidth={14} fill="none" />
          <path d="M-60 -520V-548H60V-520" fill="#fffdf5" /><path d={`M-40 -548V${-606 + press}Q-40 ${-630 + press} -14 ${-630 + press}H60Q80 ${-630 + press} 80 ${-612 + press}V${-578 + press}H50V-548Z`} fill={INK} /><path d={`M80 ${-608 + press}H196V${-582 + press}H80Z`} fill="#fffdf5" /><path d={`M-14 ${-612 + press}H40`} stroke="#fffdf5" strokeWidth={7} />
          <path d="M-116 -370V-130" stroke="#fffdf5" strokeWidth={12} opacity={0.9} />
        </g>
        {[[200, 250], [960, 130], [1740, 170], [880, 860]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + 0.3 * wave(t, 2, i * 0.25)})`} d="M0 -24V24M-24 0H24" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
