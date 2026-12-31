import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain felt berjahit: hujan turun ke bumbung, ikut talang dan paip ke dalam tong tadahan. */
const r = mulberry32(19);
const RAIN = Array.from({length: 74}, () => ({x: r() * 2000 - 40, ph: r(), k: 3 + Math.floor(r() * 2), s: 0.7 + r() * 0.7, c: Math.floor(r() * 3)}));
const FUZZ = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, a: r() * 360, l: 5 + r() * 10}));
const BC = ['#8fb8d8', '#cfe3ee', '#5f8fbd'];
const Felt: React.FC<{d: string; f: string; st?: string; dash?: boolean; w?: number; in?: string}> = ({d, f, st = '#fff7e6', w = 4}) => (
  <g><path d={d} fill="#101b33" opacity={0.3} transform="translate(9 13)" /><path d={d} fill={f} stroke={f} strokeWidth={8} strokeLinejoin="round" /><path d={d} fill="none" stroke={st} strokeWidth={w} strokeDasharray="15 11" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} /></g>
);
const drop = 'M0 -20C6 -8 13 -2 13 8A13 13 0 0 1 -13 8C-13 -2 -6 -8 0 -20Z';
export const F313RainGutter: React.FC = () => {
  const t = useT();
  const roofY = (x: number) => 560 - (x - 60) * 0.0 - 0; void roofY;
  const level = 742 + wave(t, 1) * 5;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#31508a'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a4480" /><stop offset="1" stopColor="#5a80b4" /></linearGradient>
        <pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2h4M4 6h4" stroke="#fff" strokeWidth="1.4" opacity="0.13" /><path d="M2 4v4M6 0v4" stroke="#0a1430" strokeWidth="1.4" opacity="0.13" /></pattern>
        <clipPath id="brl"><path d="M1064 640H1356V985H1064Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* awan kapas */}
      {[[1330, 170, 1.15, 0.1], [1700, 110, 0.9, 0.5], [820, 90, 0.8, 0.75]].map(([x, y, s, ph], i) => <g key={i} transform={`translate(${x + wave(t, 1, ph) * 26} ${y}) scale(${s})`}><Felt d="M-170 40C-220 40 -220 -30 -160 -34C-160 -100 -60 -120 -34 -64C0 -120 100 -100 96 -40C160 -60 200 0 160 40C120 56 -130 56 -170 40Z" f={i === 1 ? '#c8d6e6' : '#eef2f3'} st="#8fa9c8" /><path d="M-90 -20c20 -24 50 -20 60 4M10 -30c26 -22 50 -8 54 12" stroke="#b6c7da" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
      {/* hujan felt di belakang */}
      {RAIN.slice(0, 44).map((d, i) => { const u = (t * d.k + d.ph) % 1; return <g key={i} transform={`translate(${d.x - u * 60} ${-60 + u * 1080}) rotate(4) scale(${d.s * 0.8 * Math.min(1, u * 9, (1 - u) * 9)})`}><path d={drop} fill={BC[d.c]} opacity={0.75} /></g>; })}
      <Felt d="M-40 890C300 850 700 880 1060 868C1400 856 1660 890 1960 860V1140H-40Z" f="#5f8a4d" st="#c5dc9a" />
      {/* rumah */}
      <Felt d="M70 520H880V940H70Z" f="#e9b74a" st="#fff2cf" /><path d="M96 600H860M96 680H860M96 760H860M96 840H860" stroke="#c98f2c" strokeWidth={4} strokeDasharray="15 11" />
      <Felt d="M180 640H380V830H180Z" f="#7b3f38" st="#f3cfa6" /><Felt d="M200 660H270V730H200ZM290 660H360V730H290ZM200 750H270V812H200ZM290 750H360V812H290Z" f="#ffe7a0" st="#d99a3a" w={3} />
      <Felt d="M520 640H690V940H520Z" f="#b8493c" st="#ffd9c0" /><circle cx={662} cy={796} r={11} fill="#ffe7a0" />
      <Felt d="M164 838H396V876H164Z" f="#8a5a3a" />{[196, 236, 280, 324, 364].map((x, i) => <g key={x} transform={`translate(${x} 838) rotate(${wave(t, 2, i * 0.2) * 8})`}><path d="M0 0V-26" stroke="#4d7a3c" strokeWidth={6} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k / 5 * TAU) * 11} cy={-36 + Math.sin(k / 5 * TAU) * 11} r={9} fill={i % 2 ? '#e8707a' : '#fff2e2'} />)}<circle cy={-36} r={7} fill="#e9b74a" /></g>)}
      {/* bumbung bersisik */}
      <Felt d="M-60 270H760L960 540H-60Z" f="#8f3340" st="#f2b6a8" />
      {Array.from({length: 4}, (_, j) => <g key={j}>{Array.from({length: 13}, (_, i) => { const y = 290 + j * 62, x = -60 + i * 78 + (j % 2) * 38; if (x > 720 + j * 46 - 40) return null; return <path key={i} d={`M${x} ${y}h72v28a36 34 0 0 1 -72 0Z`} fill={['#a63d48', '#7f2c3a', '#bb5054'][(i + j * 2) % 3]} stroke="#f2b6a8" strokeWidth={2.6} strokeDasharray="9 7" />; })}</g>)}
      {/* percikan di bumbung */}
      {Array.from({length: 16}, (_, i) => { const u = (t * 4 + (i * 0.381) % 1) % 1, x = 30 + i * 52, y = 296 + (i * 97) % 200; return <g key={i} opacity={Math.sin(Math.PI * u)}><path d={`M${x - 8} ${y}l${-8 - u * 16} ${-10 - u * 14}M${x + 8} ${y}l${8 + u * 16} ${-10 - u * 14}M${x} ${y - 4}v${-10 - u * 18}`} stroke="#dcebf3" strokeWidth={5} strokeLinecap="round" /></g>; })}
      {/* titisan mengalir turun bumbung */}
      {Array.from({length: 9}, (_, i) => { const u = (t * 3 + i * 0.217) % 1, x = 60 + i * 88; return <g key={i} transform={`translate(${x + u * 100} ${290 + u * 250}) rotate(-20) scale(${0.8 * Math.min(1, u * 6, (1 - u) * 6)})`}><path d={drop} fill="#a9d0e6" /></g>; })}
      {/* talang */}
      <Felt d="M-60 540H1010V592H-60Z" f="#c9d3d6" st="#6f8894" /><clipPath id="gt"><rect x={-60} y={544} width={1066} height={26} /></clipPath><g clipPath="url(#gt)"><rect x={-60} y={552} width={1070} height={20} fill="#6fb0d6" /><g transform={`translate(${((t * 8) % 1) * 80} 0)`}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M${-150 + i * 80} 560q20 -12 40 0t40 0`} stroke="#e8f4f8" strokeWidth={5} fill="none" />)}</g></g>
      {/* paip turun */}
      <Felt d="M930 580H1000V640C1000 664 1012 670 1040 670H1180V720H1010C960 720 930 690 930 640Z" f="#dfe6e6" st="#6f8894" /><Felt d="M1150 660H1206V726H1150Z" f="#e9b74a" />
      {[0, 1, 2, 3].map((i) => { const u = (t * 6 + i / 4) % 1, q = u < 0.3 ? [965, 590 + (u / 0.3) * 80] : [965 + ((u - 0.3) / 0.7) * 190, 695]; return <circle key={i} cx={q[0]} cy={q[1]} r={10 * Math.sin(Math.PI * u) + 2} fill="#7fb8dc" />; })}
      {/* tong */}
      <Felt d="M1050 760C1040 840 1040 900 1062 990H1358C1380 900 1380 840 1370 760Z" f="#a86a3d" st="#ffe0b8" />
      {[1118, 1178, 1240, 1302].map((x, i) => <path key={x} d={`M${x} 770C${x + (i - 1.5) * 8} 860 ${x + (i - 1.5) * 6} 920 ${x} 984`} stroke="#7c4a28" strokeWidth={4} strokeDasharray="15 11" fill="none" />)}
      <path d="M1050 762C1050 730 1370 730 1370 762C1370 794 1050 794 1050 762Z" fill="#6d4022" /><clipPath id="wt"><path d="M1062 762C1062 738 1358 738 1358 762C1358 786 1062 786 1062 762Z" /></clipPath><g clipPath="url(#wt)"><rect x={1040} y={level} width={340} height={80} fill="#5fa6d2" />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <ellipse key={i} cx={1180} cy={766} rx={12 + u * 150} ry={3 + u * 20} fill="none" stroke="#e8f4f8" strokeWidth={5 * (1 - u)} strokeDasharray="14 9" />; })}</g>
      {/* aliran jatuh ke tong */}
      <path d={`M1160 722C${1158 + wave(t, 5) * 4} 740 ${1160 + wave(t, 5) * 4} 752 1162 768H1196C1198 752 ${1198 - wave(t, 5) * 4} 740 1196 722Z`} fill="#7fbfe2" /><path d="M1178 726V764" stroke="#fff" strokeWidth={6} strokeDasharray="12 10" strokeDashoffset={-((t * 20) % 1) * 22} strokeLinecap="round" />
      {Array.from({length: 8}, (_, i) => { const u = (t * 5 + i / 8) % 1, d = (i % 2 ? 1 : -1) * (20 + i * 9); return <circle key={i} cx={1180 + d * u * 1.5} cy={758 - 150 * u * (1 - u)} r={8 * Math.sin(Math.PI * u)} fill="#cfe8f5" />; })}
      {[816, 936].map((y) => <Felt key={y} d={`M1046 ${y}C1140 ${y + 14} 1280 ${y + 14} 1374 ${y}V${y + 26}C1280 ${y + 40} 1140 ${y + 40} 1046 ${y + 26}Z`} f="#4c5f70" st="#c9d3d6" />)}
      <Felt d="M1196 890H1232V918H1196Z" f="#e9b74a" /><Felt d="M1204 912H1224V936H1204Z" f="#e9b74a" />
      {/* tin siram + tompok */}
      <g transform="translate(1540 930)"><Felt d="M-70 -90H60L72 60H-82Z" f="#3f9c94" /><Felt d="M66 -20L170 -110L186 -92L74 30Z" f="#3f9c94" /><Felt d="M160 -130L204 -86L190 -74L148 -118Z" f="#2f7a74" /><path d="M-72 -60C-150 -70 -150 40 -80 40" stroke="#2f7a74" strokeWidth={20} fill="none" strokeLinecap="round" /></g>
      <ellipse cx={1720} cy={1016} rx={120} ry={26} fill="#7fb8dc" />{[0, 1].map((i) => { const u = (t * 3 + i / 2) % 1; return <ellipse key={i} cx={1720} cy={1016} rx={10 + u * 100} ry={3 + u * 20} fill="none" stroke="#e8f4f8" strokeWidth={5 * (1 - u)} strokeDasharray="14 9" />; })}
      {Array.from({length: 13}, (_, i) => { const x = i * 155 + 20, sw = wave(t, 2, i * 0.17) * 9; return <path key={i} d={`M${x} 1090C${x - 6} 1040 ${x - 26 + sw} 1020 ${x - 34 + sw} 996C${x - 8 + sw} 1010 ${x + 4} 1030 ${x + 6} 1056C${x + 12} 1020 ${x + 26 + sw} 1000 ${x + 44 + sw} 984C${x + 40 + sw} 1024 ${x + 30} 1050 ${x + 26} 1090Z`} fill={i % 2 ? '#7fae5c' : '#456f3a'} stroke="#d5e8a8" strokeWidth={2.6} strokeDasharray="9 7" />; })}
      {RAIN.slice(44).map((d, i) => { const u = (t * d.k + d.ph) % 1; return <g key={i} transform={`translate(${d.x - u * 60} ${-60 + u * 1120}) rotate(4) scale(${d.s * 1.35 * Math.min(1, u * 9, (1 - u) * 9)})`}><path d={drop} fill={BC[d.c]} /><path d="M-6 8a7 7 0 0 0 5 6" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>; })}
      {FUZZ.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 3 ${f.l} 0`} stroke={i % 2 ? '#fff' : '#0c1630'} strokeWidth={1.3} fill="none" opacity={0.17} />)}
      <rect width={W} height={H} fill="url(#wv)" />
    </svg>
  );
};
