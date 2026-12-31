import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Planet kecil: kampung mengelilingi bola bumi, berputar menembusi langit siang, senja, malam dan fajar. */
const CX = 960, CY = 560, R = 236, NS = 360;
const KEY: [number, number[]][] = [[0, [90, 196, 232]], [0.18, [150, 218, 226]], [0.27, [255, 190, 110]], [0.33, [236, 104, 98]], [0.4, [96, 62, 132]], [0.5, [18, 24, 74]], [0.62, [22, 30, 86]], [0.7, [74, 66, 146]], [0.76, [240, 140, 150]], [0.82, [255, 208, 150]], [0.9, [130, 206, 230]], [1, [90, 196, 232]]];
const sky = (u: number) => { const q = ((u % 1) + 1) % 1; for (let i = 0; i < KEY.length - 1; i++) if (q <= KEY[i + 1][0]) { const f = (q - KEY[i][0]) / (KEY[i + 1][0] - KEY[i][0]); return KEY[i][1].map((v, j) => v + (KEY[i + 1][1][j] - v) * f); } return KEY[0][1]; };
const rgb = (c: number[], k = 1) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join()})`;
const night = (u: number) => { const q = ((u % 1) + 1) % 1; return Math.min(1, Math.max(0, (0.19 - Math.abs(q - 0.55)) / 0.07)); };
const rn = mulberry32(48);
const STAR = Array.from({length: 150}, () => ({u: 0.36 + rn() * 0.38, r: 420 + rn() * 760, s: 1.4 + rn() * 3, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const CLD = Array.from({length: 9}, (_, i) => ({a: i / 9 + rn() * 0.05, r: 440 + rn() * 130, s: 0.55 + rn() * 0.5}));
type Ob = {a: number; k: string; s: number; c: string; d: string};
const KS = ['palm', 'house', 'mosque', 'palm', 'tent', 'house', 'palm', 'tower', 'house', 'arch', 'palm', 'minaret', 'house', 'well', 'palm', 'house', 'dome', 'palm', 'tent', 'house', 'lamp', 'palm'];
const PAL = [['#f6e3c1', '#d9693f'], ['#fff2dc', '#2f8f8a'], ['#f2b79a', '#8a3f5a'], ['#e9d0a4', '#3b6ea8']];
const OB: Ob[] = KS.map((k, i) => ({a: i / KS.length, k, s: 0.8 + rn() * 0.35, c: PAL[i % 4][0], d: PAL[i % 4][1]}));

export const M284TinyPlanetDay: React.FC = () => {
  const t = useT();
  const pal = (u: number, c: string) => { const n = night(u); return n > 0.02 ? <g opacity={n * 0.58}><path d={c} fill="#141a4a" /></g> : null; };
  const Obj = ({o, u}: {o: Ob; u: number}) => {
    const n = night(u), win = n > 0.3 ? '#ffd873' : '#5a4030', sw = wave(t, 2, o.a) * 3;
    const win1 = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x - 6} ${y}v-13a6 7 0 0 1 12 0v13Z`} fill={win} />;
    let body: React.ReactNode = null, m = '';
    if (o.k === 'palm') { return <g style={{filter: 'none'}}><path d="M-5 6C-1 -40 0 -80 12 -118H19C8 -80 8 -40 7 6Z" fill={rgb([140 - n * 90, 92 - n * 50, 60 - n * 5])} />{[-170, -135, -100, -62, -28, 8].map((a, j) => <path key={j} transform={`translate(15 -118) rotate(${a + sw + j})`} d="M0 0C20 -18 50 -14 70 12C46 0 24 2 0 6Z" fill={j % 2 ? rgb([74 - n * 40, 150 - n * 90, 84 - n * 5]) : rgb([112 - n * 70, 182 - n * 110, 92 - n * 10])} />)}</g>; }
    if (o.k === 'house') { m = 'M-34 8V-58H34V8Z'; body = <><path d={m} fill={o.c} /><path d="M10 8V-58H34V8Z" fill="#000" opacity={0.1} /><path d="M-38 -58H38V-66H-38Z" fill={o.d} />{win1(-16, -26)}{win1(16, -26)}<path d="M-7 8V-10a7 8 0 0 1 14 0V8Z" fill={o.d} /></>; }
    if (o.k === 'tent') { m = 'M-46 8L0 -58L46 8Z'; body = <><path d={m} fill={o.d} /><path d="M-20 8L0 -58L20 8Z" fill={o.c} /><path d="M-8 8L0 -26L8 8Z" fill={win} /><path d="M0 -58V-72L16 -66L0 -61" fill="#e8604c" stroke="#6b4a34" strokeWidth={2} /></>; }
    if (o.k === 'mosque') { m = 'M-72 8V-54H72V8Z'; body = <><path d="M-46 -54C-50 -96 -14 -104 0 -134C14 -104 50 -96 46 -54Z" fill="#2f9c93" /><path d={m} fill="#fdf1da" /><path d="M-76 -54H76V-62H-76Z" fill="#d9a441" /><path d="M0 -134V-146" stroke="#d9a441" strokeWidth={4} /><path d="M5 -170A12 12 0 1 0 5 -148A9.500 9.500 0 1 1 5 -170Z" fill="#f0c04a" /><path d="M-15 8V-20C-15 -34 -4 -36 0 -44C4 -36 15 -34 15 -20V8Z" fill={win} />{win1(-46, -14)}{win1(46, -14)}</>; }
    if (o.k === 'minaret' || o.k === 'tower') { m = 'M-13 8V-150H13V8Z'; body = <><path d={m} fill={o.k === 'tower' ? '#f2c9a0' : '#fdf1da'} /><path d="M-20 -92H20V-102H-20Z" fill={o.d} /><path d="M-15 -150C-15 -170 -3 -176 0 -194C3 -176 15 -170 15 -150Z" fill={o.d} />{win1(0, -56)}{win1(0, -118)}</>; }
    if (o.k === 'dome') { m = 'M-40 8V-30H40V8Z'; body = <><path d="M-40 -30A40 42 0 0 1 40 -30Z" fill="#e8a24a" /><path d={m} fill={o.c} />{win1(-20, -6)}{win1(20, -6)}<path d="M0 -72V-82" stroke="#8a5426" strokeWidth={4} /></>; }
    if (o.k === 'arch') { m = 'M-44 8V-76H44V8Z'; body = <><path fillRule="evenodd" d="M-44 8V-76H44V8H26V-24C26 -44 8 -46 0 -60C-8 -46 -26 -44 -26 -24V8Z" fill="#d9a06a" /><path d="M-50 -76H50V-88H-50Z" fill="#2f8f8a" /><path d="M0 -60V-40" stroke="#5a4030" strokeWidth={2} /><circle cy={-33} r={8} fill={n > 0.3 ? '#ffe28a' : '#c98a3a'} /></>; }
    if (o.k === 'well') { m = 'M-22 8V-18H22V8Z'; body = <><path d={m} fill="#b9a48c" /><path d="M-20 -18V-54M20 -18V-54" stroke="#7a5030" strokeWidth={5} /><path d="M-30 -52L0 -76L30 -52Z" fill="#c4553a" /></>; }
    if (o.k === 'lamp') { body = <><path d="M0 8V-84" stroke="#4a3a34" strokeWidth={6} /><path d="M-11 -84H11L7 -108H-7Z" fill={n > 0.3 ? '#ffe9a0' : '#e8d9b8'} stroke="#4a3a34" strokeWidth={3} /></>; }
    return <g>{n > 0.1 && <circle cy={-34} r={74} fill="url(#lg)" opacity={n * 0.7} />}{body}{m && pal(u, m)}{n > 0.3 && (o.k === 'house' ? <>{win1(-16, -26)}{win1(16, -26)}</> : o.k === 'mosque' ? <><path d="M-15 8V-20C-15 -34 -4 -36 0 -44C4 -36 15 -34 15 -20V8Z" fill={win} />{win1(-46, -14)}{win1(46, -14)}</> : o.k === 'tent' ? <path d="M-8 8L0 -26L8 8Z" fill={win} /> : o.k === 'minaret' || o.k === 'tower' ? <>{win1(0, -56)}{win1(0, -118)}</> : null)}</g>;
  };
  // sudut u: 0 atas siang, 0.5 bawah malam (langit tetap); objek berputar
  return (
    <AbsoluteFill style={{background: '#5ac4e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffc65a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffc65a" stopOpacity="0" /></radialGradient>
          <radialGradient id="at" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={620}><stop offset="0.36" stopColor="#fff" stopOpacity="0.45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="pl" cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe3a4" /><stop offset="0.6" stopColor="#e3a860" /><stop offset="1" stopColor="#8f5a4a" /></radialGradient>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0.45" stopColor="#141a4a" stopOpacity="0" /><stop offset="1" stopColor="#141a4a" stopOpacity="0.75" /></linearGradient>
        </defs>
        {Array.from({length: NS}, (_, i) => { const a0 = (i / NS) * TAU - 0.004, a1 = ((i + 1) / NS) * TAU + 0.012; return <path key={i} d={`M${CX} ${CY}L${CX + 1300 * Math.sin(a0)} ${CY - 1300 * Math.cos(a0)}L${CX + 1300 * Math.sin(a1)} ${CY - 1300 * Math.cos(a1)}Z`} fill={rgb(sky((i + 0.5) / NS))} />; })}
        {STAR.map((s, i) => { const a = s.u * TAU; return <path key={i} transform={`translate(${CX + s.r * Math.sin(a)} ${CY - s.r * Math.cos(a)}) scale(${s.s * (0.7 + 0.35 * wave(t, s.k, s.p))})`} d="M0 -3L0.7 -0.7L3 0L0.7 0.7L0 3L-0.7 0.7L-3 0L-0.7 -0.700Z" fill="#fff5d8" opacity={night(s.u)} />; })}
        {/* mentari atas kanan, sabit bawah kiri (tetap di langit) */}
        <g transform={`translate(${CX + 560} ${CY - 330})`}><circle r={120} fill="#fff3c0" opacity={0.3} />{Array.from({length: 14}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 14 + (t * 360) / 7})`} d="M-9 -84L0 -112L9 -84Z" fill="#ffd34e" />)}<circle r={70} fill="#ffdf6b" /><circle r={54} fill="#ffeb9a" /></g>
        <g transform={`translate(${CX - 470} ${CY + 320}) rotate(${wave(t, 1) * 4 - 16})`}><circle r={110} fill="#fff3d0" opacity={0.12} /><path d="M22 -62A66 66 0 1 0 22 62A52 52 0 1 1 22 -62Z" fill="#fff0c0" /></g>
        <circle cx={CX} cy={CY} r={620} fill="url(#at)" />
        {/* awan ikut berputar perlahan bertentangan */}
        {CLD.map((c, i) => { const u = c.a - t * 0 + (i % 2 ? 1 : 1) * t, a = u * TAU, n = night(u); return <g key={i} transform={`translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI}) translate(0 ${-c.r}) scale(${c.s})`}><path d="M-92 14C-98 -6 -68 -16 -50 -8C-38 -36 14 -36 24 -10C44 -24 80 -14 78 6C94 6 98 22 86 24H-84Z" fill={rgb([255 - n * 160, 250 - n * 150, 246 - n * 90])} opacity={0.92} /></g>; })}
        {/* planet */}
        {OB.map((o, i) => { const u = o.a + t, a = u * 360; return <g key={i} transform={`translate(${CX} ${CY}) rotate(${a}) translate(0 ${-R + 4}) scale(${o.s})`}><Obj o={o} u={u} /></g>; })}
        <circle cx={CX} cy={CY} r={R} fill="url(#pl)" />
        <g transform={`rotate(${t * 360} ${CX} ${CY})`}>{Array.from({length: 11}, (_, i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 32.727})`} d={`M-60 ${-R + 2}C-20 ${-R + 34} 30 ${-R + 26} 64 ${-R + 10}`} stroke="#fff0c8" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />)}<path transform={`translate(${CX} ${CY})`} d="M-120 -60C-60 -110 40 -100 60 -50C80 0 150 10 130 70C100 120 10 90 -30 60C-80 30 -160 -10 -120 -60Z" fill="#3fa8a8" /><path transform={`translate(${CX} ${CY})`} d="M-96 -52C-50 -88 26 -80 42 -42" stroke="#bff0e6" strokeWidth={6} fill="none" strokeLinecap="round" />{[[-150, 80], [-110, 120], [120, -90], [90, -130], [20, 150], [-160, 20]].map(([x, y], i) => <g key={i} transform={`translate(${CX + x} ${CY + y})`}><circle r={16} fill="#5a9a56" /><circle cx={12} cy={5} r={11} fill="#7cb868" /></g>)}</g>
        <circle cx={CX} cy={CY} r={R} fill="url(#nt)" />
      </svg>
    </AbsoluteFill>
  );
};
