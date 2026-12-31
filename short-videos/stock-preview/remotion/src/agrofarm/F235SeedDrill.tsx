import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan tanah: mesin tabur benih kekal di kanan, tanah bergerak ke kiri 12 jarak; benih di belakang mula bercambah. */
const GY = 520, GAP = 128, N = 12, DX = 1290, SEEDY = 664;
const SK = '#f7e7cf', OR = '#f26b2b', NV = '#1c2d4a', DB = '#2f1810', TL = '#2aa198';
const STONES = (() => { const r = mulberry32(8), P = N * GAP; return Array.from({length: 74}, () => ({x: r() * P, y: 580 + r() * 470, s: 6 + r() * 22, c: Math.floor(r() * 4), q: r() * 9})); })();
const smooth = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };

export const F235SeedDrill: React.FC = () => {
  const t = useT(), P = N * GAP, off = t * P, jig = Math.sin(TAU * t * 24) * 2.2;
  const rot = t * 360 * 2; // cakera 12 gigi: 2 pusingan
  const seeds = Array.from({length: 13}, (_, i) => { const x = DX - 10 - ((i + (t * N) % 1) * GAP); return {x, age: (DX - x) / GAP}; });
  return (
    <AbsoluteFill style={{background: SK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a2e" /><stop offset="0.35" stopColor="#5a3422" /><stop offset="1" stopColor="#2a150d" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#c3ccd4" /><stop offset="1" stopColor="#6f7f8f" /></linearGradient>
          <clipPath id="ab"><path d={`M0 ${GY - 300}H${W}V${H}H0Z`} /></clipPath>
        </defs>
        <rect width={W} height={GY + 20} fill={SK} /><circle cx={420} cy={300} r={170} fill="#ffd27a" />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={230} y={330 + i * 25} width={380} height={7 + i * 2} fill={SK} />)}
        {/* rabung jauh bergerak satu lebar */}
        {[0, 1].map((k) => <g key={k} transform={`translate(${k * W - t * W} 0)`}><path d={`M0 ${GY - 60}C200 ${GY - 130} 420 ${GY - 110} 640 ${GY - 70}C860 ${GY - 34} 1100 ${GY - 150} 1340 ${GY - 120}C1580 ${GY - 92} 1740 ${GY - 40} 1920 ${GY - 60}V${GY + 10}H0Z`} fill="#e6b98a" />{[120, 300, 700, 820, 1240, 1650, 1760].map((x, i) => <g key={x} transform={`translate(${x} ${GY - 40})`}><path d="M-4 40V-30H4V40Z" fill="#a8683f" /><circle cy={-52} r={30 + (i % 3) * 8} fill="#c98a5a" /></g>)}</g>)}
        {/* tanah */}
        <path d={`M0 ${GY}H${W}V${H}H0Z`} fill="url(#sl)" />
        <path d={`M0 760C400 730 800 800 1200 760C1500 734 1750 790 1920 764V1080H0Z`} fill={DB} opacity={0.5} />
        <g>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * P - off} 0)`}>{STONES.map((s, i) => { const x = s.x, y = s.y, q = s.s; return s.c === 3 ? <path key={i} d={`M${x} ${y}c${q} ${-q * 0.6} ${q * 2} ${q * 0.6} ${q * 3} 0`} stroke="#b98a5c" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.55} /> : <path key={i} d={`M${x - q} ${y}L${x - q * 0.3} ${y - q * 0.8}L${x + q * 0.7} ${y - q * 0.55}L${x + q} ${y + q * 0.2}L${x + q * 0.2} ${y + q * 0.7}L${x - q * 0.7} ${y + q * 0.5}Z`} fill={['#8c5a3a', '#a9724a', '#3a2014'][s.c]} opacity={0.85} />; })}
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * P / 9 + 20} 860q14 -16 28 0t28 0t28 0`} stroke="#e08a86" strokeWidth={10} fill="none" strokeLinecap="round" opacity={i % 4 === 1 ? 1 : 0} />)}</g>)}</g>
        {/* alur di belakang tiub ditutup semula */}
        <path d={`M${DX - 250} ${GY + 2}C${DX - 190} ${GY + 20} ${DX - 150} ${SEEDY - 70} ${DX - 90} ${SEEDY + 26}H${DX + 70}C${DX + 110} ${SEEDY} ${DX + 130} ${GY + 60} ${DX + 150} ${GY}H${DX - 250}Z`} fill={DB} /><path d={`M${DX - 90} ${SEEDY + 26}H${DX + 70}`} stroke="#8c5a3a" strokeWidth={8} strokeLinecap="round" />
        {/* permukaan bergumpal */}
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * P - off} 0)`}>{Array.from({length: 48}, (_, i) => { const r = mulberry32(i + 30), x = i * P / 48; return x + k * P - off > DX - 230 && x + k * P - off < DX + 140 ? null : <ellipse key={i} cx={x} cy={GY + 5} rx={20 + r() * 12} ry={9 + r() * 9} fill={i % 3 ? '#8a5636' : '#6b3f28'} />; })}</g>)}
        {/* benih + cambah */}
        {seeds.map((s, i) => {
          const g = smooth((s.age - 2.2) / 7), lf = smooth((s.age - 5.2) / 4), edge = smooth((13 - s.age) / 0.7), h = g * (SEEDY - GY + 20 + lf * 110), sw = wave(t, 3, i * 0.13) * 4 * lf, top = SEEDY - h, rt = g * 120;
          return (
            <g key={i} opacity={edge}>
              {g > 0.01 && <g><path d={`M${s.x} ${SEEDY + 8}C${s.x - 6} ${SEEDY + rt * 0.4} ${s.x + 8} ${SEEDY + rt * 0.7} ${s.x} ${SEEDY + 8 + rt}`} stroke="#f3dfb8" strokeWidth={6} fill="none" strokeLinecap="round" />{[0.35, 0.55, 0.75].map((u, j) => <path key={j} d={`M${s.x} ${SEEDY + 8 + rt * u}q${(j % 2 ? 1 : -1) * 26 * g} ${8 * g} ${(j % 2 ? 1 : -1) * 44 * g} ${30 * g}`} stroke="#f3dfb8" strokeWidth={3.4} fill="none" strokeLinecap="round" />)}<path d={`M${s.x} ${SEEDY - 6}C${s.x} ${SEEDY - h * 0.5} ${s.x + sw * 0.4} ${top + h * 0.3} ${s.x + sw} ${top}`} stroke="#8fcf4a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
              {lf > 0.01 && <g transform={`translate(${s.x + sw} ${top}) scale(${lf})`}><path d="M0 4C-20 -34 -62 -44 -92 -20C-66 2 -30 14 0 4Z" fill="#5fae3a" /><path d="M0 4C16 -44 56 -66 92 -50C74 -18 36 6 0 4Z" fill="#8fcf4a" /><path d="M0 6C-10 -34 -6 -70 12 -96C26 -62 20 -26 0 6Z" fill="#a9e060" /></g>}
              <g transform={`translate(${s.x} ${SEEDY}) rotate(${-18 + i * 7})`}><ellipse rx={19} ry={14} fill="#ffc53d" /><path d="M-11 0Q0 5 11 0" stroke="#b5761a" strokeWidth={3} fill="none" /><ellipse cx={-5} cy={-6} rx={7} ry={3} fill="#fff1bd" /></g>
            </g>
          );
        })}
        {/* mesin */}
        <g transform={`translate(0 ${jig})`}>
          <path d={`M${DX + 40} 250H${W + 40}V286H${DX + 40}Z`} fill={NV} /><path d={`M${DX - 200} 372L${DX + 60} 286H${DX + 120}L${DX - 180} 398Z`} fill={NV} />
          {/* tangki benih */}
          <path d={`M${DX - 170} 60H${DX + 220}L${DX + 170} 212H${DX - 90}L${DX - 120} 250H${DX + 130}V212Z`} fill={OR} /><path d={`M${DX - 170} 60H${DX + 220}V92H${DX - 160}Z`} fill="#ff9a5c" /><path d={`M${DX + 100} 92H${DX + 210}L${DX + 170} 212H${DX + 100}Z`} fill="#c94d18" /><path d={`M${DX - 90} 212H${DX + 170}L${DX + 60} 300H${DX - 20}Z`} fill="#c94d18" />
          <path d={`M${DX - 128} 112H${DX + 80}V190H${DX - 98}Z`} fill="#fff4dc" /><path d={`M${DX - 124} ${140 + wave(t, 2) * 3}Q${DX - 20} ${122} ${DX + 80} ${142 - wave(t, 2) * 3}V190H${DX - 98}Z`} fill="#ffc53d" />{Array.from({length: 34}, (_, i) => { const r = mulberry32(i + 5); return <ellipse key={i} cx={DX - 100 + r() * 170} cy={150 + r() * 34 + Math.sin(TAU * (t * 6 + r())) * 2} rx={8} ry={6} fill={i % 2 ? '#ffe39a' : '#e29a24'} />; })}
          {/* cakera pemeteran */}
          <circle cx={DX + 20} cy={322} r={52} fill={NV} /><g transform={`rotate(${rot} ${DX + 20} 322)`}><circle cx={DX + 20} cy={322} r={43} fill={TL} />{Array.from({length: 6}, (_, i) => { const a = i / 6 * TAU; return <g key={i}><circle cx={DX + 20 + Math.cos(a) * 31} cy={322 + Math.sin(a) * 31} r={9} fill={NV} /><ellipse cx={DX + 20 + Math.cos(a) * 31} cy={322 + Math.sin(a) * 31} rx={7} ry={5.4} fill="#ffc53d" /></g>; })}<circle cx={DX + 20} cy={322} r={11} fill="#fff" /></g>
          {/* tiub benih lutsinar */}
          <path d={`M${DX + 2} 370L${DX - 26} ${SEEDY - 30}H${DX + 12}L${DX + 40} 370Z`} fill="#fff" opacity={0.86} stroke={NV} strokeWidth={6} />
          {[0, 1, 2].map((i) => { const u = ((t * N) % 1 + i) / 3; return u > 0.98 ? null : <ellipse key={i} cx={DX + 21 - u * 30} cy={372 + u ** 1.5 * (SEEDY - 380)} rx={12} ry={15} fill="#ffc53d" stroke="#b5761a" strokeWidth={2.4} />; })}
          {/* cakera pembelah di hadapan */}
          <path d={`M${DX + 116} 286L${DX + 168} 470H${DX + 204}L${DX + 160} 286Z`} fill={NV} />
          <g transform={`rotate(${t * 360 * 4} ${DX + 186} 520)`}><path d={'M' + Array.from({length: 48}, (_, i) => { const a = i / 48 * TAU, q = i % 4 < 2 ? 162 : 148; return `${DX + 186 + Math.cos(a) * q} ${520 + Math.sin(a) * q}`; }).join('L') + 'Z'} fill="url(#st)" stroke={NV} strokeWidth={5} /><circle cx={DX + 186} cy={520} r={112} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />{Array.from({length: 6}, (_, i) => { const a = i / 6 * TAU; return <circle key={i} cx={DX + 186 + Math.cos(a) * 74} cy={520 + Math.sin(a) * 74} r={11} fill={NV} opacity={0.6} />; })}<circle cx={DX + 186} cy={520} r={40} fill={OR} stroke={NV} strokeWidth={5} /><circle cx={DX + 186} cy={520} r={12} fill={NV} /></g>
          {/* roda penekan di belakang */}
          <path d={`M${DX - 172} 380L${DX - 318} 430H${DX - 300}L${DX - 150} 400Z`} fill={NV} /><g transform={`rotate(${t * 360 * 5} ${DX - 312} 432)`}><circle cx={DX - 312} cy={432} r={92} fill={NV} />{Array.from({length: 16}, (_, i) => <rect key={i} x={DX - 312 - 9} y={432 - 98} width={18} height={14} fill="#0f1a2c" transform={`rotate(${i * 22.5} ${DX - 312} 432)`} />)}<circle cx={DX - 312} cy={432} r={60} fill={OR} />{[0, 60, 120].map((a) => <path key={a} d={`M${DX - 368} 432H${DX - 256}`} stroke="#ff9a5c" strokeWidth={10} transform={`rotate(${a} ${DX - 312} 432)`} />)}<circle cx={DX - 312} cy={432} r={18} fill="#fff" /></g>
        </g>
        {/* gumpal terpelanting */}
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 300), u = (t * (6 + (i % 3)) + r()) % 1; return <circle key={i} cx={DX + 60 - u * (110 + r() * 150)} cy={GY - 4 - Math.sin(Math.PI * u) * (26 + r() * 80)} r={4 + r() * 8} fill={i % 2 ? '#8a5636' : '#5a3422'} opacity={u > 0.03 && u < 0.97 ? 1 : 0} />; })}
      </svg>
    </AbsoluteFill>
  );
};
