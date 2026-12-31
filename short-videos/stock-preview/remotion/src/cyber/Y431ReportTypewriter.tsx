import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ukiran gravur: mesin taip menulis laporan insiden sebagai palang. 2 baris setiap loop, 11 hentakan setiap baris. */
const INK = '#2a1c12', PA = '#efe2c4', NH = 11, LINES = 2;
const hatch = (x0: number, y0: number, x1: number, y1: number, g: number, sk = 0) => { let d = ''; for (let y = y0; y < y1; y += g) d += `M${x0} ${y}L${x1} ${y + sk}`; return d; };
const vh = (x0: number, y0: number, x1: number, y1: number, g: number) => { let d = ''; for (let x = x0; x < x1; x += g) d += `M${x} ${y0}V${y1}`; return d; };
const BAR = (() => { const r = mulberry32(4); return Array.from({length: LINES}, () => Array.from({length: NH}, () => r() > 0.24)); })();
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y431ReportTypewriter: React.FC = () => {
  const t = (useT() + 0.31) % 1, e = t * LINES, ln = Math.floor(e) % LINES, f = e - Math.floor(e), typ = Math.min(1, f / 0.8) * NH, n = Math.min(NH, Math.floor(typ)), k = typ - Math.floor(typ), ret = sm((f - 0.82) / 0.15);
  const pos = f < 0.8 ? n + sm((k - 0.55) / 0.35) : NH, cx = 960 + (NH / 2 - pos * (1 - ret)) * 46 - ret * 0, strike = f < 0.8 ? Math.max(0, Math.sin(Math.PI * Math.min(1, k / 0.5))) : 0, feed = (Math.floor(e) + ret) * 58, key = (n * 7 + ln * 5) % 27;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PA}}>
      <defs>
        <radialGradient id="pg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#f8efd9" /><stop offset="0.7" stopColor="#ecdcba" /><stop offset="1" stopColor="#c9b184" /></radialGradient>
        <clipPath id="pc"><path d="M620 -40H1300V452H620Z" /></clipPath><clipPath id="bd"><path d="M470 520H1450L1540 860C1546 930 1510 960 1450 960H470C410 960 374 930 380 860Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#pg)" />
      <path d={hatch(0, 30, W, 800, 13)} stroke={INK} strokeWidth={1.3} opacity={0.2} /><path d={hatch(0, 860, W, H, 9)} stroke={INK} strokeWidth={3} opacity={0.55} /><path d="M0 852H1920" stroke={INK} strokeWidth={6} />
      <ellipse cx={960} cy={974} rx={680} ry={44} fill={INK} opacity={0.75} />
      <g transform={`translate(${cx - 960} 0)`}>
        {/* kertas */}
        <g clipPath="url(#pc)"><path d="M690 -40H1230V460H690Z" fill="#fffaf0" stroke={INK} strokeWidth={5} /><path d={vh(1196, -40, 1228, 460, 7)} stroke={INK} strokeWidth={2} opacity={0.5} />
          {Array.from({length: 9}, (_, i) => { const L = i - 1, y = 392 - L * 58 + (feed % 58) - 0, idx = (((ln - L + (ret > 0 && 0 ? 1 : 0)) % LINES) + LINES) % LINES; return Array.from({length: NH}, (_, c) => (L > 0 || (L === 0 && c < (f < 0.8 ? n + (k > 0.25 ? 1 : 0) : NH))) && BAR[idx][c] && <rect key={`${i}-${c}`} x={707 + c * 46 + 0} y={y} width={BAR[idx][c + 1] ? 47 : 36} height={15} fill={idx === 1 && c > 6 ? '#a8321c' : INK} />); })}</g>
        {/* platen */}
        <rect x={540} y={424} width={840} height={86} rx={12} fill={INK} /><path d={hatch(552, 434, 1368, 506, 8)} stroke={PA} strokeWidth={2.4} opacity={0.6} /><rect x={552} y={440} width={816} height={9} fill={PA} opacity={0.75} />
        {[[500, -1], [1380, 1]].map(([x, s]) => <g key={x}><rect x={x} y={416} width={42} height={102} rx={9} fill={PA} stroke={INK} strokeWidth={6} /><path d={hatch(x + 5, 426 + ((feed * 1.1) % 11), x + 37, 512, 11)} stroke={INK} strokeWidth={4} /></g>)}
        <g transform={`rotate(${-20 * Math.sin(Math.PI * ret)} 500 410)`}><path d="M516 424L430 350L380 344" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M516 424L430 350L380 344" stroke={PA} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        <path d="M600 414H1320" stroke={INK} strokeWidth={9} />{[720, 960, 1200].map((x) => <circle key={x} cx={x} cy={414} r={15} fill={PA} stroke={INK} strokeWidth={5} />)}
      </g>
      {/* badan */}
      <path d="M470 520H1450L1540 860C1546 930 1510 960 1450 960H470C410 960 374 930 380 860Z" fill={PA} stroke={INK} strokeWidth={8} />
      <g clipPath="url(#bd)" stroke={INK}><path d={hatch(360, 530, 560, 980, 9, -20)} strokeWidth={3.4} /><path d={hatch(1370, 530, 1570, 980, 7, 20)} strokeWidth={4} /><path d={hatch(360, 900, 1560, 980, 8)} strokeWidth={4} /></g>
      <path d="M610 520H1310L1262 660H658Z" fill={INK} /><path d={Array.from({length: 27}, (_, i) => `M${700 + i * 20} 652Q960 ${600} ${900 + i * 4.6} 556`).join('')} stroke={PA} strokeWidth={3} fill="none" opacity={0.75} />
      {/* bar hentak */}
      <path d={`M${700 + key * 20} 652Q960 ${620 - 60 * strike} ${900 + key * 4.6 + (960 - 900 - key * 4.6) * strike} ${556 - 134 * strike}`} stroke={PA} strokeWidth={8} fill="none" /><rect x={946 + (key * 4.6 - 60) * (1 - strike)} y={540 - 134 * strike} width={28} height={22} fill={PA} stroke={INK} strokeWidth={4} opacity={strike > 0.05 ? 1 : 0} />
      {[660, 1260].map((x) => <g key={x}><circle cx={x} cy={560} r={62} fill={PA} stroke={INK} strokeWidth={7} /><g transform={`rotate(${(360 / 6) * t * 6} ${x} 560)`}><circle cx={x} cy={560} r={42} fill="none" stroke={INK} strokeWidth={13} strokeDasharray="22 22" /></g><circle cx={x} cy={560} r={11} fill={INK} /></g>)}
      <path d={`M700 526Q960 ${512 - 60 * strike * 0.4} 1220 526`} stroke="#a8321c" strokeWidth={13} fill="none" />
      <path d="M560 676H1360L1376 712H544Z" fill={INK} />
      {/* kekunci */}
      {Array.from({length: 27}, (_, i) => { const r = Math.floor(i / 9), c = i % 9, x = 604 + c * 86 + r * 14 - 7, y = 744 + r * 62 + (i === key ? 17 * strike : 0); return <g key={i}><path d={`M${x} ${y + 18}V${764 + r * 62 + 26}`} stroke={INK} strokeWidth={8} /><ellipse cx={x + 4} cy={y + 9} rx={32} ry={22} fill={INK} /><ellipse cx={x} cy={y} rx={32} ry={22} fill={i === key && strike > 0.1 ? '#e8b98a' : '#fff8e6'} stroke={INK} strokeWidth={6} /><ellipse cx={x} cy={y} rx={22} ry={14} fill="none" stroke={INK} strokeWidth={2} /><circle cx={x} cy={y} r={4} fill={INK} /></g>; })}
      <rect x={720} y={924} width={480} height={25} rx={12} fill="#fff8e6" stroke={INK} strokeWidth={6} />
      {/* pemegang lilin/lampu di sisi */}
      <g transform="translate(1700 850)"><path d="M-70 0H70L56 -26H-56Z" fill={INK} /><path d="M0 -26V-250" stroke={INK} strokeWidth={15} /><path d="M-104 -236L-56 -350H56L104 -236Z" fill={PA} stroke={INK} strokeWidth={7} /><path d={vh(8, -346, 60, -240, 8)} stroke={INK} strokeWidth={3} /><path d="M-96 -236H96" stroke={INK} strokeWidth={9} />{Array.from({length: 9}, (_, i) => { const a = 0.35 + i * 0.305, q = 40 + 14 * wave(t, 4, i * 0.2); return <path key={i} d={`M${120 * Math.cos(a)} ${-222 + 60 * Math.sin(a)}L${(120 + q) * Math.cos(a)} ${-222 + (60 + q) * Math.sin(a)}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />; })}</g>
      <g transform="translate(210 850)"><path d="M-90 0C-90 -60 -76 -104 -70 -110H70C76 -104 90 -60 90 0Z" fill={PA} stroke={INK} strokeWidth={7} /><path d={vh(20, -104, 80, -4, 8)} stroke={INK} strokeWidth={4} /><path d="M80 -86C140 -90 138 -20 84 -24" stroke={INK} strokeWidth={13} fill="none" /><ellipse cy={-110} rx={70} ry={13} fill={INK} />{[-24, 10].map((x, i) => <path key={x} d={`M${x} -134c${22 * wave(t, 2, i * 0.3)} -34 ${-22 * wave(t, 2, i * 0.3)} -60 0 -96`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>
    </svg>
  );
};
