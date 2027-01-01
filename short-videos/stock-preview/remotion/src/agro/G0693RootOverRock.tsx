import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Dakwat sumi: sapuan berus bertekstur, akar memeluk batu, gugusan daun bergetar, kabus dakwat. */
const r = mulberry32(93), PD = [[1330, 300, 150, 62], [1120, 360, 130, 52], [1500, 380, 120, 50], [1250, 210, 120, 48], [1010, 450, 90, 36], [1610, 470, 84, 34]], LV = PD.flatMap(([x, y, a, b], k) => R(64, () => { const q = Math.sqrt(r()), e = r() * TAU; return {x: x + Math.cos(e) * q * a, y: y + Math.sin(e) * q * b, a: r() * 360, s: 9 + r() * 15, o: 0.35 + r() * 0.6, p: r(), k}; }));
const BR = (d: string, w: number, k: number, o = 0.9) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#16161a" strokeWidth={w} opacity={o} />{[-0.3, 0.05, 0.34].map((q, i) => <path key={i} d={d} stroke="#f5f1e8" strokeWidth={w * 0.07} strokeDasharray={`${40 + i * 30} ${60 + k * 7} ${14 + i * 9} ${30}`} transform={`translate(${q * w * 0.8} ${q * w * 0.5})`} opacity={0.5} />)}</g>;
export const G0693RootOverRock: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f5f1e8">
      <defs><G id="p" r c={['#fbf9f3', '#f3eee2', '#e0d8c6']} u="0.55 0.45 0.85" /><G id="ms" r c={['#5a5f68 .3', '#5a5f68 .12 .5', '#5a5f68 0']} /><G id="wh" r c={['#fbf9f3 .95', '#fbf9f3 0']} /></defs>
      <rect width={W} height={H} fill="url(#p)" />{R(60, (i) => <path key={i} d={`M${(i * 307) % W} ${(i * 179) % H}q${20} ${(i % 5) - 2} ${50 + (i % 4) * 20} ${(i % 3) - 1}`} stroke="#cfc6b2" strokeWidth={1.6} fill="none" opacity={0.5} />)}
      {/* gunung kabus */}
      {[[380, 300, 210, 0.5], [760, 380, 170, 0.4], [1700, 340, 240, 0.35]].map(([x, y, s, o], i) => <path key={i} d={`M${x - s * 1.6} ${y + s}Q${x - s * 0.5} ${y + s * 0.3} ${x} ${y - s * 0.3}Q${x + s * 0.5} ${y + s * 0.4} ${x + s * 1.6} ${y + s}Z`} fill="url(#ms)" opacity={+o * 2} />)}{R(5, (i) => { const u = fr(t + i / 5); return <ellipse key={i} cx={-350 + 2600 * u} cy={440 + (i % 2) * 70} rx={380} ry={60} fill="url(#wh)" opacity={hp(u)} />; })}
      {/* cop kosong */}
      <rect x={200} y={820} width={74} height={74} rx={10} fill="#b8342a" /><path d="M222 842h30v30h-30z" fill="none" stroke="#f5f1e8" strokeWidth={6} />
      {/* dulang */}
      <path d="M860 930Q1240 960 1680 926L1640 996Q1260 1020 900 1000Z" fill="#26272d" opacity={0.92} /><path d="M868 936Q1240 966 1672 932" stroke="#f5f1e8" strokeWidth={4} fill="none" opacity={0.5} strokeDasharray="120 30 40 16" /><path d="M940 1000l-16 34M1610 996l16 34" stroke="#16161a" strokeWidth={17} strokeLinecap="round" />
      {/* batu */}
      <path d="M1000 932C1010 820 1060 700 1160 650C1250 610 1370 620 1440 690C1520 770 1540 860 1560 930Z" fill="#8a8d94" opacity={0.55} /><path d="M1000 932C1010 820 1060 700 1160 650C1250 610 1370 620 1440 690C1520 770 1540 860 1560 930" stroke="#16161a" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="300 14 180 9" />{R(22, (i) => <path key={i} d={`M${1060 + (i * 67) % 430} ${700 + (i * 53) % 190}q${18 + (i % 3) * 12} ${26} ${8 + (i % 4) * 6} ${60}`} stroke="#3a3b42" strokeWidth={4 + (i % 4) * 3} fill="none" opacity={0.5} strokeLinecap="round" />)}
      {/* akar memeluk batu */}
      {BR('M1270 600C1220 640 1140 680 1100 760C1070 820 1060 880 1030 934', 34, 1)}{BR('M1280 604C1260 680 1210 740 1200 820C1196 870 1180 900 1160 938', 26, 2)}{BR('M1300 600C1330 680 1320 760 1350 820C1366 860 1370 900 1390 936', 30, 3)}{BR('M1316 596C1400 640 1460 700 1480 780C1500 850 1530 890 1570 930', 24, 4)}{BR('M1290 610C1280 700 1290 790 1270 860Q1262 900 1270 936', 16, 5, 0.75)}
      {/* batang */}
      {BR('M1290 620C1270 560 1310 520 1290 460C1276 410 1320 380 1330 320', 62, 6)}{BR('M1290 480C1240 450 1180 440 1120 390', 30, 7)}{BR('M1306 450C1370 440 1430 430 1496 400', 26, 8)}{BR('M1320 360C1300 310 1270 280 1252 236', 20, 9)}{BR('M1180 430C1120 450 1070 450 1014 470', 15, 10)}{BR('M1430 430C1500 450 1550 460 1606 486', 14, 11)}
      {/* daun */}
      {PD.map(([x, y, a, b], k) => <ellipse key={k} cx={x} cy={y} rx={a * 1.2} ry={b * 1.3} fill="url(#ms)" opacity={1.3} />)}
      {LV.map((l, i) => { const q = 2.5 * wave(t, 3, l.p) + 4 * wave(t, 1, l.x / 1600); return <path key={i} d={`M0 ${-l.s}Q${l.s * 0.62} 0 0 ${l.s}Q${-l.s * 0.62} 0 0 ${-l.s}Z`} fill={i % 29 === 0 ? '#b8342a' : '#16161a'} opacity={l.o} transform={`translate(${l.x + q} ${l.y + q * 0.4}) rotate(${l.a + 12 * wave(t, 2, l.p)})`} />; })}
      {/* daun gugur */}
      {R(5, (i) => { const u = fr(t + i / 5), x = 1340 - 560 * u + 60 * Math.sin(u * 9 + i * 2), y = 380 + 540 * u; return <path key={i} d="M0 -15Q10 0 0 15Q-10 0 0 -15Z" fill={i % 2 ? '#b8342a' : '#26272d'} transform={`translate(${x} ${y}) rotate(${u * 620 + i * 60})`} opacity={Math.min(1, hp(u) * 4)} />; })}
      {[[520, 250], [590, 220], [640, 262]].map(([x, y], i) => { const w = 9 * wave(t, 5, i * 0.2); return <path key={i} d={`M${x - 24} ${y - w}Q${x - 10} ${y - 10} ${x} ${y}Q${x + 10} ${y - 10} ${x + 24} ${y - w}`} stroke="#26272d" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    </Sv>
  );
};
