import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster retro: dinding rak farmasi lama, tangga beroda meluncur kiri kanan, lampu dan kipas siling berputar. */
const G1 = '#0f4a3f', G2 = '#1c6b58', G3 = '#2f8c72', CR = '#f6e7c4', CU = '#d9713c', YE = '#f2b63c', DK = '#082c27';
const r = mulberry32(255);
type B = {x: number; y: number; k: number; w: number; h: number; c: string; p: number};
const BT: B[] = [];
[268, 440, 612, 784].forEach((y, row) => {let x = 74; while (x < 1836) {const w = 44 + r() * 44; if (x + w > 1846) break; if (Math.abs(((x - 60) % 450) - 0) < 22) {x += 26; continue;} BT.push({x: x + w / 2, y, k: Math.floor(r() * 6), w, h: 74 + r() * 46, c: [CU, YE, CR, '#8fc7a8', '#b9472d', '#e8a25a'][Math.floor(r() * 6)], p: r() + row * 0.1}); x += w + 10 + r() * 12;}});
const Bottle: React.FC<{b: B}> = ({b: {k, w, h, c}}) => {
  const a = w / 2;
  if (k === 0) return <g><path d={`M${-a} 0V${-h * 0.62}Q${-a} ${-h * 0.76} ${-a * 0.4} ${-h * 0.8}V${-h * 0.94}H${a * 0.4}V${-h * 0.8}Q${a} ${-h * 0.76} ${a} ${-h * 0.62}V0Z`} fill={c} /><rect x={-a * 0.5} y={-h} width={a} height={h * 0.09} rx={3} fill={DK} /><rect x={-a * 0.72} y={-h * 0.5} width={a * 1.44} height={h * 0.3} fill={CR} /><path d={`M${-a * 0.4} ${-h * 0.4}h${a * 0.8}M${-a * 0.3} ${-h * 0.29}h${a * 0.6}`} stroke={DK} strokeWidth={4} /></g>;
  if (k === 1) return <g><rect x={-a} y={-h * 0.8} width={w} height={h * 0.8} rx={9} fill={c} /><rect x={-a * 0.84} y={-h * 0.94} width={w * 0.84} height={h * 0.16} rx={6} fill={DK} /><circle cy={-h * 0.4} r={a * 0.56} fill={CR} /><path d={`M0 ${-h * 0.4 - a * 0.32}V${-h * 0.4 + a * 0.32}M${-a * 0.32} ${-h * 0.4}H${a * 0.32}`} stroke={G2} strokeWidth={7} /></g>;
  if (k === 2) return <g><path d={`M${-a} 0C${-a * 1.1} ${-h * 0.3} ${-a * 0.7} ${-h * 0.5} ${-a * 0.34} ${-h * 0.62}V${-h * 0.86}H${a * 0.34}V${-h * 0.62}C${a * 0.7} ${-h * 0.5} ${a * 1.1} ${-h * 0.3} ${a} 0Z`} fill={c} /><circle cy={-h * 0.93} r={a * 0.36} fill={DK} /></g>;
  if (k === 3) return <g>{[0, 1].map((i) => <rect key={i} x={-a} y={-h * 0.42 * (i + 1)} width={w} height={h * 0.4} rx={4} fill={i ? c : CR} />)}{[0, 1].map((i) => <path key={i} d={`M${-a * 0.6} ${-h * 0.42 * (i + 0.5)}h${w * 0.6}`} stroke={DK} strokeWidth={5} />)}</g>;
  if (k === 4) return <g><rect x={-a} y={-h * 0.7} width={w} height={h * 0.7} fill={CR} rx={6} /><path d={`M${-a} ${-h * 0.7}Q0 ${-h * 1.05} ${a} ${-h * 0.7}Z`} fill={c} /><circle cy={-h * 0.93} r={7} fill={c} /><rect x={-a} y={-h * 0.46} width={w} height={h * 0.2} fill={c} /></g>;
  return <g><rect x={-a * 0.8} y={-h * 0.9} width={w * 0.8} height={h * 0.9} rx={a * 0.5} fill={c} /><rect x={-a * 0.8} y={-h * 0.54} width={w * 0.8} height={h * 0.3} fill={DK} opacity={0.5} /></g>;
};
export const D255PharmacyShelf: React.FC = () => {
  const t = useT(), lx = 900 + wave(t, 1, 0.1) * 560, v = Math.cos((t + 0.1) * Math.PI * 2), roll = (wave(t, 1, 0.1) * 560 * 180) / (Math.PI * 24);
  return (
    <AbsoluteFill style={{background: G1}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={G1} />
        <path d="M0 0H1920V120C1500 176 1400 100 960 100S420 176 0 120Z" fill={CU} /><path d="M0 120C420 176 520 100 960 100S1500 176 1920 120V138C1500 194 1400 118 960 118S420 194 0 138Z" fill={YE} />
        {/* rak */}
        {[268, 440, 612, 784].map((y) => <g key={y}><rect x={50} y={y - 150} width={1820} height={150} fill={DK} opacity={0.55} /><rect x={36} y={y} width={1848} height={20} fill={YE} /><rect x={36} y={y + 12} width={1848} height={8} fill="#b97f1e" /></g>)}
        {[60, 510, 960, 1410, 1860].map((x) => <rect key={x} x={x - 13} y={150} width={26} height={680} fill={G3} />)}
        {BT.map((b, i) => {const d = Math.exp(-(((b.x - lx) / 90) ** 2)) * Math.abs(v); return <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${d * 5 * wave(t, 30, b.p)})`}><Bottle b={b} /></g>;})}
        {/* sinar */}
        <path d="M960 118L300 830H1620Z" fill={CR} opacity={0.12 + 0.04 * wave(t, 2)} />
        {/* laci bawah */}
        <rect x={36} y={826} width={1848} height={150} fill={G2} />{Array.from({length: 10}, (_, i) => <g key={i}><rect x={56 + i * 183} y={846} width={162} height={110} rx={8} fill={G3} /><rect x={66 + i * 183} y={856} width={142} height={90} rx={5} fill={G2} /><circle cx={137 + i * 183} cy={912} r={10} fill={YE} /><rect x={107 + i * 183} y={870} width={60} height={22} fill={CR} /></g>)}
        <rect y={976} width={W} height={104} fill={CU} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 - 40} 976L${i * 160 - 90} 1080`} stroke="#a94f24" strokeWidth={5} />)}<rect y={976} width={W} height={12} fill={DK} opacity={0.4} />
        {/* tangga */}
        <rect x={36} y={178} width={1848} height={14} rx={7} fill="#b97f1e" />
        <g transform={`translate(${lx} 0)`}>
          <path d="M-58 190L-104 1000M58 190L104 1000" stroke={DK} strokeWidth={30} strokeLinecap="round" opacity={0.35} transform="translate(26 12)" /><path d="M-58 190L-104 1000M58 190L104 1000" stroke={CR} strokeWidth={26} strokeLinecap="round" />
          {Array.from({length: 9}, (_, i) => {const y = 262 + i * 84, w = 62 + ((y - 190) / 810) * 46; return <g key={i}><path d={`M${-w} ${y}H${w}`} stroke="#c9a96a" strokeWidth={21} strokeLinecap="round" /><path d={`M${-w} ${y - 4}H${w}`} stroke={CR} strokeWidth={10} strokeLinecap="round" /></g>;})}
          {[-104, 104].map((x) => <g key={x} transform={`translate(${x} 1012) rotate(${roll})`}><circle r={26} fill={DK} /><circle r={11} fill={YE} /><path d="M-22 0H22M0 -22V22" stroke={YE} strokeWidth={4} /></g>)}{[-58, 58].map((x) => <circle key={x} cx={x} cy={184} r={16} fill={DK} />)}
          <g transform={`rotate(${-v * 4} 0 520)`}><path d="M-70 600H70L56 690H-56Z" fill="#b9472d" /><path d="M-60 600C-60 540 60 540 60 600" stroke="#7d2a18" strokeWidth={9} fill="none" />{[-34, 0, 32].map((x, i) => <g key={x} transform={`translate(${x} 604)`}><rect x={-13} y={-40} width={26} height={42} rx={6} fill={[YE, '#8fc7a8', CR][i]} /><rect x={-9} y={-50} width={18} height={12} fill={DK} /></g>)}<path d="M-70 600H70V618H-70Z" fill="#d9713c" /></g>
        </g>
        {/* lampu */}
        {[330, 960, 1590].map((x, i) => <g key={x} transform={`rotate(${wave(t, 1, i * 0.2) * 1.6} ${x} 0)`}><path d={`M${x} 0V70`} stroke={DK} strokeWidth={7} /><path d={`M${x - 74} 128C${x - 70} 84 ${x - 30} 66 ${x} 66S${x + 70} 84 ${x + 74} 128Z`} fill={CR} /><ellipse cx={x} cy={129} rx={42} ry={12} fill="#fff6d0" /></g>)}
        <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={CR} strokeWidth={12} />
      </svg>
    </AbsoluteFill>
  );
};
