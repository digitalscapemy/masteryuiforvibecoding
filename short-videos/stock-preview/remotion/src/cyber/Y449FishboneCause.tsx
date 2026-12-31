import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: rajah tulang ikan punca insiden. Isyarat bergerak dari hujung tulang ke tulang belakang lalu ke kepala. */
const BY = 600, HX = 1500, TX = 300, RIB = Array.from({length: 5}, (_, i) => ({x: 1330 - i * 212, l: 300 - i * 34 + (i === 0 ? -30 : 0)}));
const ICO = [<path key="0" d="M-20 -14H20V12H-20ZM-28 18H28" />, <path key="1" d="M-18 -20H18V20H-18ZM-18 0H18M-8 -10H-7M-8 10H-7" />, <path key="2" d="M-24 14A14 14 0 0 1 -14 -10A18 18 0 0 1 18 -8A12 12 0 0 1 22 14Z" />, <path key="3" d="M-24 -14H24V14H-24ZL0 4L24 -14" />, <path key="4" d="M-12 -22H12V22H-12ZM-3 15H3" />, <path key="5" d="M0 -22V22M-22 0H22M-14 -14L14 14M14 -14L-14 14" />, <path key="6" d="M-20 -6V18H20V-6ZM-12 -6V-14A12 12 0 0 1 12 -14V-6" />, <path key="7" d="M-22 0A22 10 0 0 1 22 0A22 10 0 0 1 -22 0V14A22 10 0 0 0 22 14V0" />, <path key="8" d="M-20 12L-6 -8L6 4L20 -14" />, <path key="9" d="M-6 -20V-4H-18V20H18V-4H6V-20Z" />];
export const Y449FishboneCause: React.FC = () => {
  const t = useT(), sway = (x: number) => 15 * wave(t, 1, (x - HX) / 1800) * Math.min(1, (HX - x) / 700), yb = (x: number) => BY + sway(x), gl = (p: number, w = 0.05) => { const d = Math.abs((((t * 2 - p) % 1) + 1.5) % 1 - 0.5); return Math.exp(-((d / w) ** 2)); };
  const spine = Array.from({length: 40}, (_, i) => { const x = TX + ((HX - 60 - TX) * i) / 39; return `${x} ${yb(x).toFixed(1)}`; }).join('L'), head = Math.max(gl(0.95, 0.07), 0);
  const tail = 24 * wave(t, 1, 0.28);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#164a94'}}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#2360b4" /><stop offset="1" stopColor="#0e346e" /></radialGradient><radialGradient id="hg"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#9cc4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.17} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#9cc4ff" strokeWidth={i % 5 ? 1 : 2.2} opacity={0.17} />)}
      <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#dbeaff" strokeWidth={4} opacity={0.7} /><rect x={54} y={54} width={1812} height={972} fill="none" stroke="#dbeaff" strokeWidth={1.6} opacity={0.5} />
      <g stroke="#dbeaff" fill="none" strokeWidth={2.4} opacity={0.65}><path d={`M${TX} 950H${HX + 250}M${TX} 934V966M${HX + 250} 934V966`} />{RIB.map((r) => <path key={r.x} d={`M${r.x} 940V960M${r.x} ${BY + 60}V930`} strokeDasharray="6 9" />)}<rect x={1620} y={880} width={226} height={126} /><path d="M1620 922H1846M1620 964H1846M1720 880V1006" /><path d="M1640 902H1700M1740 902H1820M1640 944H1690M1740 944H1800M1640 986H1704M1740 986H1826" strokeWidth={6} opacity={0.6} /></g>
      <circle cx={HX} cy={BY} r={330} fill="url(#hg)" opacity={head * 0.8} />
      {/* ekor */}
      <g stroke="#f2f8ff" strokeWidth={7} fill="none" strokeLinejoin="round"><path d={`M${TX} ${yb(TX)}L${TX - 160} ${yb(TX) - 150 + tail}Q${TX - 96} ${yb(TX) + tail * 0.6} ${TX - 160} ${yb(TX) + 150 + tail}Z`} fill="#dbeaff" fillOpacity={0.1} />{[-0.7, -0.35, 0, 0.35, 0.7].map((k) => <path key={k} d={`M${TX} ${yb(TX)}L${TX - 126} ${yb(TX) + 150 * k + tail * 0.8}`} strokeWidth={3} opacity={0.7} />)}</g>
      <path d={`M${spine}`} stroke="#f2f8ff" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${spine}`} stroke="#ffd98a" strokeWidth={9} strokeDasharray="90 480" strokeDashoffset={-570 * 4 * t} fill="none" strokeLinecap="round" />
      {/* tulang */}
      {RIB.flatMap((r, i) => [-1, 1].map((s) => { const k = i * 2 + (s > 0 ? 1 : 0), p0 = 0.02 + (4 - i) * 0.1 + (s > 0 ? 0.05 : 0), y0 = yb(r.x), ex = r.x - r.l * 0.62 + 10 * wave(t, 1, 0.1 * i), ey = y0 + s * r.l, g = gl(p0), g2 = gl(p0 + 0.12); const q = (u: number) => [r.x + (ex - r.x) * u, y0 + (ey - y0) * u]; return <g key={k}>
        <path d={`M${r.x} ${y0}L${ex} ${ey}`} stroke="#f2f8ff" strokeWidth={8} strokeLinecap="round" /><path d={`M${ex} ${ey}L${r.x} ${y0}`} stroke="#ffd98a" strokeWidth={9} strokeDasharray={`70 ${r.l * 2}`} strokeDashoffset={-((((t * 2 - p0 + 0.02) % 1) + 1) % 1) * (r.l * 2 + 70)} strokeLinecap="round" />
        {[0.36, 0.66].map((u, m) => { const b = q(u); return <g key={m}><path d={`M${b[0]} ${b[1]}H${b[0] - 92 + m * 14}`} stroke="#dbeaff" strokeWidth={4.5} /><circle cx={b[0] - 92 + m * 14} cy={b[1]} r={8} fill={g2 > 0.4 ? '#ffd98a' : '#164a94'} stroke="#f2f8ff" strokeWidth={4} /></g>; })}
        <circle cx={ex} cy={ey} r={90} fill="url(#hg)" opacity={g} /><circle cx={ex} cy={ey} r={46} fill={g > 0.4 ? '#ffcf6a' : '#1a4f9c'} stroke="#f2f8ff" strokeWidth={6} /><g transform={`translate(${ex} ${ey})`} stroke={g > 0.4 ? '#12356b' : '#f2f8ff'} strokeWidth={5.5} fill="none" strokeLinejoin="round" strokeLinecap="round">{ICO[k]}</g></g>; }))}
      {/* kepala */}
      <g transform={`translate(${HX} ${BY})`} stroke="#f2f8ff" strokeWidth={8} fill="none" strokeLinejoin="round"><path d="M-70 -138C60 -170 210 -90 262 0C210 90 60 170 -70 138C-20 60 -20 -60 -70 -138Z" fill={head > 0.35 ? '#ffb95e' : '#1f59aa'} fillOpacity={head > 0.35 ? 0.35 + 0.5 * head : 0.75} /><path d="M262 0L176 14" /><path d="M-36 -96C6 -40 6 40 -36 96M-6 -112C44 -48 44 48 -6 112" strokeWidth={4} opacity={0.7} />
        <circle cx={128} cy={-40} r={30} fill="#0e346e" /><circle cx={128 + 6 * Math.cos(TAU * t)} cy={-40 + 6 * Math.sin(TAU * t)} r={11} fill={head > 0.35 ? '#ffd98a' : '#f2f8ff'} stroke="none" /></g>
      {[0, 1, 2, 3].map((i) => { const e = (t * 2 + i / 4) % 1; return <circle key={i} cx={1800 + 16 * wave(t, 2, i * 0.3)} cy={560 - 420 * e} r={9 + i * 5} stroke="#dbeaff" strokeWidth={4} fill="none" opacity={Math.sin(Math.PI * e) * 0.8} />; })}
    </svg>
  );
};
