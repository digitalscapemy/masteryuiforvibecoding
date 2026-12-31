import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Sulaman di linen: jambatan bascule terangkat, kapal melintas, sepana amaran merah menyala; semua isian ialah jahitan satin. */
const NV = '#22375c', RD = '#c23a32', LB = '#6d9cc4', GO = '#d9a544', CR = '#fbf4e4', GR = '#8b96a8';
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
// isian satin: poligon cembung -> jahitan selari menegak
const fill = (P: [number, number][], seed: number, gap = 7) => { const r = mulberry32(seed), xs = P.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs); let d = ''; for (let x = x0 + 2; x < x1; x += gap) { const Y: number[] = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if ((p[0] <= x && q[0] > x) || (q[0] <= x && p[0] > x)) Y.push(p[1] + ((x - p[0]) / (q[0] - p[0])) * (q[1] - p[1])); }); Y.sort((a, b) => a - b); for (let k = 0; k + 1 < Y.length; k += 2) d += `M${x.toFixed(1)} ${(Y[k] - r() * 4).toFixed(1)}L${(x + 3).toFixed(1)} ${(Y[k + 1] + r() * 4).toFixed(1)}`; } return d; };
const Satin: React.FC<{p: [number, number][]; c: string; s: number; g?: number}> = ({p, c, s, g = 7}) => { const d = fill(p, s, g), o = 'M' + p.map((q) => q.join(' ')).join('L') + 'Z'; return <g><path d={o} fill={c} stroke="#3b2f22" strokeOpacity={0.25} strokeWidth={5} transform="translate(3 5)" /><path d={o} fill={c} /><path d={d} stroke="#fff" strokeOpacity={0.3} strokeWidth={g * 0.42} strokeLinecap="round" /><path d={d} stroke="#000" strokeOpacity={0.16} strokeWidth={g * 0.3} strokeLinecap="round" transform={`translate(${g * 0.45} 0)`} /></g>; };
const LEAF: [number, number][] = [[0, -13], [330, -7], [330, 9], [0, 17]];
const TOWER: [number, number][] = [[-62, 230], [-62, -150], [62, -150], [62, 230]], ROOF: [number, number][] = [[-78, -148], [0, -250], [78, -148]];
const HULL: [number, number][] = [[-190, -44], [210, -44], [156, 34], [-160, 34]];
const WAVES = [0, 1, 2, 3, 4, 5, 6].map((j) => { let d = `M-160 ${850 + j * 32}`; for (let i = 0; i < 30; i++) d += `q20 -15 40 0t40 0`; return d; });
const WV = (() => { let a = '', b = ''; for (let i = 0; i < 192; i++) a += `M${i * 10} 0V1080`; for (let i = 0; i < 108; i++) b += `M0 ${i * 10}H1920`; return [a, b]; })();
export const Y398DrawbridgeStitch: React.FC = () => {
  const t = useT(), up = ss(0.06, 0.26, t) * (1 - ss(0.74, 0.94, t)), a = 64 * up + 0.7 * up * wave(t, 6), sx = -260 + (t % 1) * 2440, warn = up > 0.02 ? 1 : 0, bl = wave(t, 10) > 0 ? 1 : 0.3;
  const L = 610, R = 1310, DY = 700;
  return (
    <AbsoluteFill style={{background: '#e9dfca'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="v" cx="0.5" cy="0.45" r="0.8"><stop offset="0.4" stopColor="#fff8e8" stopOpacity="0.5" /><stop offset="1" stopColor="#8a7750" stopOpacity="0.35" /></radialGradient></defs>
        <rect width={W} height={H} fill="#e9dfca" /><path d={WV[0]} stroke="#cdbf9f" strokeWidth={3.4} strokeDasharray="7 3" /><path d={WV[1]} stroke="#f6eedc" strokeWidth={3.4} strokeDasharray="6 4" opacity={0.85} /><rect width={W} height={H} fill="url(#v)" />
        {/* bingkai jahitan */}
        <path d="M36 36H1884V1044H36Z" fill="none" stroke={NV} strokeWidth={7} strokeDasharray="26 14" strokeDashoffset={-t * 40 * 4} strokeLinecap="round" /><path d="M56 56H1864V1024H56Z" fill="none" stroke={RD} strokeWidth={4} strokeDasharray="9 12" strokeLinecap="round" />
        {/* awan */}
        {[[330, 210, 1], [1560, 180, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="none" stroke={LB} strokeWidth={8} strokeLinecap="round" strokeDasharray="17 9"><path d="M-110 30Q-130 -14 -78 -20Q-64 -70 -8 -56Q36 -92 74 -44Q128 -42 116 30Z" /><path d="M-70 8H60" opacity={0.6} /></g>)}
        {/* camar */}
        {[[820, 260, 0], [900, 220, 0.3], [1010, 280, 0.6]].map(([x, y, p], i) => { const f = 15 * wave(t, 8, p); return <path key={i} d={`M${x - 30} ${y - f}Q${x - 12} ${y - 16} ${x} ${y}Q${x + 12} ${y - 16} ${x + 30} ${y - f}`} fill="none" stroke={NV} strokeWidth={7} strokeLinecap="round" />; })}
        {/* jalan tetap */}
        <Satin p={[[70, 686], [L, 686], [L, 718], [70, 718]]} c={NV} s={3} /><Satin p={[[R, 686], [1850, 686], [1850, 718], [R, 718]]} c={NV} s={4} />{[170, 330, 490, 1430, 1590, 1750].map((x) => <g key={x}><Satin p={[[x - 17, 718], [x + 17, 718], [x + 17, 880], [x - 17, 880]]} c={GR} s={x} /><path d={`M${x - 78} 722Q${x} 790 ${x + 78} 722`} fill="none" stroke={NV} strokeWidth={6} strokeDasharray="15 8" strokeLinecap="round" /></g>)}{[[70, L - 62], [R + 62, 1850]].map(([p, q]) => <path key={p} d={`M${p} 650H${q}${Array.from({length: Math.floor((q - p) / 36)}, (_, i) => `M${p + 14 + i * 36} 652V682`).join('')}`} stroke={RD} strokeWidth={5} strokeLinecap="round" />)}
        {/* kereta menunggu */}
        {[[470, RD], [370, GO], [1460, LB], [1570, RD]].map(([x, c], i) => <g key={i} transform={`translate(${x} 684)`}><Satin p={[[-38, -34], [38, -34], [42, -8], [-42, -8]]} c={c as string} s={i + 40} g={6} /><Satin p={[[-22, -56], [18, -56], [27, -34], [-27, -34]]} c={CR} s={i + 50} g={6} />{[-22, 22].map((q) => <circle key={q} cx={q} cy={-8} r={9} fill={NV} stroke={CR} strokeWidth={3} strokeDasharray="4 3" />)}</g>)}
        {/* kapal di belakang menara */}
        <g transform={`translate(${sx} ${838 + 6 * wave(t, 3)}) rotate(${1.6 * wave(t, 2)})`}><path d="M50 -230V-140M-20 -190L50 -226L128 -108" stroke={NV} strokeWidth={6} strokeLinecap="round" fill="none" strokeDasharray="15 6" /><Satin p={[[-120, -128], [-30, -128], [-30, -44], [-120, -44]]} c={CR} s={71} /><Satin p={[[-102, -178], [-52, -178], [-52, -128], [-102, -128]]} c={RD} s={72} />{[-104, -74, -50].map((x) => <rect key={x} x={x} y={-108} width={15} height={19} fill={NV} />)}<Satin p={[[-16, -90], [60, -90], [60, -44], [-16, -44]]} c={GO} s={73} /><Satin p={[[64, -90], [140, -90], [140, -44], [64, -44]]} c={LB} s={74} /><Satin p={HULL} c={NV} s={75} /><path d="M-176 -20H192" stroke={RD} strokeWidth={10} strokeDasharray="17 5" /></g>
        {/* daun jambatan */}
        <g transform={`translate(${L + 20} ${DY}) rotate(${-a})`}><Satin p={LEAF} c={RD} s={81} /><path d={`M20 -48H318${Array.from({length: 9}, (_, i) => `M${26 + i * 34} -46V-14`).join('')}`} stroke={NV} strokeWidth={5} strokeLinecap="round" /></g>
        <g transform={`translate(${R - 20} ${DY}) scale(-1 1) rotate(${-a})`}><Satin p={LEAF} c={RD} s={82} /><path d={`M20 -48H318${Array.from({length: 9}, (_, i) => `M${26 + i * 34} -46V-14`).join('')}`} stroke={NV} strokeWidth={5} strokeLinecap="round" /></g>
        {/* menara */}
        {[L, R].map((x, i) => <g key={x} transform={`translate(${x} ${DY - 40})`}><Satin p={TOWER} c={GR} s={91 + i} g={8} /><Satin p={ROOF} c={NV} s={93 + i} g={8} />{[-104, -34].map((y) => <path key={y} d={`M-20 ${y + 46}V${y + 14}A20 20 0 0 1 20 ${y + 14}V${y + 46}Z`} fill={GO} stroke={NV} strokeWidth={6} />)}<path d="M-62 36H62M-62 -136H62" stroke={CR} strokeWidth={8} strokeDasharray="13 6" strokeLinecap="round" /><path d="M-62 120H62M-62 170H62M-20 120V170M24 170V228" stroke={NV} strokeWidth={4} strokeDasharray="10 6" opacity={0.6} />
          <circle cy={-272} r={18} fill={warn ? RD : '#5f8f6b'} stroke={NV} strokeWidth={5} />{warn > 0 && [0, 60, 120, 180, 240, 300].map((q) => <path key={q} d="M0 -30V-54" stroke={RD} strokeWidth={7} strokeLinecap="round" opacity={bl} transform={`translate(0 -272) rotate(${q + 30})`} />)}</g>)}
        {/* air */}
        {WAVES.map((d, j) => <path key={j} d={d} fill="none" stroke={j % 2 ? LB : NV} strokeWidth={8} strokeDasharray="19 7" strokeLinecap="round" opacity={0.95} transform={`translate(${((t * 80 * (j % 2 ? 3 : 2) + j * 27) % 80) - (j % 2 ? 40 : 0)} ${5 * wave(t, 2, j * 0.2)})`} />)}
      </svg>
    </AbsoluteFill>
  );
};
