import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Mainan 3D: tiub getah jingga merentang sungai mengembang, air hulu naik dan melimpah. */
export const G0620RubberDam: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), h = mix(70, 190, k), up = 560 - k * 86, cr = up + 24; // puncak tiub
  const X0 = 560, X1 = 1360, sk = 190; // tiub condong dari kiri depan ke kanan belakang
  return (
    <Sv bg="#bfeaf2">
      <defs><G id="bg" r c={['#f3fdff', '#c9eef4', '#93d3e2']} u="0.35 0.25 0.95" /><G id="gs" c={['#a9e06a', '#6fbf4a']} /><G id="up" c={['#58c9f0', '#1f8fd0']} /><G id="dn" c={['#6fd4f4', '#2c9ad8']} /><G id="tb" c={['#ffcf9a', '#ff9340 1 .25', '#f26a1b 1 .65', '#b9430c']} /><G id="cn" c={['#ffffff', '#cfd8de']} /><G id="fl" c={['#e9fbff .95', '#a8e6fb .8', '#ffffff .95']} /><G id="sh" r c={['#1d5c72 .4', '#1d5c72 0']} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={960} cy={960} rx={980} ry={150} fill="url(#sh)" />
      {/* tebing belakang */}
      <path d="M180 470Q180 430 240 420L1560 300Q1700 290 1760 340L1840 440V620L1500 640L300 660Z" fill="url(#gs)" /><path d="M240 450L1600 332" stroke="#c9f08f" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      {R(7, (i) => <g key={i} transform={`translate(${330 + i * 190} ${440 - i * 17}) scale(${0.9 - i * 0.03}) rotate(${2 * wave(t, 1, i * 0.2)})`}><rect x={-9} y={-30} width={18} height={44} rx={8} fill="#a8683a" /><circle cy={-74} r={56} fill="#4fae52" /><circle cx={-16} cy={-92} r={26} fill="#8fd86b" /></g>)}
      {/* air hulu (kanan belakang) dan hilir (kiri depan) */}
      <path d={`M960 ${up - 60}L1800 ${up - 126}Q1860 ${up - 120} 1870 ${up - 60}V860L1300 900L760 ${up + 200}Z`} fill="url(#up)" />
      {R(6, (i) => <path key={i} d={wl(1000 + i * 30, 1830, 26, (x) => up - 34 + i * 26 - (x - 1000) * 0.07 + 6 * Math.sin(TAU * (x / 166 + 2 * t + i * 0.21)))} stroke="#d9f6ff" strokeWidth={6} strokeDasharray="80 56" strokeDashoffset={t * 136 * 3} fill="none" strokeLinecap="round" opacity={0.75} />)}
      <path d="M120 700Q90 690 110 660L820 560L1380 840L1300 960L330 980Q150 970 130 860Z" fill="url(#dn)" />
      {R(8, (i) => <path key={i} d={wl(160 + i * 16, 900 + i * 40, 26, (x) => 700 + i * 32 - (x - 160) * (0.1 - i * 0.012) + 6 * Math.sin(TAU * (x / 185 + 2 * t + i * 0.3)))} stroke="#e6faff" strokeWidth={6} strokeDasharray="70 66" strokeDashoffset={t * 136 * (3 + (i % 2))} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {/* tiub getah: badan condong */}
      {(() => { const b0 = [720, 612], b1 = [1420, 900], r0 = h * 0.62, r1 = h; const n = 20; return <g>
        <path d={`M${b0[0] - 30} ${b0[1] + 10}L${b1[0] - 90} ${b1[1] + 30}L${b1[0] - 190} ${b1[1] + 40}L${b0[0] - 90} ${b0[1] + 20}Z`} fill="#0f5f92" opacity={0.3} />
        {R(n, (i) => { const u = i / (n - 1), x = mix(b0[0], b1[0], u), y = mix(b0[1], b1[1], u), q = mix(r0, r1, u); return <ellipse key={i} cx={x} cy={y - q * 0.46} rx={q * 0.72 + 26} ry={q * 0.56 + 8} fill="url(#tb)" stroke={i % 4 === 0 ? '#d9571a' : 'none'} strokeWidth={3} />; })}
        <path d={`M${b0[0] - 6} ${b0[1] - r0 * 0.96}L${b1[0] - 20} ${b1[1] - r1 * 0.96}`} stroke="#ffe6c9" strokeWidth={15} strokeLinecap="round" opacity={0.85} />
        {/* air melimpah ke hilir */}
        {R(30, (i) => { const u = (i + 0.5) / 30, x = mix(b0[0], b1[0], u), y = mix(b0[1], b1[1], u), q = mix(r0, r1, u), L = q * 0.9 + 44, p = `M${x + 20} ${y - q * 0.98}Q${x - q * 0.7 - 20} ${y - q * 1.0} ${x - L - 8} ${y + 24 + 10 * u}`; return <g key={i}><path d={p} stroke={i % 2 ? '#bfefff' : '#8fdcf7'} strokeWidth={22 + 10 * u} fill="none" strokeLinecap="round" opacity={i % 3 ? 0.16 : 0.6} /><path d={p} stroke="#fff" strokeWidth={6} strokeDasharray="34 40" strokeDashoffset={-t * 74 * (8 + (i % 3))} fill="none" strokeLinecap="round" opacity={i % 3 ? 0.55 : 1} /></g>; })}
        {R(26, (i) => { const u = (i + 0.5) / 26, x = mix(b0[0], b1[0], u) - mix(r0, r1, u) * 0.9 - 54, y = mix(b0[1], b1[1], u) + 30, v = fr(t * 4 + i * 0.37); return <circle key={i} cx={x - 34 * v} cy={y - 16 * hp(v)} r={(13 + 9 * u) * hp(v) + 5} fill="#fff" opacity={0.92} />; })}
      </g>; })()}
      {/* tembok konkrit */}
      <path d="M560 470H760L800 500V640L760 660H590L560 630Z" fill="url(#cn)" /><path d="M560 470H760L800 500H600Z" fill="#fff" /><circle cx={690} cy={575} r={26} fill="#ff9340" /><circle cx={690} cy={575} r={11} fill="#fff" />
      <path d="M1290 820Q1290 790 1330 786L1560 770Q1610 772 1620 806V960Q1616 990 1570 994L1340 1004Q1292 1004 1290 970Z" fill="url(#cn)" /><path d="M1296 812Q1300 790 1330 786L1560 770Q1604 772 1616 796L1350 818Q1310 820 1296 812Z" fill="#fff" />
      {/* kotak pam + tolok */}
      <rect x={1380} y={650} width={170} height={150} rx={26} fill="#2f8fd0" /><rect x={1380} y={650} width={170} height={46} rx={23} fill="#6fc0f0" /><circle cx={1465} cy={742} r={42} fill="#fff" /><path d="M1465 742V710" stroke="#f26a1b" strokeWidth={9} strokeLinecap="round" transform={`rotate(${-80 + 160 * k} 1465 742)`} /><circle cx={1465} cy={742} r={8} fill="#1d4f70" /><path d="M1400 800C1390 850 1360 850 1350 880" stroke="#1d4f70" strokeWidth={16} fill="none" strokeLinecap="round" />
      {/* tebing depan kanan */}
      <path d="M1560 860Q1640 820 1900 800V1080H1300Q1400 900 1560 860Z" fill="url(#gs)" />{R(9, (i) => <path key={i} d={`M${1540 + i * 42} ${1010 - i * 12}q-10 -26 -16 -44q16 12 18 40q2 -32 14 -52q6 26 -4 54z`} fill="#4fae52" transform={`rotate(${5 * wave(t, 2, i * 0.17)} ${1540 + i * 42} ${1010 - i * 12})`} />)}
    </Sv>
  );
};
