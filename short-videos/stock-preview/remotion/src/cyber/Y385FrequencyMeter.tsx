import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Meter analog bakelit: jarum kekerapan grid berayun ke zon merah, lampu amaran merah menyala, kemudian stabil. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const CX = 1240, CY = 760, R = 470;
const P = (a: number, r: number) => [CX + Math.sin((a * Math.PI) / 180) * r, CY - Math.cos((a * Math.PI) / 180) * r];
const arc = (a: number, b: number, r: number) => `M${P(a, r).join(' ')}A${r} ${r} 0 0 1 ${P(b, r).join(' ')}`;
export const Y385FrequencyMeter: React.FC = () => {
  const t = useT(), dev = ss(0.14, 0.34, t) - ss(0.62, 0.84, t), dip = Math.sin(Math.min(1, Math.max(0, (t - 0.08) / 0.12)) * Math.PI), a = 1.6 * wave(t, 3) - 11 * dip + dev * (40 + 4.5 * wave(t, 13) + 3 * wave(t, 21)) - 5 * Math.sin(Math.min(1, Math.max(0, (t - 0.84) / 0.12)) * Math.PI * 2) * (1 - ss(0.84, 0.96, t)), hot = a > 25, gl = hot ? 0.65 + 0.35 * wave(t, 10) : 0;
  const [nx, ny] = P(a, R - 34);
  return (
    <AbsoluteFill style={{background: '#151210'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a322d" /><stop offset="0.5" stopColor="#211b18" /><stop offset="1" stopColor="#0f0c0b" /></linearGradient><linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b4b41" /><stop offset="0.2" stopColor="#2a211c" /><stop offset="0.8" stopColor="#14100e" /><stop offset="1" stopColor="#4a3c33" /></linearGradient>
          <radialGradient id="fc" gradientUnits="userSpaceOnUse" cx={CX - 60} cy={CY - 380} r="720"><stop offset="0" stopColor="#fffaea" /><stop offset="0.6" stopColor="#f3e5c2" /><stop offset="1" stopColor="#c7ab74" /></radialGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6dfa0" /><stop offset="0.5" stopColor="#a87b34" /><stop offset="1" stopColor="#5d3f14" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff4a35" stopOpacity="0.9" /><stop offset="1" stopColor="#ff4a35" stopOpacity="0" /></radialGradient><radialGradient id="lm" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor={hot ? '#fff0e0' : '#b04a3c'} /><stop offset="0.4" stopColor={hot ? '#ff5a40' : '#6d1f18'} /><stop offset="1" stopColor={hot ? '#a81408' : '#2e0a08'} /></radialGradient>
          <clipPath id="w"><path d="M770 230Q770 180 820 180H1660Q1710 180 1710 230V700Q1710 750 1660 750H820Q770 750 770 700Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pn)" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M0 ${i * 18 + 5}Q960 ${i * 18 + 5 + (i % 5) * 2} 1920 ${i * 18 + 4}`} stroke="#000" strokeWidth={2} opacity={0.16} fill="none" />)}
        {/* lampu + suis di kiri */}
        <circle cx={330} cy={330} r={430} fill="url(#rd)" opacity={gl * 0.75} /><circle cx={330} cy={330} r={98} fill="url(#br)" /><circle cx={330} cy={330} r={80} fill="#120c0a" /><circle cx={330} cy={330} r={70} fill="url(#lm)" /><ellipse cx={306} cy={300} rx={23} ry={14} fill="#fff" opacity={0.7} transform="rotate(-34 306 300)" />{Array.from({length: 6}, (_, i) => <path key={i} d="M0 -68V-30" stroke="#fff" strokeWidth={4} opacity={0.12} transform={`translate(330 330) rotate(${i * 60})`} />)}
        <g transform="translate(330 720)"><circle r={104} cx={10} cy={16} fill="#000" opacity={0.5} /><circle r={100} fill="url(#bk)" stroke="#6b584b" strokeWidth={4} />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -100V-86" stroke="#000" strokeWidth={7} opacity={0.5} transform={`rotate(${i * 15})`} />)}<g transform={`rotate(${-40 + 80 * dev})`}><rect x={-19} y={-88} width={38} height={176} rx={17} fill="#2a211c" stroke="#7a6555" strokeWidth={4} /><path d="M0 -78V-40" stroke="#f3e5c2" strokeWidth={8} strokeLinecap="round" /></g></g>{Array.from({length: 9}, (_, i) => { const b = ((-120 + i * 30) * Math.PI) / 180; return <circle key={i} cx={330 + Math.sin(b) * 138} cy={720 - Math.cos(b) * 138} r={i % 4 ? 5 : 9} fill="#d8c79c" />; })}
        {/* kotak meter */}
        <path d="M680 120Q680 80 720 80H1760Q1800 80 1800 120V960Q1800 1000 1760 1000H720Q680 1000 680 960Z" fill="#000" opacity={0.5} transform="translate(18 26)" /><path d="M680 120Q680 80 720 80H1760Q1800 80 1800 120V960Q1800 1000 1760 1000H720Q680 1000 680 960Z" fill="url(#bk)" stroke="#6b584b" strokeWidth={5} /><path d="M706 128Q706 104 730 104H1750" stroke="#a58c78" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
        {[[724, 124], [1756, 124], [724, 956], [1756, 956]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={20} fill="url(#br)" /><path d={`M${x - 13} ${y - 6 + i * 3}L${x + 13} ${y + 6 - i * 3}`} stroke="#3a270c" strokeWidth={6} strokeLinecap="round" /></g>)}
        <path d="M756 226Q756 166 816 166H1664Q1724 166 1724 226V704Q1724 764 1664 764H816Q756 764 756 704Z" fill="#0c0908" />
        <g clipPath="url(#w)"><rect x={760} y={170} width={960} height={590} fill="url(#fc)" /><rect x={760} y={170} width={960} height={590} fill="#ff5a40" opacity={gl * 0.13} />
          <path d={arc(-58, 58, R)} stroke="#2a211c" strokeWidth={5} fill="none" /><path d={arc(-58, -30, R + 27)} stroke="#b3281c" strokeWidth={36} fill="none" /><path d={arc(-28, 28, R + 27)} stroke="#4c7a58" strokeWidth={36} fill="none" /><path d={arc(30, 58, R + 27)} stroke="#b3281c" strokeWidth={36} fill="none" />
          {Array.from({length: 59}, (_, i) => { const q = -58 + i * 2, b = i % 10 === 9, m = i % 5 === 4; const [x1, y1] = P(q, R - 3), [x2, y2] = P(q, R - (b ? 46 : m ? 34 : 20)); return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#2a211c" strokeWidth={b ? 8 : m ? 5 : 3} />; })}
          {/* lambang sinus */}
          <path d={`M${CX - 84} ${CY - 220}C${CX - 56} ${CY - 296} ${CX - 28} ${CY - 296} ${CX} ${CY - 220}S${CX + 56} ${CY - 144} ${CX + 84} ${CY - 220}`} stroke="#2a211c" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M${CX + 11} ${CY + 26}L${nx + 11} ${ny + 24}`} stroke="#4a3416" strokeWidth={12} opacity={0.24} strokeLinecap="round" /><path d={`M${P(a - 90, 9).join(' ')}L${nx} ${ny}L${P(a + 90, 9).join(' ')}Z`} fill="#17110e" /><path d={`M${P(a, R - 130).join(' ')}L${nx} ${ny}`} stroke="#c0291c" strokeWidth={6} strokeLinecap="round" />
          <path d={`M${CX - 160} 770V700A160 120 0 0 1 ${CX + 160} 700V770Z`} fill="url(#bk)" stroke="#6b584b" strokeWidth={4} />
          <path d="M770 180H1330L950 760H770Z" fill="url(#gs)" /><path d="M1400 180H1500L1130 760H1050Z" fill="#fff" opacity={0.08} />
        </g>
        <path d="M770 230Q770 180 820 180H1660Q1710 180 1710 230V700Q1710 750 1660 750H820Q770 750 770 700Z" fill="none" stroke="url(#br)" strokeWidth={9} />
        <circle cx={CX} cy={868} r={62} fill="#0c0908" /><circle cx={CX} cy={864} r={54} fill="url(#br)" /><path d={`M${CX - 38} ${864 - 20}L${CX + 38} ${864 + 20}`} stroke="#3a270c" strokeWidth={13} strokeLinecap="round" />
        {[960, 1520].map((x, i) => <g key={x}><rect x={x - 100} y={840} width={200} height={54} rx={10} fill="#0c0908" />{Array.from({length: 8}, (_, k) => <rect key={k} x={x - 86 + k * 22} y={852} width={14} height={30} rx={3} fill={k < 3 + 5 * dev + 0.6 * wave(t, 7, i * 0.4) ? (k > 5 ? '#ff4a35' : '#ffb23e') : '#3a2a1c'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
