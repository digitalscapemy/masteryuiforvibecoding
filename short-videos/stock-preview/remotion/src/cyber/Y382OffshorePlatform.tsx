import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph pelantar minyak: ombak bertitik beralun, suar kuning, kren berpusing, gelombang coral palsu dari ufuk. */
const NV = '#1f2a5c', YL = '#ffc53a', CO = '#ff6f5e', PA = '#f7efdd', MX = '#8a3550';
const GR = (() => { const r = mulberry32(4); return [0, 1].map(() => Array.from({length: 420}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1.5 + r() * 3).toFixed(1)}v${(1.5 + r() * 2).toFixed(1)}h-3z`).join('')); })();
const sea = (y: number, a: number, k: number, t: number, sp: number, ph: number) => { let d = `M-40 1120V${y}`; for (let i = 0; i <= 50; i++) { const x = -40 + i * 40, u = x / 2000; d += `L${x} ${(y + a * Math.sin(6.283 * (k * u - sp * t + ph)) + a * 0.45 * Math.sin(6.283 * (k * 2 * u - (sp + 1) * t + ph * 2))).toFixed(1)}`; } return `${d}V1120Z`; };
const LAT = (x: number, y1: number, y2: number, w1: number, w2: number, n: number) => { let d = `M${x - w1} ${y1}L${x - w2} ${y2}M${x + w1} ${y1}L${x + w2} ${y2}`; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, y = (k: number) => y1 + (y2 - y1) * k, w = (k: number) => w1 + (w2 - w1) * k; d += `M${x - w(a)} ${y(a)}L${x + w(b)} ${y(b)}M${x + w(a)} ${y(a)}L${x - w(b)} ${y(b)}M${x - w(b)} ${y(b)}H${x + w(b)}`; } return d; };

export const Y382OffshorePlatform: React.FC = () => {
  const t = useT(), cr = 34 * wave(t, 1), hook = 90 + 60 * wave(t, 2, 0.2), f = (k: number, a: number, p = 0) => a * wave(t, k, p);
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dy" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7.5" cy="7.5" r="4" fill={YL} /></pattern><pattern id="dc" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx="7.5" cy="7.5" r="3.6" fill={CO} /></pattern><pattern id="dn" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="3.2" fill={NV} /></pattern><pattern id="dp" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><circle cx="8" cy="8" r="3.2" fill={PA} /></pattern><clipPath id="sk"><rect width={W} height={760} /></clipPath></defs>
        <rect width={W} height={H} fill={PA} /><g clipPath="url(#sk)"><circle cx={520} cy={700} r={430} fill="url(#dy)" /><circle cx={520} cy={700} r={300} fill={YL} />
          {/* isyarat palsu coral dari ufuk */}
          {Array.from({length: 6}, (_, i) => { const k = (t * 3 + i / 6) % 1, r = 70 + k * 760, o = Math.sin(Math.PI * k); return <path key={i} d={`M${300 + Math.cos(-1.15) * r} ${740 + Math.sin(-1.15) * r}A${r} ${r} 0 0 1 ${300 + Math.cos(-0.12) * r} ${740 + Math.sin(-0.12) * r}`} fill="none" stroke={CO} strokeWidth={22 * o + 0.01} strokeLinecap="round" />; })}<path d="M290 760V690H310V760ZM276 690h48l-10 -26h-28Z" fill={NV} /><circle cx={300} cy={650} r={15 + 5 * wave(t, 6)} fill={CO} />
          {[[830, 170, 1], [170, 260, 0.7], [1050, 330, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><rect x={-170} y={0} width={340} height={28} rx={14} fill={NV} /><rect x={-90} y={-30} width={210} height={28} rx={14} fill={NV} /><rect x={-60} y={32} width={180} height={18} rx={9} fill="url(#dn)" /></g>)}</g>
        {/* ombak belakang */}
        <path d={sea(760, 14, 3, t, 1, 0)} fill={NV} opacity={0.55} /><path d={sea(790, 18, 3, t, 2, 0.3)} fill={NV} opacity={0.85} />
        {/* pelantar */}
        <g>
          {[1130, 1330, 1530, 1710].map((x) => <path key={x} d={LAT(x, 630, 960, 24, 36, 5)} stroke={NV} strokeWidth={13} fill="none" strokeLinejoin="round" />)}<path d="M1130 700L1330 900M1330 700L1130 900M1330 700L1530 900M1530 700L1330 900M1530 700L1710 900M1710 700L1530 900" stroke={NV} strokeWidth={9} />
          <rect x={1060} y={590} width={720} height={46} fill={NV} /><rect x={1060} y={590} width={720} height={14} fill={CO} /><rect x={1090} y={500} width={650} height={30} fill={NV} />{[1110, 1270, 1430, 1590, 1720].map((x) => <rect key={x} x={x} y={530} width={14} height={60} fill={NV} />)}
          {/* modul */}
          <rect x={1120} y={390} width={190} height={110} fill={CO} /><rect x={1120} y={390} width={190} height={110} fill="url(#dn)" opacity={0.45} />{[0, 1, 2, 3].map((i) => <rect key={i} x={1138 + i * 42} y={416} width={26} height={32} fill={i === Math.floor(t * 16) % 4 ? YL : PA} />)}<path d="M1090 390H1330L1310 366H1110Z" fill={NV} />
          <rect x={1150} y={540} width={96} height={50} fill={YL} /><rect x={1300} y={544} width={100} height={46} fill={MX} /><circle cx={1490} cy={562} r={28} fill={PA} stroke={NV} strokeWidth={9} /><circle cx={1562} cy={562} r={28} fill={PA} stroke={NV} strokeWidth={9} />
          {/* menara gerudi */}
          <path d={LAT(1480, 500, 130, 74, 17, 7)} stroke={NV} strokeWidth={11} fill="none" strokeLinejoin="round" /><rect x={1452} y={112} width={56} height={24} fill={NV} /><rect x={1470} y={210 + 90 * wave(t, 1, 0.1) + 90} width={20} height={40} fill={CO} /><path d={`M1480 136V${300 + 90 * wave(t, 1, 0.1)}`} stroke={NV} strokeWidth={5} /><circle cx={1480} cy={96} r={11} fill={wave(t, 5) > 0 ? CO : MX} />
          {/* heli */}
          <path d="M1590 500V440H1780L1800 420H1570Z" fill={NV} /><rect x={1564} y={408} width={246} height={16} fill={YL} />
          {/* kren */}
          <rect x={1086} y={330} width={26} height={170} fill={NV} /><g transform={`translate(1099 330) rotate(${-26 + cr * 0.4})`}><path d="M0 -15L-280 -8V8L0 15Z" fill="none" stroke={NV} strokeWidth={9} strokeLinejoin="round" /><path d={Array.from({length: 9}, (_, i) => `M${-i * 31} -13L${-i * 31 - 16} 12L${-i * 31 - 31} -12`).join('')} stroke={NV} strokeWidth={5} fill="none" /><rect x={-20} y={-34} width={74} height={66} fill={YL} /><rect x={-20} y={-34} width={74} height={66} fill="none" stroke={NV} strokeWidth={8} /></g>{(() => { const a = ((-26 + cr * 0.4) * Math.PI) / 180, x = 1099 - 276 * Math.cos(a), y = 330 - 276 * Math.sin(a); return <g><path d={`M${x} ${y}V${y + hook + 80}`} stroke={NV} strokeWidth={5} /><rect x={x - 32} y={y + hook + 80} width={64} height={50} fill={CO} /><rect x={x - 32} y={y + hook + 80} width={64} height={50} fill="url(#dn)" opacity={0.5} /></g>; })()}
          {/* lengan suar */}
          <path d="M1770 590L1880 330M1740 590L1866 330" stroke={NV} strokeWidth={9} /><path d={`M1862 332C${1826 + f(5, 9)} 280 ${1862 + f(4, 12)} 240 ${1838 + f(3, 18)} ${150 + f(6, 16)}C1884 190 ${1908 + f(5, 9, 0.3)} 240 ${1896 + f(4, 9)} 290Q1892 322 1882 332Z`} fill={CO} /><path d={`M1864 332C${1850 + f(6, 6)} 300 ${1868 + f(5, 7)} 270 ${1856 + f(4, 9)} ${226 + f(7, 9)}C1884 262 1890 296 1880 332Z`} fill={YL} />
        </g>
        {/* ombak hadapan */}
        <path d={sea(866, 24, 2, t, 1, 0.5)} fill={NV} /><path d={sea(872, 24, 2, t, 1, 0.5)} fill="url(#dp)" opacity={0.5} /><path d={sea(940, 26, 2, t, 2, 0.1)} fill={MX} /><path d={sea(946, 26, 2, t, 2, 0.1)} fill="url(#dc)" /><path d={sea(1010, 22, 3, t, 1, 0.8)} fill={NV} />
        {[[260, 850], [700, 880]].map(([x, y], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.4)} ${y + 12 * wave(t, 2, i * 0.3)}) rotate(${7 * wave(t, 2, i * 0.3 + 0.2)}) scale(${i ? 0.8 : 1})`}><path d="M-70 -10H80L56 28H-52Z" fill={CO} /><path d="M-30 -10V-54H26V-10Z" fill={PA} stroke={NV} strokeWidth={6} /><rect x={-16} y={-42} width={30} height={16} fill={NV} /><path d="M44 -10V-66" stroke={NV} strokeWidth={6} /></g>)}
        <path d={GR[0]} fill={PA} opacity={0.7} /><path d={GR[1]} fill={NV} opacity={0.22} />
      </svg>
    </AbsoluteFill>
  );
};
