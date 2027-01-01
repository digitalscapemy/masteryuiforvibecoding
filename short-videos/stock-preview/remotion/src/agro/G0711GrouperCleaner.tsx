import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Ilustrasi bertekstur: kepala kerapu menghadap kiri; rahang menganga perlahan, udang berjalan di bibir. */
const r = mulberry32(11), SP = R(130, () => ({x: 1040 + r() * 900, y: 180 + r() * 760, s: 6 + r() * 19, c: r()})), GRN = R(420, () => [r() * W, r() * H, r()]);
export const G0711GrouperCleaner: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), ja = 15 * o, gl = 10 * wave(t, 2), K = '#26101a';
  const Shr = (x: number, y: number, s: number, a: number, k: number) => { const st = Math.sin(TAU * (t * 6 + k)); return <g key={k} transform={`translate(${x + 9 * Math.sin(TAU * (t * 2 + k))} ${y - 4 * Math.abs(st)}) rotate(${a}) scale(${s})`}>{[-18, -4, 10, 22].map((l, i) => <path key={i} d={`M${l} 8l${-6 + 7 * st * (i % 2 ? 1 : -1)} 24`} stroke="#ffd9c2" strokeWidth={4} strokeLinecap="round" />)}<path d="M34 -8Q92 -60 130 -44M34 -4Q96 -24 136 -2M34 -10Q70 -74 104 -84" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-52 14Q-44 -26 0 -24Q34 -24 40 -4Q34 10 0 10Q-24 10 -36 22Z" fill="#ff5a3c" /><path d="M-46 4Q-36 -18 0 -17Q28 -17 36 -6" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-36 20L-62 30L-54 10Z" fill="#ffd9c2" /><circle cx={34} cy={-12} r={4.5} fill="#1a0c0a" /></g>; };
  return (
    <Sv bg="#0d4f58">
      <defs><G id="b" r c={['#4fc4bf', '#17808a 1 .5', '#0a3c4c']} u="0.2 0.35 1" /><G id="fs" c={['#8f3a4a', '#6b2438 1 .5', '#e6b9a0']} /><G id="mo" r c={['#f29a8c', '#a83a44 1 .5', '#3a0f1c']} u="0.3 0.5 0.8" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(5, (i) => <path key={i} d={`M${60 + i * 210} -10L${-60 + i * 230 + 26 * wave(t, 1, i * 0.2)} 1090h90L${150 + i * 210} -10Z`} fill="#d6fff4" opacity={0.09} />)}
      <path d="M900 -10C840 120 920 190 1040 150C1200 110 1500 90 1930 180V-10Z" fill="#3a2440" /><path d="M700 1090C760 980 900 930 1100 960C1360 1000 1600 960 1930 900V1090Z" fill="#3a2440" />{R(30, (i) => { const tp = i % 2, x = 880 + i * 36, y = tp ? 120 + ((i * 31) % 60) : 1000 + ((i * 29) % 60); return <g key={i} transform={`translate(${x} ${y}) scale(${tp ? -1 : 1})`}>{[-40, -14, 14, 40].map((a, k) => <path key={k} d="M0 0Q-5 -36 0 -66" stroke={['#e0607a', '#f2a04c', '#3fb8a0', '#b06fd0'][i % 4]} strokeWidth={15} strokeLinecap="round" fill="none" transform={`rotate(${a + 4 * wave(t, 1, i * 0.1)})`} />)}</g>; })}
      {/* badan */}
      <path d="M1100 260C1260 150 1600 130 1930 190V960C1640 1000 1300 960 1120 830Z" fill="url(#fs)" /><path d={`M1330 190C1400 ${80 + gl} 1620 ${50 + gl} 1930 ${90 + gl}V220Q1600 140 1330 200Z`} fill="#5a1c30" />{R(9, (i) => <path key={i} d={`M${1380 + i * 66} ${188 - i * 2}L${1400 + i * 68} ${92 - i * 4 + gl + 20 * (i % 2)}`} stroke="#c9707a" strokeWidth={9} strokeLinecap="round" />)}
      {/* dalam mulut */}
      <path d={`M920 ${560 - ja * 2}C1010 ${470 - ja} 1180 480 1260 560C1200 ${690 + ja * 2} 1040 ${720 + ja * 4} 930 ${640 + ja * 5}Z`} fill="url(#mo)" />{R(4, (i) => <path key={i} d={`M${1080 + i * 36} ${540 - ja + i * 6}Q${1060 + i * 38} 610 ${1090 + i * 34} ${676 + ja * 2 - i * 9}`} stroke="#ffc2b0" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />)}<path d={`M960 ${650 + ja * 4}Q1060 ${610 + ja * 3} 1160 ${650 + ja * 2}Q1080 ${700 + ja * 3.4} 960 ${650 + ja * 4}Z`} fill="#f2a08c" />
      {/* rahang atas */}
      <g transform={`rotate(${ja * 0.35} 1300 520)`}><path d="M1400 230C1240 250 1110 330 1000 430C950 474 900 500 884 540C876 580 900 596 940 590C1060 560 1180 560 1290 620L1440 560Z" fill="url(#fs)" /><path d="M884 540C876 580 900 596 940 590C1060 560 1180 560 1290 620" stroke="#e6b9a0" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M900 566C1050 530 1190 540 1290 604" stroke="#ffdcc8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />{R(11, (i) => <path key={i} d={`M${940 + i * 26} ${604 - 24 * hp(i / 11)}l5 15l7 -14z`} fill="#fff6e6" />)}
        <circle cx={1196} cy={392} r={74} fill="#4a1426" /><circle cx={1190} cy={390} r={62} fill="#f2c25c" /><circle cx={1184 + 8 * wave(t, 1)} cy={392 + 5 * wave(t, 2)} r={33} fill={K} /><circle cx={1172} cy={376} r={11} fill="#fff" /><path d="M1118 360Q1190 290 1276 350" stroke="#4a1426" strokeWidth={19} fill="none" strokeLinecap="round" /><circle cx={1040} cy={446} r={9} fill={K} /><circle cx={1066} cy={430} r={7} fill={K} /></g>
      {/* rahang bawah */}
      <g transform={`rotate(${-ja} 1330 640)`}><path d="M1440 560L1290 620C1180 680 1040 690 930 640C890 626 880 660 900 690C960 780 1120 850 1330 850Z" fill="#8f3a4a" /><path d="M1330 850C1120 850 960 780 900 690C1000 750 1200 790 1400 760Z" fill="#e6b9a0" /><path d="M1290 620C1180 680 1040 690 930 640" stroke="#e6b9a0" strokeWidth={32} fill="none" strokeLinecap="round" />{R(10, (i) => <path key={i} d={`M${960 + i * 27} ${644 + 24 * hp(i / 10)}l5 -14l7 13z`} fill="#fff6e6" />)}{Shr(1010, 618, 0.8, 8, 0.1)}{Shr(1170, 636, 0.66, -14, 0.45)}</g>
      {/* insang + sirip dada */}
      <path d={`M1400 300C${1480 + gl} 430 ${1490 + gl} 640 1400 840`} stroke="#4a1426" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M1384 320C${1456 + gl} 440 ${1466 + gl} 630 1386 820`} stroke="#c9707a" strokeWidth={8} fill="none" strokeLinecap="round" /><g transform={`translate(1500 660) rotate(${12 * wave(t, 2)})`}><path d="M0 0C90 -70 230 -60 300 30C290 130 160 190 60 130C20 100 0 50 0 0Z" fill="#a84a58" />{R(7, (i) => <path key={i} d={`M12 18Q${120 + i * 6} ${-30 + i * 26} ${276 - Math.abs(i - 3) * 14} ${-10 + i * 27}`} stroke="#e6a098" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>
      {SP.map((s, i) => { const cheek = (s.x - 1120) / 300; if (s.y > 700 - cheek * 10 && s.x < 1400) return null; if (s.x < 1340 && (s.y > 350 || s.y < 320 - (s.x - 1040) * 0.24)) return null; if (Math.hypot(s.x - 1196, s.y - 392) < 92 || s.y < 200) return null; return <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c > 0.5 ? '#3a0f1f' : '#d98a7a'} opacity={0.5} />; })}
      {Shr(930, 520, 0.9, 4, 0.7)}{Shr(1100, 352, 0.7, -34, 0.3)}{Shr(1560, 190, 0.8, 8, 0.85)}
      {GRN.map((g, i) => <rect key={i} x={g[0]} y={g[1]} width={4} height={4} fill={g[2] > 0.5 ? '#fff' : '#000'} opacity={0.1} />)}
      {R(10, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={880 - 200 * u + (i % 3) * 30} cy={600 - 560 * u} r={7 + (i % 4) * 5} fill="none" stroke="#e6fffa" strokeWidth={4} opacity={hp(u)} />; })}
    </Sv>
  );
};
