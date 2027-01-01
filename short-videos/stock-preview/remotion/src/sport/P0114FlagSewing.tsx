import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mesin jahit retro: jarum dan roda bergerak segerak, kain bendera bergerak satu jahitan berkala, gelendong berputar. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };

export const P0114FlagSewing: React.FC = () => {
  const t = useT();
  const n = wave(t, 20), ny = 34 * n, w = t * 360 * 20, sl = fr(t * 20), up = 20 * wave(t, 20, 0.25);
  return (
    <AbsoluteFill style={{background: '#f4e3c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#f9ecd2', '#ecd2a8']} /><LG id="bk" c={['#2f4a52', '#1c2f36', '#101d22']} /><LG id="tb" c={['#c98a54', '#8f5a30']} /><LG id="fb" c={['#e8503f', '#c4342c', '#9c231f']} /><LG id="mt" x={1} y={0} c={['#8f9a9c', '#f4f7f6', '#6f7a7c']} /><pattern id="dt" width={22} height={22} patternUnits="userSpaceOnUse"><circle cx={11} cy={11} r={2.4} fill="#c9a06c" /></pattern></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={760} fill="url(#dt)" opacity={0.5} />
        <circle cx={520} cy={330} r={250} fill="#f9f1dc" /><circle cx={520} cy={330} r={250} fill="none" stroke="#b5683a" strokeWidth={14} /><path d="M290 420Q420 350 540 410T752 420A250 250 0 0 1 290 420Z" fill="#8fbf7a" /><path d={`M560 400V200`} stroke="#6b4a2c" strokeWidth={8} /><path d={flagD(108, 62, t, 2, 9)} transform="translate(564 202)" fill="#e8503f" /><circle cx={420} cy={220} r={36} fill="#ffd27a" />
        <path d="M0 770H1920V1080H0Z" fill="url(#tb)" /><path d="M0 770H1920V792H0Z" fill="#e0a870" />{A(18, (i) => <path key={i} d={`M${(i * 277) % 1800 - 40} ${820 + ((i * 53) % 230)}q120 -12 260 0`} stroke="#6b4020" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={1120} cy={806} rx={560} ry={24} fill="#4b2c14" opacity={0.35} /><path d="M640 720H1600Q1626 720 1626 746V790H614V746Q614 720 640 720Z" fill="url(#bk)" /><path d="M640 720H1600Q1626 720 1626 734H614Q614 720 640 720Z" fill="#4f7480" /><path d="M700 752H1540" stroke="#e0b050" strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" />
        <path d="M1340 722V420Q1340 380 1300 380H930Q900 380 896 420L886 520H780V430Q780 250 940 250H1400Q1520 250 1530 380L1548 722Z" fill="url(#bk)" /><path d="M800 420Q806 270 940 270H1400Q1490 272 1506 350" stroke="#5f8a96" strokeWidth={9} fill="none" strokeLinecap="round" /><g fill="none" stroke="#e0b050" strokeWidth={5}><path d="M960 320H1300M980 342H1280" /><path d="M1420 420Q1470 480 1420 540Q1370 600 1430 660" /><path d="M1420 420q-26 20 -10 44M1430 540q30 10 34 40" />{[0, 1, 2].map((i) => <circle key={i} cx={1130 + (i - 1) * 70} cy={331} r={9} fill="#e0b050" />)}</g>
        <path d="M790 430H876V520L862 560H804Z" fill="#1c2f36" /><path d="M800 440H866V452H800Z" fill="#e0b050" /><path d={`M826 ${470 + up}h14v90h-14Z`} fill="url(#mt)" /><path d={`M826 ${560 + ny}h16v66l-4 ${40}h-8l-4 -40Z`} fill="url(#mt)" /><path d={`M833 ${636 + ny}v64`} stroke="#5f6a6c" strokeWidth={5} /><path d="M872 540V690M872 690H850V704H900V690Z" stroke="#8f9a9c" strokeWidth={10} fill="#8f9a9c" />
        <g transform="translate(1548 470)"><circle r={118} fill="#101d22" /><circle r={104} fill="none" stroke="#e0b050" strokeWidth={6} /><g transform={`rotate(${w})`}><circle r={84} fill="#2f4a52" />{A(5, (i) => <path key={i} d="M-9 0L-15 -78H15L9 0Z" fill="#101d22" transform={`rotate(${i * 72})`} />)}<circle cx={0} cy={-62} r={12} fill="#e0b050" /></g><circle r={24} fill="url(#mt)" /></g>
        <g><path d="M1086 250V186H1094V250Z" fill="#8f9a9c" /><path d="M1050 246H1130V232H1050ZM1056 176H1124V162H1056Z" fill="#b5683a" /><rect x={1062} y={176} width={56} height={56} fill="#e8503f" />{A(6, (i) => <path key={i} d={`M1062 ${180 + fr(i / 6 + t * 20) * 50}L1118 ${176 + fr(i / 6 + t * 20) * 50}`} stroke="#9c231f" strokeWidth={3} />)}<path d={`M1062 200L900 262L846 ${300}V${470 + up}L833 ${636 + ny}V720`} stroke="#e8503f" strokeWidth={3.4} fill="none" /></g>
        <path d={`M-20 ${724 + 5 * wave(t, 2)}Q300 690 700 714H1290Q1420 716 1470 760Q1500 820 1480 900L1440 960Q1360 860 1240 850Q900 842 660 880T-20 940Z`} fill="url(#fb)" /><path d="M-20 750Q300 716 700 738H1290" stroke="#ff8a70" strokeWidth={6} fill="none" opacity={0.7} /><path d="M-20 900Q320 880 660 846T1240 816Q1380 826 1440 920" stroke="#9c231f" strokeWidth={9} fill="none" opacity={0.5} />
        {A(34, (i) => { const x = 826 - (i + sl) * 26; return x > -20 && <path key={i} d={`M${x} ${728 - 10 * Math.sin(Math.max(0, (720 - x)) / 700 * 2.4)}h15`} stroke="#fff6e0" strokeWidth={6} strokeLinecap="round" />; })}<g transform="translate(330 812) rotate(-3)"><circle r={54} fill="#fff6e0" /><path d={dimples(50, 0.4, 0, 90)} fill="#e0b9a0" opacity={0.8} /><circle r={54} fill="none" stroke="#9c231f" strokeWidth={4} strokeDasharray="10 7" /></g>
        <path d="M800 704H870L880 722H790Z" fill="url(#mt)" />{[[1690, 860, '#3f8f6c'], [1770, 890, '#e0b050'], [1700, 950, '#3f6f9c']].map(([x, y, c], i) => <g key={i}><ellipse cx={+x + 8} cy={+y + 42} rx={36} ry={9} fill="#4b2c14" opacity={0.4} /><path d={`M${+x - 30} ${+y - 38}h60v10h-60ZM${+x - 30} ${+y + 28}h60v10h-60Z`} fill="#f4dfb8" /><rect x={+x - 24} y={+y - 28} width={48} height={56} fill={String(c)} />{A(5, (k) => <path key={k} d={`M${+x - 24} ${+y - 22 + k * 11}l48 -5`} stroke="#00000033" strokeWidth={3} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
