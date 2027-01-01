import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(811), DB = seq(150, () => [r() * W, r() * H, 20 + r() * 90, r()]), C = ['#f2b431', '#2f78b8', '#e4543f', '#3fa58c', '#f2b431', '#e4543f', '#2f78b8'];
/** Barisan beg gantian ultra dalam khemah; cat guas. */
export const P0731DropBagRow: React.FC = () => {
  const t = useT();
  const bag = (x: number, y: number, s: number, c: string, k: number) => { const sq = 1 + 0.012 * wave(t, 2, k * 0.17), d = mix(c, '#1d2340', 0.28), l = mix(c, '#fff3d6', 0.35), sw = 13 * wave(t, 2, k * 0.17 + 0.1), rb = 9 * wave(t, 3, k * 0.23); return (
    <g transform={`translate(${x} ${y}) scale(${s * (2 - sq)} ${s * sq})`}>
      <ellipse cx={14} cy={4} rx={150} ry={22} fill="#4b3a3d" opacity={0.35} />
      <path d="M-118 0C-146 -60 -136 -190 -104 -238C-76 -268 -40 -272 -18 -286H24C48 -272 86 -264 108 -236C140 -184 148 -60 120 0C60 14 -60 14 -118 0Z" fill={c} /><path d="M36 -284C66 -268 92 -262 108 -236C140 -184 148 -60 120 0C100 6 70 9 40 10C86 -70 84 -190 36 -284Z" fill={d} /><path d="M-96 -220C-120 -170 -126 -90 -110 -30C-98 -90 -96 -170 -70 -236Z" fill={l} opacity={0.75} />
      {/* lipatan berus */}{seq(5, (i) => <path key={i} d={`M${-44 + i * 24} ${-268}Q${-66 + i * 32} ${-226} ${-60 + i * 30} ${-196 + (i % 2) * 16}`} stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}<path d="M-100 -52Q0 -34 106 -56" stroke={d} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
      {/* leher + tali */}<path d="M-26 -282C-50 -318 -44 -346 -60 -364C-30 -372 -10 -360 4 -368C20 -358 44 -372 68 -362C50 -344 54 -316 30 -282Z" fill={l} /><path d="M6 -282C20 -310 24 -340 36 -366C50 -368 60 -366 68 -362C50 -344 54 -316 30 -282Z" fill={d} /><path d="M-34 -284Q0 -268 38 -284L36 -302Q0 -288 -32 -302Z" fill="#fff1d2" />
      <path d={`M30 -292C70 ${-280 + rb} 74 ${-236 - rb} ${92 + rb} -206M34 -294C86 ${-304 + rb} 104 ${-272} ${122 + rb} -250`} stroke="#fff1d2" strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* tag ikon */}<g transform={`translate(-26 -290) rotate(${10 + sw})`}><path d="M0 0L-8 52" stroke="#fff1d2" strokeWidth={6} /><path d="M-42 58L-8 44L28 58V142H-42Z" fill="#fffaf0" /><path d="M-42 128H28V142H-42Z" fill="#dccdb0" /><circle cx={-8} cy={60} r={6} fill="#4b3a3d" />{k % 3 === 0 ? <path d="M-28 118L-12 84L2 102L12 90L20 118Z" fill={c} /> : k % 3 === 1 ? <path d="M-8 78l9 15h16l-13 12l6 17l-18 -10l-18 10l6 -17l-13 -12h16Z" fill={c} /> : <path d="M-8 122C-36 98 -24 78 -8 92C8 78 20 98 -8 122Z" fill={c} />}</g>
    </g>); };
  const fl = (x: number, c: string, k: number) => <g key={k}><path d={`M${x} 96Q${x + 48 + 7 * wave(t, 2, k * 0.13)} 130 ${x + 96} 96L${x + 50 + 11 * wave(t, 2, k * 0.13)} 190Z`} fill={c} /><path d={`M${x + 52} 112L${x + 92} 98L${x + 50 + 11 * wave(t, 2, k * 0.13)} 190Z`} fill="#1d2340" opacity={0.14} /></g>;
  return (
    <Sv bg="#f7e5bd">
      <path d="M0 0H1920V620H0Z" fill="#fbe8bf" />{seq(13, (i) => <path key={i} d={`M960 -260L${-420 + i * 230} 640H${-305 + i * 230}Z`} fill="#f4cf82" />)}
      {DB.slice(0, 70).map(([x, y, l, p], i) => <path key={i} d={`M${x} ${y * 0.56}q${l * 0.5} ${-8 + p * 12} ${l} 2`} stroke={p > 0.5 ? '#fff6dc' : '#eabf6c'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />)}
      {/* bukaan khemah: gunung */}
      <path d="M560 640V330Q760 210 960 200Q1160 210 1360 330V640Z" fill="#9fd0dc" /><circle cx={1180} cy={330 + 5 * wave(t, 1)} r={46} fill="#fff1c2" /><path d="M560 560L700 400L780 480L900 330L1040 500L1130 420L1360 590V640H560Z" fill="#5a86a8" /><path d="M900 330L862 380L892 400L916 380L944 396L938 376Z" fill="#fffaf0" /><path d="M560 600Q760 540 960 590T1360 580V640H560Z" fill="#5fa57e" />
      {seq(3, (i) => { const u = fr(t + i / 3); return <path key={i} d={`M${460 + u * 900} ${290 + i * 26}q30 -26 62 -8q34 -20 58 10q-60 14 -120 -2Z`} fill="#fffaf0" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
      <path d={`M540 660V318Q600 290 640 270Q${600 + 11 * wave(t, 1)} 420 556 660ZM1380 660V318Q1320 290 1280 270Q${1320 + 11 * wave(t, 1, 0.3)} 420 1364 660Z`} fill="#e9a83c" /><path d="M0 96Q960 160 1920 96" stroke="#7a4a3a" strokeWidth={7} fill="none" />{seq(18, (i) => fl(12 + i * 108, C[i % 4], i))}
      {/* rak kayu */}
      <path d="M-20 640H1940V720H-20Z" fill="#b9804f" /><path d="M-20 640H1940V660H-20Z" fill="#d9a470" />{seq(8, (i) => <path key={i} d={`M${i * 260 + 40} 678q90 -7 180 4`} stroke="#94603a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {seq(8, (i) => bag(90 + i * 250, 660, 0.74, C[(i * 3 + 1) % 7], i + 10))}
      <path d="M-20 700H1940V1100H-20Z" fill="#7fae76" /><path d="M-20 700H1940V742H-20Z" fill="#5f8f68" />{DB.map(([x, y, l, p], i) => <path key={i} d={`M${x} ${730 + (y / H) * 350}q${l * 0.4} ${-10 * p} ${l} 3`} stroke={p > 0.6 ? '#a5c98a' : '#659a66'} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />)}
      {seq(6, (i) => bag(170 + i * 320, 1010 + (i % 2) * 24, 1.16, C[(i * 2) % 7], i))}
      {seq(14, (i) => { const u = fr(t + i * 0.618); return <circle key={i} cx={fr(i * 0.377) * W + 40 * Math.sin(TAU * (u + i * 0.2))} cy={lerp(700, 160, u)} r={4 + (i % 3) * 2} fill="#fffaf0" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      <path d={sm([[0, 0]])} />
    </Sv>
  );
};
