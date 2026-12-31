import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Automaton kayu: sesondol berputar mengangkat bangunan bandar mini; engkol merah berpusing sendiri tanpa sesiapa. */
const RD = '#b5412c', GD = '#d9a441', BL = '#2f5d7c', DK = '#4a2a18', CR = '#f3e3c3';
const CY = 800, B0 = 660;
const B = [{x: 800, k: 1, p: 0, w: 130, h: 170, c: RD}, {x: 960, k: 2, p: 0.3, w: 120, h: 230, c: BL}, {x: 1120, k: 1, p: 0.5, w: 120, h: 150, c: GD}, {x: 1280, k: 2, p: 0.75, w: 130, h: 260, c: RD}, {x: 1440, k: 1, p: 0.25, w: 120, h: 180, c: BL}, {x: 1600, k: 2, p: 0.1, w: 130, h: 200, c: GD}];
const Grain: React.FC<{x: number; y: number; w: number; h: number; n: number}> = ({x, y, w, h, n}) => <g>{Array.from({length: n}, (_, i) => { const q = y + ((i + 0.5) / n) * h; return <path key={i} d={`M${x + 8} ${q}C${x + w * 0.3} ${q - 5 + (i % 3) * 4} ${x + w * 0.6} ${q + 6 - (i % 4) * 3} ${x + w - 8} ${q}`} stroke={DK} strokeWidth={2.4} fill="none" opacity={0.22} />; })}</g>;
const House: React.FC<{b: (typeof B)[0]; i: number; hot: number}> = ({b, i, hot}) => { const {w, h, c} = b; const wins = Math.floor((h - 50) / 52); return <g><rect x={-w / 2 + 8} y={-h + 8} width={w} height={h} fill={DK} opacity={0.35} /><rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill={c} stroke={DK} strokeWidth={5} /><Grain x={-w / 2} y={-h} w={w} h={h} n={Math.floor(h / 16)} />{i % 3 === 0 ? <path d={`M${-w / 2 - 14} ${-h}L0 ${-h - 74}L${w / 2 + 14} ${-h}Z`} fill={DK} stroke={DK} strokeWidth={5} strokeLinejoin="round" /> : i % 3 === 1 ? <g><rect x={-w / 2 - 9} y={-h - 18} width={w + 18} height={24} rx={4} fill={GD} stroke={DK} strokeWidth={5} /><path d={`M-22 ${-h - 18}V${-h - 70}H22V${-h - 18}`} fill={CR} stroke={DK} strokeWidth={5} /><path d={`M0 ${-h - 70}V${-h - 116}`} stroke={DK} strokeWidth={6} /><circle cy={-h - 118} r={9} fill={hot > 0.5 ? '#ff5a3c' : GD} stroke={DK} strokeWidth={4} /></g> : <path d={`M${-w / 2 - 6} ${-h}A${w / 2 + 6} ${w / 2.2} 0 0 1 ${w / 2 + 6} ${-h}Z`} fill={BL} stroke={DK} strokeWidth={5} />}{Array.from({length: wins}, (_, k) => [-1, 1].map((s) => <rect key={`${k}${s}`} x={s * w * 0.24 - 15} y={-h + 24 + k * 52} width={30} height={34} rx={3} fill={hot > 0.5 ? '#ff8f6a' : '#ffe2a0'} stroke={DK} strokeWidth={4} />))}</g>; };
export const Y387AutomatonTown: React.FC = () => {
  const t = useT(), a = t * 360 * 2;
  return (
    <AbsoluteFill style={{background: '#efe0c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7ecd6" /><stop offset="1" stopColor="#dcc299" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c88a56" /><stop offset="1" stopColor="#8a5229" /></linearGradient><linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d48a" /><stop offset="0.5" stopColor="#c8943a" /><stop offset="1" stopColor="#7d5418" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor={DK} stopOpacity="0.5" /><stop offset="1" stopColor={DK} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 940H1920V1080H0Z" fill="#c9a673" />{[965, 1000, 1045].map((y) => <path key={y} d={`M0 ${y}Q960 ${y + 7} 1920 ${y}`} stroke="#9c7743" strokeWidth={3} fill="none" opacity={0.6} />)}<ellipse cx={1170} cy={985} rx={740} ry={48} fill="url(#sh)" />
        {/* langit kayu: matahari dan awan bergantung di rod */}
        <g><rect x={1684} y={250} width={12} height={440} fill={GD} stroke={DK} strokeWidth={3} /><g transform={`translate(1690 210) rotate(${t * 360})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-15 -62L0 -104L15 -62Z" fill={GD} stroke={DK} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${i * 30})`} />)}<circle r={62} fill={GD} stroke={DK} strokeWidth={5} /><circle r={44} fill="none" stroke={DK} strokeWidth={3} opacity={0.4} /></g></g>
        {/* bangunan + rod naik turun */}
        {B.map((b, i) => { const y = 36 * wave(t, 2 * b.k, b.p) - 36, hot = Math.max(0, -y - 44) / 28; return <g key={i} transform={`translate(${b.x} 0)`}><rect x={-8} y={B0 + y + 26} width={16} height={CY - 40 - B0 - y - 48} fill="url(#rd)" stroke={DK} strokeWidth={3} /><g transform={`translate(0 ${B0 + y + 26})`}><House b={b} i={i} hot={hot} /></g></g>; })}
        {/* papan atas kotak (rod menembusi) */}
        <rect x={690} y={B0 + 26} width={1010} height={36} rx={6} fill="url(#wd)" stroke={DK} strokeWidth={5} /><Grain x={690} y={B0 + 26} w={1010} h={36} n={3} />
        <rect x={704} y={B0 + 62} width={982} height={250} fill="#3a2114" />
        {/* aci + sesondol */}
        {B.map((b, i) => { const y = 36 * wave(t, 2 * b.k, b.p) - 36, fy = CY + 38 + y + 36 - 46 - 12; return <g key={i} transform={`translate(${b.x} 0)`}><rect x={-8} y={B0 + 62} width={16} height={fy - B0 - 62 + 12} fill="url(#rd)" stroke={DK} strokeWidth={3} /><rect x={-36} y={fy - 4} width={72} height={16} rx={6} fill="url(#rd)" stroke={DK} strokeWidth={4} /></g>; })}
        <rect x={600} y={CY + 27} width={1170} height={22} rx={8} fill="url(#rd)" stroke={DK} strokeWidth={4} />
        {B.map((b, i) => { const th = 360 * (2 * b.k * t + b.p); return <g key={i} transform={`translate(${b.x} ${CY + 38}) rotate(${th})`}><circle cx={0} cy={0} r={26} fill={DK} /><circle cx={36} cy={0} r={46} fill={[GD, CR, RD][i % 3]} stroke={DK} strokeWidth={5} /><circle cx={36} cy={0} r={33} fill="none" stroke={DK} strokeWidth={2.5} opacity={0.4} /><circle r={11} fill={DK} /><circle cx={66} r={6} fill={DK} /></g>; })}
        {/* rangka hadapan */}
        <rect x={672} y={B0 + 62} width={40} height={272} fill="url(#wd)" stroke={DK} strokeWidth={5} /><rect x={1678} y={B0 + 62} width={40} height={272} fill="url(#wd)" stroke={DK} strokeWidth={5} /><rect x={650} y={934} width={1090} height={44} rx={8} fill="url(#wd)" stroke={DK} strokeWidth={5} /><Grain x={650} y={934} w={1090} h={44} n={3} />{[700, 1690].map((x) => <circle key={x} cx={x - 8 + (x > 1000 ? 16 : 0)} cy={CY + 38} r={25} fill={GD} stroke={DK} strokeWidth={5} />)}
        {/* engkol merah */}
        <g transform={`translate(600 ${CY + 38})`}><g transform={`rotate(${a})`}><rect x={-17} y={-17} width={34} height={150} rx={16} fill="#d8321f" stroke={DK} strokeWidth={5} /><circle r={27} fill="#d8321f" stroke={DK} strokeWidth={5} /><circle r={10} fill={DK} /><g transform={`translate(0 118) rotate(${-a})`}><rect x={-62} y={-19} width={76} height={38} rx={18} fill="#f0533c" stroke={DK} strokeWidth={5} /><path d="M-46 -9H-6" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" /></g></g>
          {/* lengkung gerakan merah */}
          {[0, 1].map((k) => <path key={k} d="M0 -168A168 168 0 0 1 145 -84" fill="none" stroke="#d8321f" strokeWidth={9} strokeLinecap="round" opacity={0.6} strokeDasharray="26 20" transform={`rotate(${a + 150 + k * 180})`} />)}</g>
        {/* roda berduri kecil bersebelahan */}
        <g transform={`translate(1770 ${CY + 38}) rotate(${-a})`}>{Array.from({length: 12}, (_, i) => <rect key={i} x={-8} y={-66} width={16} height={24} rx={4} fill={GD} stroke={DK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}<circle r={48} fill={BL} stroke={DK} strokeWidth={5} />{[0, 90, 180, 270].map((q) => <circle key={q} cy={-27} r={9} fill={DK} transform={`rotate(${q})`} />)}<circle r={11} fill={GD} stroke={DK} strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
