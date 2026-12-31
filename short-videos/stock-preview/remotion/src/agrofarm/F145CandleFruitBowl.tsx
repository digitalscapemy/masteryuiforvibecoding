import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan minyak chiaroscuro: mangkuk loyang berisi buah diterangi lilin; cahaya dan bayang hidup. Ruang teks kiri. */
const FX = 1610, FY = 408; // api
type F = {k: 'pear' | 'peach' | 'fig' | 'pome' | 'plum' | 'quince'; x: number; y: number; s: number; r: number};
const FR: F[] = [{k: 'pear', x: 1010, y: 520, s: 1.12, r: -14}, {k: 'pome', x: 1270, y: 520, s: 1.12, r: 8}, {k: 'plum', x: 1140, y: 500, s: 0.98, r: 0}, {k: 'quince', x: 890, y: 626, s: 1, r: -10}, {k: 'peach', x: 1050, y: 640, s: 1.1, r: 0}, {k: 'plum', x: 1190, y: 650, s: 0.95, r: 12}, {k: 'fig', x: 1320, y: 634, s: 1.05, r: 18}];
const SH: Record<F['k'], string> = {
  pear: 'M0 -176C26 -178 36 -146 44 -112C56 -66 104 -46 104 16C104 74 56 100 0 100C-56 100 -104 74 -104 16C-104 -46 -56 -66 -44 -112C-36 -146 -26 -178 0 -176Z', peach: 'M0 -84C44 -104 98 -66 98 4C98 66 50 94 0 94C-50 94 -98 66 -98 4C-98 -66 -44 -104 0 -84Z', fig: 'M0 -112C14 -112 18 -86 36 -62C66 -30 92 0 90 42C86 84 46 96 0 96C-46 96 -86 84 -90 42C-92 0 -66 -30 -36 -62C-18 -86 -14 -112 0 -112Z',
  pome: 'M-26 -96L-36 -126L-14 -112L0 -132L14 -112L36 -126L26 -96C76 -88 104 -46 104 4C104 66 54 98 0 98C-54 98 -104 66 -104 4C-104 -46 -76 -88 -26 -96Z', plum: 'M0 -80C44 -92 84 -50 84 6C84 58 44 86 0 86C-44 86 -84 58 -84 6C-84 -50 -44 -92 0 -80Z', quince: 'M0 -96C38 -104 60 -76 88 -40C112 0 96 66 50 88C20 100 -24 100 -52 88C-98 66 -112 0 -88 -40C-60 -76 -38 -104 0 -96Z'};
const C: Record<F['k'], [string, string, string, string]> = {pear: ['#f6dc84', '#c99a34', '#4e3410', '#a8662a'], peach: ['#ffcf8a', '#de7a3a', '#5a1e12', '#c23e2a'], fig: ['#a07aa0', '#54305c', '#170a1c', '#7a5a3a'], pome: ['#f2906a', '#a82a26', '#33090d', '#d8562e'], plum: ['#9a8cc4', '#3e2f66', '#0f0a20', '#6a3a5a'], quince: ['#fbe88e', '#d8b03a', '#543c10', '#9aa040']};
const strokes = (seed: number, n: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 104, y: -10 + Math.sin(a) * d * 112, a: a + 1.57 + (r() - 0.5) * 0.7, l: 18 + r() * 34, w: 5 + r() * 9, k: r(), o: 0.12 + r() * 0.24}; }); };
const ST = FR.map((_, i) => strokes(i + 3, 74));
const Fruit: React.FC<{f: F; i: number; li: number}> = ({f, i, li}) => {
  const c = C[f.k];
  return (
    <g transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
      <path d={SH[f.k]} fill={`url(#f-${f.k})`} /><g clipPath={`url(#c-${f.k})`}>
        {ST[i].map((s, k) => { const lit = (s.x + 40 - s.y * 0.7) / 150, col = lit > 0.55 ? c[0] : lit > -0.15 ? (s.k > 0.5 ? c[1] : c[3]) : c[2]; return <path key={k} d={`M${s.x} ${s.y}q${Math.cos(s.a) * s.l * 0.5 + 4} ${Math.sin(s.a) * s.l * 0.5} ${Math.cos(s.a) * s.l} ${Math.sin(s.a) * s.l}`} stroke={col} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={s.o + 0.12} />; })}
        <path d={SH[f.k]} fill="url(#lit)" opacity={0.5 * li} /><path d={SH[f.k]} fill="url(#dk)" opacity={1.04 - li * 0.24} /></g>
      <ellipse cx={42} cy={-34} rx={15} ry={9} transform="rotate(38 42 -34)" fill="#fff6d8" opacity={0.75 * li} />
      {(f.k === 'pear' || f.k === 'quince') && <path d={`M0 ${f.k === 'pear' ? -174 : -94}C-4 -${f.k === 'pear' ? 200 : 118} 6 -${f.k === 'pear' ? 216 : 128} 14 -${f.k === 'pear' ? 226 : 138}`} stroke="#3a2614" strokeWidth={9} fill="none" strokeLinecap="round" />}
    </g>
  );
};
const BG = (() => { const r = mulberry32(31); return Array.from({length: 330}, () => ({x: r() * W, y: r() * 860, a: -0.5 + (r() - 0.5) * 1.2, l: 60 + r() * 120, w: 12 + r() * 26, k: r()})); })();

export const F145CandleFruitBowl: React.FC = () => {
  const t = useT(), fl = 0.55 * wave(t, 5) + 0.3 * wave(t, 8, 0.3) + 0.25 * wave(t, 13, 0.6), li = 0.9 + 0.13 * fl, lean = wave(t, 3, 0.1) * 7 + wave(t, 7) * 3, h = 92 + fl * 13, sx = lean * 1.6;
  return (
    <AbsoluteFill style={{background: '#120b07'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {(Object.keys(SH) as F['k'][]).map((k) => <React.Fragment key={k}><radialGradient id={`f-${k}`} cx="0.68" cy="0.3" r="0.8"><stop offset="0" stopColor={C[k][0]} /><stop offset="0.42" stopColor={C[k][1]} /><stop offset="1" stopColor={C[k][2]} /></radialGradient><clipPath id={`c-${k}`}><path d={SH[k]} /></clipPath></React.Fragment>)}
          <radialGradient id="lit" cx="0.76" cy="0.24" r="0.5"><stop offset="0" stopColor="#ffe2a0" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient><linearGradient id="dk" x1="1" y1="0.1" x2="0" y2="0.9"><stop offset="0.4" stopColor="#0c0604" stopOpacity="0" /><stop offset="1" stopColor="#0c0604" stopOpacity="0.85" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffdf9a" stopOpacity="0.95" /><stop offset="0.12" stopColor="#ffb650" stopOpacity="0.55" /><stop offset="0.4" stopColor="#d9782a" stopOpacity="0.24" /><stop offset="1" stopColor="#8a3c12" stopOpacity="0" /></radialGradient>
          <linearGradient id="bw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1e1006" /><stop offset="0.35" stopColor="#6b4316" /><stop offset="0.72" stopColor="#d9a04a" /><stop offset="0.86" stopColor="#ffe6a4" /><stop offset="0.94" stopColor="#b87830" /><stop offset="1" stopColor="#4a2a0e" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c0f08" /><stop offset="0.55" stopColor="#4e2c14" /><stop offset="0.84" stopColor="#9a5c28" /><stop offset="1" stopColor="#4e2c14" /></linearGradient>
          <linearGradient id="cd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b08a5a" /><stop offset="0.4" stopColor="#f6e4bc" /><stop offset="1" stopColor="#8a6238" /></linearGradient><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></linearGradient>
          <linearGradient id="fm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb03a" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ffe28a" /><stop offset="0.8" stopColor="#fffbe6" /><stop offset="1" stopColor="#7aa0e0" stopOpacity="0.8" /></linearGradient>
          <radialGradient id="vg" cx="0.74" cy="0.5" r="0.85"><stop offset="0.35" stopColor="#080403" stopOpacity="0" /><stop offset="1" stopColor="#080403" stopOpacity="0.85" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#1a0f0a" />
        {BG.map((b, i) => { const d = Math.hypot(b.x - FX, b.y - FY) / 1000; return <path key={i} d={`M${b.x} ${b.y}q${Math.cos(b.a) * b.l * 0.5} ${Math.sin(b.a) * b.l * 0.5 + 10} ${Math.cos(b.a) * b.l} ${Math.sin(b.a) * b.l}`} stroke={d < 0.4 ? ['#6b4020', '#7d4e26', '#5a3218'][i % 3] : d < 0.8 ? ['#3a2214', '#46291a', '#2e1a10'][i % 3] : ['#1e120b', '#24160d', '#180d08'][i % 3]} strokeWidth={b.w} strokeLinecap="round" fill="none" opacity={0.5} />; })}
        {/* bayang mangkuk di dinding bergerak dengan api */}
        <g transform={`translate(${-190 - sx * 2.4} ${-10 - fl * 10}) scale(${1.05 + fl * 0.012})`} opacity={0.5}><path d="M700 790C690 640 760 560 850 520C880 400 960 330 1010 330C1060 330 1090 410 1130 430C1200 380 1330 400 1370 470C1420 560 1450 640 1440 790Z" fill="#090504" /></g>
        <circle cx={FX} cy={FY - 20} r={900} fill="url(#gl)" opacity={0.86 + 0.16 * fl} />
        {/* meja */}
        <path d={`M0 850H${W}V${H}H0Z`} fill="url(#tb)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 331) % 1500} ${862 + i * 8.4}q200 ${(i % 3) * 5 - 5} ${420 + ((i * 97) % 300)} 0`} stroke={i % 2 ? '#c4813e' : '#1a0c06'} strokeWidth={3 + (i % 3) * 2} strokeLinecap="round" fill="none" opacity={0.26} />)}<path d={`M0 852H${W}`} stroke="#e0a050" strokeWidth={3} opacity={0.4} />
        <path d={`M1380 960C1200 ${926} 900 930 ${520 - sx * 5} ${950 + fl * 4}C${460 - sx * 5} 975 560 1010 800 1010C1100 1016 1330 1010 1380 960Z`} fill="#080403" opacity={0.7} />
        <ellipse cx={FX} cy={948} rx={330} ry={62} fill="#ffb650" opacity={0.2 + 0.07 * fl} />
        {/* mangkuk belakang + buah */}
        <ellipse cx={1100} cy={668} rx={402} ry={62} fill="#20120a" />{FR.map((f, i) => <Fruit key={i} f={f} i={i} li={li} />)}
        {/* daun */}
        <g transform={`translate(1150 430) rotate(${-30 + wave(t, 1) * 2})`}><path d="M0 0C30 -50 110 -60 170 -20C120 30 40 36 0 0Z" fill="#3f4a1e" /><path d="M4 -4C40 -46 110 -54 164 -21C110 -14 50 -10 4 -4Z" fill="#a8a048" opacity={0.85 * li} /></g>
        <path d="M698 664C704 800 830 890 990 902H1210C1370 890 1496 800 1502 664C1430 742 770 742 698 664Z" fill="url(#bw)" /><path d="M698 664C770 742 1430 742 1502 664L1506 682C1436 766 764 766 694 682Z" fill="#ffe0a0" opacity={0.55 * li} />{Array.from({length: 15}, (_, i) => { const x = 780 + i * 46; return <path key={i} d={`M${x} ${752 + Math.sin((i / 14) * Math.PI) * 12}C${1100 + (x - 1100) * 0.9} 820 ${1100 + (x - 1100) * 0.62} 870 ${1100 + (x - 1100) * 0.45} 896`} stroke={i > 8 ? '#fff0c0' : '#1c0e06'} strokeWidth={5} fill="none" opacity={0.3} />; })}<path d="M970 900H1230L1262 944H938Z" fill="url(#bw)" /><ellipse cx={1100} cy={946} rx={166} ry={20} fill="url(#bw)" />
        {/* tompok cahaya loyang */}
        <path d="M1424 740C1406 800 1360 846 1300 872" stroke="#fff6d4" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6 + 0.34 * fl} />
        {/* buah di meja */}
        <g transform="translate(700 940) scale(.92)"><Fruit f={{k: 'fig', x: 0, y: 0, s: 1, r: -74}} i={6} li={li * 0.8} /></g><g transform="translate(1330 960) scale(.8)"><Fruit f={{k: 'peach', x: 0, y: 0, s: 1, r: 0}} i={4} li={li} /></g>
        {/* lilin */}
        <path d={`M${FX - 100} 934C${FX - 60} 962 ${FX + 60} 962 ${FX + 100} 934L${FX + 80} 908H${FX - 80}Z`} fill="url(#bw)" /><ellipse cx={FX} cy={910} rx={104} ry={20} fill="#c08a3e" /><path d={`M${FX + 96} 912C${FX + 160} 890 ${FX + 160} 950 ${FX + 92} 934`} stroke="#a8702c" strokeWidth={13} fill="none" />
        <path d={`M${FX - 40} 470C${FX - 44} 600 ${FX - 40} 780 ${FX - 42} 908C${FX - 20} 918 ${FX + 20} 918 ${FX + 42} 908C${FX + 40} 780 ${FX + 44} 600 ${FX + 40} 470C${FX + 20} 458 ${FX - 20} 458 ${FX - 40} 470Z`} fill="url(#cd)" /><path d={`M${FX - 40} 470H${FX + 40}V640H${FX - 40}Z`} fill="url(#cg)" opacity={0.75 + 0.2 * fl} /><path d={`M${FX - 41} 480C${FX - 60} 520 ${FX - 34} 560 ${FX - 48} 640C${FX - 54} 668 ${FX - 32} 672 ${FX - 34} 640L${FX - 28} 480ZM${FX + 30} 480C${FX + 36} 540 ${FX + 56} 550 ${FX + 50} 594C${FX + 46} 612 ${FX + 34} 606 ${FX + 34} 588Z`} fill="#f6e4bc" /><ellipse cx={FX} cy={470} rx={40} ry={11} fill="#ffe9b0" />
        <path d={`M${FX} 472C${FX + 2} 460 ${FX - 2} 452 ${FX + lean * 0.3} 440`} stroke="#2a160c" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M${FX - 21} 446C${FX - 30} ${446 - h * 0.5} ${FX - 6 + lean * 0.6} ${446 - h * 0.8} ${FX + lean} ${446 - h * 1.35}C${FX + 10 + lean * 0.6} ${446 - h * 0.8} ${FX + 30} ${446 - h * 0.5} ${FX + 21} 446C${FX + 12} 458 ${FX - 12} 458 ${FX - 21} 446Z`} fill="url(#fm)" /><circle cx={FX + lean * 0.4} cy={FY - 10} r={120} fill="url(#gl)" opacity={0.75 + 0.15 * fl} />
        {Array.from({length: 7}, (_, i) => { const u = (i / 7 + t) % 1; return <circle key={i} cx={FX + lean * 0.5 + Math.sin(TAU * (u * 1.4 + i / 7)) * (8 + u * 40)} cy={300 - u * 300} r={9 + u * 26} fill="#c9a888" opacity={0.055 * Math.sin(Math.PI * u)} />; })}
        <rect width={W} height={H} fill="url(#vg)" opacity={0.98 - 0.06 * fl} />
      </svg>
    </AbsoluteFill>
  );
};
