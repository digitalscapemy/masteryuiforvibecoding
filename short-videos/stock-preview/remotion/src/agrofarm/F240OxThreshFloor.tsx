import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari atas: lantai mengirik bulat; dua pasang lembu bertentangan menarik papan pengirik mengelilingi tiang. */
const CX = 1130, CY = 540, R0 = 300;
const STR = (() => { const r = mulberry32(44); return Array.from({length: 1000}, () => { const q = 165 + Math.sqrt(r()) * 275, a = r() * TAU; return {q, a, l: 22 + r() * 40, d: (r() - 0.5) * 1.3, c: Math.floor(r() * 5), k: r()}; }); })();
const SC = ['#f4cf62', '#e2ad3c', '#ffe490', '#c98f2c', '#f8d978'];
/** Lembu dilihat dari atas, menghala +x. */
const Ox: React.FC<{c: [string, string, string]; t: number; p: number}> = ({c, t, p}) => {
  const s = Math.sin(TAU * (t * 14 + p)), h = wave(t, 7, p) * 5;
  return (
    <g>
      <ellipse cx={8} cy={14} rx={92} ry={42} fill="#5a3412" opacity={0.35} />
      {[[44, -30, 1], [44, 30, -1], [-52, -28, -1], [-52, 28, 1]].map(([x, y, d], i) => <ellipse key={i} cx={x + s * d * 13} cy={y} rx={15} ry={9} fill={c[1]} />)}
      <path d={`M-84 0Q-112 ${6 + s * 5} -128 ${wave(t, 3, p) * 22}`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-129} cy={wave(t, 3, p) * 23} r={7} fill="#3b2415" />
      <path d="M-86 0C-90 -34 -52 -42 -20 -36C10 -34 40 -44 62 -30C78 -22 82 22 62 30C40 44 10 34 -20 36C-52 42 -90 34 -86 0Z" fill={c[0]} /><path d="M-86 0C-90 34 -52 42 -20 36C10 34 40 44 62 30C72 26 76 12 76 0C20 12 -40 12 -86 0Z" fill={c[1]} opacity={0.6} />
      <path d="M-80 0H52" stroke={c[2]} strokeWidth={7} strokeLinecap="round" opacity={0.75} /><ellipse cx={38} cy={-2} rx={20} ry={17} fill={c[2]} opacity={0.75} />
      <g transform={`translate(${74} 0) rotate(${h})`}><path d="M-12 -16C8 -20 22 -16 40 -11C52 -7 52 7 40 11C22 16 8 20 -12 16Z" fill={c[0]} /><ellipse cx={42} cy={0} rx={10} ry={9} fill="#e9b7a0" /><circle cx={46} cy={-4} r={1.8} fill="#5a2a1c" /><circle cx={46} cy={4} r={1.8} fill="#5a2a1c" /><path d="M8 -17C-2 -38 12 -46 26 -44C14 -38 12 -28 16 -16ZM8 17C-2 38 12 46 26 44C14 38 12 28 16 16Z" fill="#fff3da" stroke="#b58f62" strokeWidth={2} /><path d="M-2 -16C-16 -26 -22 -30 -26 -24C-20 -16 -10 -12 -2 -10ZM-2 16C-16 26 -22 30 -26 24C-20 16 -10 12 -2 10Z" fill={c[1]} /><circle cx={24} cy={-12} r={2.8} fill="#1f120a" /><circle cx={24} cy={12} r={2.8} fill="#1f120a" /></g>
    </g>
  );
};

export const F240OxThreshFloor: React.FC = () => {
  const t = useT(), A = t * TAU / 2; // simetri 2: setengah pusingan setiap loop
  const press = (a: number) => { let d = ((a - A) % Math.PI + Math.PI) % Math.PI; return d; };
  return (
    <AbsoluteFill style={{background: '#c9824a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gd" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1150}><stop offset="0" stopColor="#e0a066" /><stop offset="0.5" stopColor="#cf8a50" /><stop offset="1" stopColor="#a86236" /></radialGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#f7dfae" /><stop offset="0.8" stopColor="#ecc583" /><stop offset="1" stopColor="#d9a45f" /></radialGradient>
          <radialGradient id="ds"><stop offset="0" stopColor="#ffeec4" stopOpacity="0.55" /><stop offset="1" stopColor="#ffeec4" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gd)" />
        {Array.from({length: 260}, (_, i) => { const r = mulberry32(i + 6), x = r() * W, y = r() * H; return <path key={i} d={`M${x} ${y}q${8 + r() * 16} ${-3 + r() * 6} ${20 + r() * 34} 0`} stroke={i % 2 ? '#b8733f' : '#e6ac74'} strokeWidth={2 + r() * 3} fill="none" strokeLinecap="round" opacity={0.6} />; })}
        {/* pinggir batu + lantai */}
        <circle cx={CX + 16} cy={CY + 22} r={504} fill="#7a4220" opacity={0.35} /><circle cx={CX} cy={CY} r={500} fill="#a8683c" />
        {Array.from({length: 52}, (_, i) => { const r = mulberry32(i + 90), a = i / 52 * TAU, s = 27 + r() * 6; return <g key={i} transform={`translate(${CX + Math.cos(a) * 484} ${CY + Math.sin(a) * 484}) rotate(${a * 57.3 + 90})`}><rect x={-s + 2} y={-19} width={s * 2 - 4} height={38} rx={12} fill={['#cdbfae', '#b9a894', '#ddd0bf'][i % 3]} /><path d={`M${-s + 12} -12H${s - 16}`} stroke="#fff" strokeWidth={5} opacity={0.45} strokeLinecap="round" /></g>; })}
        <circle cx={CX} cy={CY} r={458} fill="url(#fl)" />{Array.from({length: 11}, (_, i) => <circle key={i} cx={CX} cy={CY} r={110 + i * 33} fill="none" stroke="#c98f52" strokeWidth={3} strokeDasharray={`${40 + i * 9} ${26 + i * 5}`} transform={`rotate(${i * 37} ${CX} ${CY})`} opacity={0.3} />)}
        {/* jerami: terangkat sedikit selepas dilalui */}
        {STR.map((s, i) => { const d = press(s.a), near = Math.exp(-((((d > Math.PI / 2 ? d - Math.PI : d) + 0.28) / 0.2) ** 2)) * (s.q > 215 && s.q < 400 ? 1 : 0.2), a = s.a + s.d * 0.4 + Math.PI / 2 + near * (s.k - 0.5) * 1.6, q = s.q + near * (s.k - 0.5) * 30, x = CX + Math.cos(s.a) * q, y = CY + Math.sin(s.a) * q - near * 9, dx = Math.cos(a) * s.l / 2, dy = Math.sin(a) * s.l / 2; return <g key={i}><path d={`M${x - dx + 2} ${y - dy + 4 + near * 8}L${x + dx + 2} ${y + dy + 4 + near * 8}`} stroke="#8f5a1c" strokeWidth={5} opacity={0.35} strokeLinecap="round" /><path d={`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`} stroke={SC[s.c]} strokeWidth={4.4} strokeLinecap="round" />{i % 4 === 0 && <ellipse cx={x + dx} cy={y + dy} rx={11} ry={5} fill={SC[(s.c + 1) % 5]} stroke="#b87a24" strokeWidth={1.4} transform={`rotate(${a * 57.3} ${x + dx} ${y + dy})`} />}</g>; })}
        {/* longgokan bijirin tengah */}
        <circle cx={CX + 6} cy={CY + 10} r={112} fill="#8f5a1c" opacity={0.3} /><circle cx={CX} cy={CY} r={106} fill="#dc9a34" />{Array.from({length: 190}, (_, i) => { const r = mulberry32(i + 700), a = r() * TAU, q = Math.sqrt(r()) * 102; return <ellipse key={i} cx={CX + Math.cos(a) * q} cy={CY + Math.sin(a) * q} rx={8} ry={4.8} fill={['#ffe28a', '#f0b84a', '#c98428', '#fff0bc'][i % 4]} transform={`rotate(${r() * 180} ${CX + Math.cos(a) * q} ${CY + Math.sin(a) * q})`} />; })}
        {/* dua pasukan */}
        {[0, Math.PI].map((o) => {
          const a = A + o, deg = a * 57.3;
          return (
            <g key={o} transform={`rotate(${deg} ${CX} ${CY}) translate(${CX} ${CY})`}>
              {/* tali dari tiang ke kuk */}
              <path d={`M0 0L${R0 - 90} 66`} stroke="#6b4322" strokeWidth={6} /><path d={`M0 0L${R0 - 90} 66`} stroke="#d9b07c" strokeWidth={2} strokeDasharray="8 7" />
              {/* papan pengirik di belakang */}
              <g transform={`translate(${R0} -168) rotate(-34)`}><rect x={-68} y={-48} width={150} height={104} rx={8} fill="#5a3412" opacity={0.35} transform="translate(6 9)" /><path d="M-72 -50H62Q80 -50 80 -36V36Q80 50 62 50H-72Z" fill="#a9703c" />{[-30, 0, 30].map((y) => <path key={y} d={`M-72 ${y}H78`} stroke="#6b4322" strokeWidth={4} />)}<path d="M-50 -50V50M44 -50V50" stroke="#7d4f28" strokeWidth={13} />{[-38, -14, 14, 38].map((y) => [-50, 44].map((x) => <circle key={x + '-' + y} cx={x} cy={y} r={3.4} fill="#e0c090" />))}<path d="M-20 -26h38v52h-38Z" fill="#cdbfae" /><path d="M-14 -20h22" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" /></g>
              <path d={`M${R0 - 4} -112L${R0} -20`} stroke="#6b4322" strokeWidth={9} strokeLinecap="round" />
              {/* pasangan lembu: tangen, menghala +y */}
              <g transform={`translate(${R0} 26) rotate(90)`}><g transform="translate(0 -52)"><Ox c={['#f3e6d2', '#c9ad8c', '#fffaf0']} t={t} p={0.1 + o} /></g><g transform="translate(-4 52)"><Ox c={['#b8683a', '#7f3f1f', '#dc9460']} t={t} p={0.6 + o} /></g><rect x={44} y={-92} width={19} height={184} rx={9} fill="#6b4322" /><rect x={46} y={-88} width={6} height={176} rx={3} fill="#c08a52" /></g>
              {/* habuk */}
              {Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 30), u = (t * 6 + i / 9) % 1; return <circle key={i} cx={R0 + (r() - 0.5) * 150 + u * 20} cy={-210 - u * 90} r={24 + u * 50} fill="url(#ds)" opacity={Math.sin(Math.PI * u)} />; })}
            </g>
          );
        })}
        {/* tiang */}
        <circle cx={CX + 5} cy={CY + 8} r={24} fill="#5a3412" opacity={0.45} /><circle cx={CX} cy={CY} r={22} fill="#7d4f28" /><circle cx={CX} cy={CY} r={15} fill="#c08a52" /><circle cx={CX} cy={CY} r={7} fill="none" stroke="#7d4f28" strokeWidth={2.4} />
        {/* luar lantai: ikatan gandum, serampang, bakul */}
        {[[1790, 180, 20], [1836, 330, -14], [1770, 880, 40], [1850, 760, 8]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={8} cy={12} rx={92} ry={36} fill="#5a3412" opacity={0.3} />{Array.from({length: 16}, (_, j) => <path key={j} d={`M-86 ${(j - 7.5) * 3.4}L40 ${(j - 7.5) * 3}L92 ${(j - 7.5) * 5.4}`} stroke={SC[j % 5]} strokeWidth={6} fill="none" strokeLinecap="round" />)}{Array.from({length: 9}, (_, j) => <ellipse key={j} cx={90 + (j % 2) * 10} cy={(j - 4) * 9} rx={15} ry={6} fill={SC[(j + 2) % 5]} stroke="#b87a24" strokeWidth={1.4} transform={`rotate(${(j - 4) * 5} 90 ${(j - 4) * 9})`} />)}<rect x={-12} y={-30} width={17} height={60} rx={6} fill="#b8402e" /></g>)}
        <g transform="translate(560 960) rotate(-28)"><path d="M-190 4H90" stroke="#5a3412" strokeWidth={13} opacity={0.3} strokeLinecap="round" transform="translate(5 9)" /><path d="M-190 0H90" stroke="#a9703c" strokeWidth={12} strokeLinecap="round" /><path d="M84 0C110 -44 150 -40 200 -40M84 0C120 -14 160 -13 206 -13M84 0C120 14 160 14 206 14M84 0C110 44 150 40 200 41" stroke="#8a5a30" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <rect width={W} height={H} fill="#fff0c8" opacity={0.03 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
