import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lampu amaran berputar: pemantul dua muka berpusing 4 kali; sinar ke dinding ikut trigonometri, kilauan bila menghala kamera. */
const CX = 1330, CY = 610;
const PITS = (() => { const r = mulberry32(8); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 850, s: 1.5 + r() * 6, d: r() > 0.5})); })();

export const Y402RotaryBeacon: React.FC = () => {
  const t = useT(), a = TAU * 4 * t;
  const spots = [0, Math.PI].map((o) => { const s = Math.sin(a + o), c = Math.cos(a + o); return {on: s > 0.05, x: CX + (420 * c) / Math.max(s, 0.05), i: Math.max(0, s) ** 0.7, w: 330 / Math.max(s, 0.2)}; });
  const front = Math.max(Math.max(0, -Math.sin(a)), Math.max(0, Math.sin(a))) ** 14, amb = 0.55 + 0.45 * Math.abs(Math.sin(a));
  const rx = Math.cos(a), face = Math.sin(a);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#17161b'}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34343d" /><stop offset="0.6" stopColor="#26252d" /><stop offset="1" stopColor="#15141a" /></linearGradient>
        <radialGradient id="spot"><stop offset="0" stopColor="#ff5a3c" stopOpacity="0.95" /><stop offset="0.35" stopColor="#f0261c" stopOpacity="0.6" /><stop offset="1" stopColor="#c0101a" stopOpacity="0" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ff4a34" stopOpacity="0.75" /><stop offset="0.4" stopColor="#e01c1c" stopOpacity="0.3" /><stop offset="1" stopColor="#e01c1c" stopOpacity="0" /></radialGradient>
        <radialGradient id="flare"><stop offset="0" stopColor="#fff6e6" /><stop offset="0.18" stopColor="#ffd0a0" stopOpacity="0.9" /><stop offset="0.5" stopColor="#ff4a30" stopOpacity="0.35" /><stop offset="1" stopColor="#ff2a20" stopOpacity="0" /></radialGradient>
        <linearGradient id="dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e060d" stopOpacity="0.95" /><stop offset="0.22" stopColor="#d51a1e" stopOpacity="0.72" /><stop offset="0.55" stopColor="#ff4a35" stopOpacity="0.5" /><stop offset="0.85" stopColor="#b91119" stopOpacity="0.8" /><stop offset="1" stopColor="#4a040a" stopOpacity="0.96" /></linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#15161a" /><stop offset="0.2" stopColor="#8d929b" /><stop offset="0.34" stopColor="#e4e6ea" /><stop offset="0.5" stopColor="#70747d" /><stop offset="0.82" stopColor="#2c2e35" /><stop offset="1" stopColor="#101115" /></linearGradient>
        <linearGradient id="refl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a2a20" /><stop offset="0.45" stopColor="#ffe9d0" /><stop offset="0.6" stopColor="#fff" /><stop offset="1" stopColor="#93382a" /></linearGradient>
        <linearGradient id="shelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b5863" /><stop offset="0.08" stopColor="#36343d" /><stop offset="1" stopColor="#0f0e13" /></linearGradient>
        <clipPath id="domeC"><path d="M1130 780V560C1130 420 1220 350 1330 350S1530 420 1530 560V780Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wall)" />
      {spots.map((s, i) => s.on && <ellipse key={i} cx={s.x} cy={520} rx={s.w * 1.5} ry={500} fill="url(#spot)" opacity={s.i} />)}
      {/* dinding konkrit: panel, lubang, noda */}
      {[-20, 620, 1260, 1900].map((x) => <g key={x}><path d={`M${x} 0V880`} stroke="#0c0b10" strokeWidth={7} /><path d={`M${x + 5} 0V880`} stroke="#6b6975" strokeOpacity={0.35} strokeWidth={2} /></g>)}
      <path d="M0 420H1920" stroke="#0c0b10" strokeWidth={6} /><path d="M0 425H1920" stroke="#6b6975" strokeOpacity={0.35} strokeWidth={2} />
      {[60, 540, 700, 1180, 1340, 1820].flatMap((x) => [70, 350, 490, 800].map((y) => <g key={x + y * 9}><circle cx={x} cy={y} r={11} fill="#0b0a0e" /><path d={`M${x - 9} ${y + 7}A11 11 0 0 0 ${x + 9} ${y + 7}`} stroke="#77747f" strokeOpacity={0.5} strokeWidth={2} fill="none" /></g>))}
      {PITS.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.s} ry={p.s * 0.6} fill={p.d ? '#0d0c11' : '#77747f'} opacity={p.d ? 0.4 : 0.16} />)}
      <circle cx={CX} cy={CY} r={760} fill="url(#halo)" opacity={amb * 0.8} />
      <rect y={880} width={W} height={200} fill="url(#shelf)" />
      <ellipse cx={CX} cy={930} rx={640} ry={60} fill="url(#spot)" opacity={0.3 + 0.4 * amb} /><ellipse cx={CX} cy={905} rx={330} ry={26} fill="#050406" opacity={0.8} />
      {/* dalam kubah */}
      <g clipPath="url(#domeC)">
        <rect x={1120} y={340} width={420} height={450} fill="#3a060b" />
        <ellipse cx={CX} cy={600} rx={210} ry={260} fill="url(#halo)" opacity={0.6 + 0.4 * amb} />
        <rect x={CX - 15} y={640} width={30} height={150} fill="url(#metal)" />
        {(face > 0 ? [1] : [1]).map(() => { const w = 118 * Math.abs(face) + 16; return <g key="r">
          <path d={`M${CX + rx * 60 - w} 450Q${CX + rx * 96} 575 ${CX + rx * 60 - w} 700H${CX + rx * 60 + w}Q${CX + rx * 30} 575 ${CX + rx * 60 + w} 450Z`} fill="url(#refl)" />
          <path d={`M${CX - rx * 60 - w} 450Q${CX - rx * 96} 575 ${CX - rx * 60 - w} 700H${CX - rx * 60 + w}Q${CX - rx * 30} 575 ${CX - rx * 60 + w} 450Z`} fill="url(#refl)" opacity={0.75} />
        </g>; })}
        <ellipse cx={CX} cy={575} rx={34} ry={58} fill="#fff4dc" /><ellipse cx={CX} cy={575} rx={150} ry={190} fill="url(#flare)" opacity={0.55 + 0.45 * front} />
      </g>
      <path d="M1130 780V560C1130 420 1220 350 1330 350S1530 420 1530 560V780Z" fill="url(#dome)" />
      {Array.from({length: 11}, (_, i) => { const u = -1 + (i + 0.5) / 5.5, x = CX + 200 * Math.sin((u * Math.PI) / 2); return <path key={i} d={`M${x} 780V${352 + 205 * (1 - Math.cos((u * Math.PI) / 2)) + 30}`} stroke={i % 2 ? '#ffb09a' : '#5c060c'} strokeOpacity={0.32} strokeWidth={5} fill="none" />; })}
      <path d="M1164 740V566C1164 470 1212 414 1262 392" stroke="#ffe0d4" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.65} /><path d="M1500 740V590" stroke="#ff9a86" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      <path d="M1104 776H1556V824H1104Z" fill="url(#metal)" /><path d="M1104 776H1556" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} />
      <path d="M1070 824H1590L1612 900H1048Z" fill="url(#metal)" /><path d="M1070 824H1590" stroke="#0a0a0d" strokeWidth={5} />
      {[1110, 1220, 1440, 1550].map((x) => <g key={x}><ellipse cx={x} cy={866} rx={15} ry={11} fill="#17181c" /><ellipse cx={x - 2} cy={863} rx={11} ry={7} fill="#a8acb5" /><path d={`M${x - 8} 863H${x + 6}`} stroke="#17181c" strokeWidth={3} /></g>)}
      <circle cx={CX} cy={575} r={300 + 420 * front} fill="url(#flare)" opacity={0.25 + 0.7 * front} />
      <path d={`M${CX - 900 * front} 575H${CX + 900 * front}`} stroke="#ffb49a" strokeWidth={4} strokeLinecap="round" opacity={0.6 * front} />
    </svg>
  );
};
