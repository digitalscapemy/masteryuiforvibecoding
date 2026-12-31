import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pelabuhan kontena waktu malam Ramadan, isometrik: kren memindahkan kontena kapal <-> darmaga berulang. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const OX = 980, OY = 520, C = 0.866;
const I = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const P = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const PAL = [['#f08a4b', '#d86a34', '#b04f28'], ['#3f9fb0', '#2c7f92', '#1f6176'], ['#f3c65a', '#dba53c', '#b5822c'], ['#e9ecef', '#c3cbd6', '#98a5b8'], ['#d9545a', '#b53d48', '#8c2d3c'], ['#4f6fb0', '#3b5795', '#2b4178']];
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]; rib?: number}> = ({x, y, z, w, d, h, c, rib = 0}) => (
  <g><polygon points={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><polygon points={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /><polygon points={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} />
    {rib > 0 && <path d={N(rib - 1, (i) => { const q = x + ((i + 1) / rib) * w; return `M${I(q, y + d, z + 3).join(' ')}L${I(q, y + d, z + h - 3).join(' ')}`; }).join('')} stroke={c[2]} strokeWidth={2} opacity={0.6} />}</g>
);
const L = ({a, b, w = 7, c = '#f4f0e6'}: {a: [number, number]; b: [number, number]; w?: number; c?: string}) => <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
const e = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
// fasa kren: angkat kapal -> jalan -> letak darmaga -> naik kosong -> turun ambil semula -> balik kapal
const crane = (t: number) => { const tr = e(0.12, 0.34, t) - e(0.62, 0.84, t); let dn = 1 - e(0.02, 0.12, t) + e(0.34, 0.44, t) - e(0.47, 0.53, t) + e(0.55, 0.61, t) - e(0.62, 0.7, t) * 0 ; const hold = t < 0.455 || t > 0.6; if (t > 0.61) dn = 1 - e(0.61, 0.68, t) + e(0.84, 0.94, t); return {tr, dn, hold}; };
const r = mulberry32(359);
const STACK = N(7, (i) => N(4, (j) => ({n: 1 + Math.floor(r() * 3.2), c: N(4, () => Math.floor(r() * 6)), i, j}))).flat();

const Crane: React.FC<{x: number; t: number; k: number}> = ({x, t, k}) => {
  const {tr, dn, hold} = crane(t), y = -150 + tr * 330, zt = 330, base = 62 + (1 - tr) * 74, z = base + (1 - dn) * (238 - (1 - tr) * 74), c = PAL[k], leg = '#e2574a', dk = '#a93a3c';
  const red = (a: [number, number], b: [number, number], w = 9, q = leg) => <L a={a} b={b} w={w} c={q} />;
  return (
    <g>
      {red(I(x, 34, 6), I(x, 34, zt), 10, dk)}{red(I(x + 120, 34, 6), I(x + 120, 34, zt), 10, dk)}{red(I(x, 34, 170), I(x + 120, 34, 170), 7, dk)}
      <polygon points={P([I(x + 44, -290, zt + 14), I(x + 76, -290, zt + 14), I(x + 76, 330, zt + 14), I(x + 44, 330, zt + 14)])} fill="#ff7a62" /><polygon points={P([I(x + 76, -290, zt - 4), I(x + 76, 330, zt - 4), I(x + 76, 330, zt + 14), I(x + 76, -290, zt + 14)])} fill="#8c2d3c" /><polygon points={P([I(x + 44, 330, zt - 4), I(x + 76, 330, zt - 4), I(x + 76, 330, zt + 14), I(x + 44, 330, zt + 14)])} fill={leg} />
      {red(I(x + 60, 34, zt + 10), I(x + 60, 34, zt + 150), 9)}{red(I(x + 60, 34, zt + 150), I(x + 60, -270, zt + 16), 5)}{red(I(x + 60, 34, zt + 150), I(x + 60, 300, zt + 16), 5)}
      <circle cx={I(x + 60, 34, zt + 160)[0]} cy={I(x + 60, 34, zt + 160)[1]} r={6 + 3 * Math.max(0, wave(t, 5, k * 0.2))} fill="#ffe08a" />
      {/* kabel + kontena */}
      {[0, 40].map((q) => <L key={q} a={I(x + 40 + q, y, zt - 4)} b={I(x + 40 + q, y, z + 46)} w={2.6} c="#ffe9c8" />)}
      {hold && <Box x={x} y={y - 24} z={z} w={120} d={48} h={42} c={c} rib={9} />}<Box x={x + 14} y={y - 20} z={z + 42} w={92} d={40} h={7} c={['#ffe08a', '#dba53c', '#b5822c']} />
      <Box x={x + 34} y={y - 22} z={zt - 18} w={52} d={44} h={16} c={['#fff6e0', '#d6dbe4', '#98a5b8']} />
      {red(I(x, 210, 6), I(x, 210, zt), 11)}{red(I(x + 120, 210, 6), I(x + 120, 210, zt), 11)}{red(I(x, 210, 180), I(x + 120, 210, 180), 8)}{red(I(x, 210, 6), I(x + 120, 210, 180), 4)}{red(I(x, 34, zt), I(x, 210, zt), 10)}{red(I(x + 120, 34, zt), I(x + 120, 210, zt), 10)}{red(I(x + 120, 34, 120), I(x + 120, 210, 120), 7)}
    </g>
  );
};
export const M359PortCranes: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 3, c1 = crane(t), t2 = (t + 0.5) % 1, c2 = crane(t2);
  const trk = (p: number) => -900 + ((t + p) % 1) * 1900;
  return (
    <AbsoluteFill style={{background: '#143a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="se" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c5478" /><stop offset="1" stopColor="#123552" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#ffe39a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#se)" /><g transform="translate(300 140) scale(0.86)">
        {N(90, (i) => { const x = (i * 211) % 1500 - 700, y = -((i * 97) % 1100) - 40, [a, b] = I(x + (wave(t, 1, i * 0.13)) * 16, y), w = 14 + (i % 4) * 12; return <path key={i} d={`M${a} ${b}q${w / 2} -6 ${w} 0t${w} 0`} stroke="#5fa9c4" strokeWidth={3} fill="none" opacity={0.25 + 0.25 * wave(t, 2, i * 0.29)} strokeLinecap="round" />; })}
        {/* bulan terpantul di laut kiri */}
        <g transform="translate(1690 150)">{N(11, (i) => { const y = -92 + i * 18.4, o = Math.sqrt(Math.max(0, 1 - (y / 102) ** 2)) * 102, q = y + 22, inn = Math.abs(q) < 84 ? Math.sqrt(84 * 84 - q * q) : 0, x1 = -o, x2 = inn ? 30 - inn : o, w = wave(t, 2, i * 0.11) * 9; return x2 > x1 ? <rect key={i} x={x1 + w} y={y - 6} width={x2 - x1} height={11.5} rx={5.7} fill="#fbeec4" opacity={0.9} /> : null; })}</g>
        {/* kapal */}
        <g transform={`translate(0 ${bob})`}>
          <polygon points={P([I(-520, -60, -6), I(400, -60, -6), I(520, -170, -6), I(400, -286, -6), I(-520, -286, -6)])} fill="#0c2a44" opacity={0.6} />
          <polygon points={P([I(-500, -80, 0), I(380, -80, 0), I(380, -80, 60), I(-500, -80, 60)])} fill="#23314f" /><polygon points={P([I(380, -80, 0), I(480, -175, 0), I(510, -175, 74), I(380, -80, 60)])} fill="#18233c" /><polygon points={P([I(-500, -80, 0), I(380, -80, 0), I(380, -80, 14), I(-500, -80, 14)])} fill="#d9545a" /><polygon points={P([I(380, -80, 0), I(480, -175, 0), I(484, -175, 14), I(380, -80, 14)])} fill="#a93a3c" />
          <polygon points={P([I(-500, -280, 60), I(380, -280, 60), I(510, -175, 74), I(380, -80, 60), I(-500, -80, 60)])} fill="#5d7391" />
          <Box x={-490} y={-262} z={60} w={86} d={164} h={150} c={['#fff6e6', '#dfe4ec', '#a9b6c8']} />{N(5, (k) => N(3, (q) => { const [a, b] = I(-404, -240 + k * 30, 90 + q * 38); return <path key={k + '' + q} d={`M${a} ${b}l15.6 9v17l-15.6 -9Z`} fill="#ffd27a" opacity={0.65 + 0.35 * wave(t, 1 + (k % 2), k * 0.3 + q * 0.2)} />; }))}<Box x={-470} y={-210} z={210} w={40} d={50} h={46} c={['#ff9a6a', '#e2574a', '#a93a3c']} />
          {N(3, (row) => N(5, (i) => { const x = -380 + i * 140, y = -262 + row * 56, slot1 = i === 3 && row === 2, slot2 = i === 0 && row === 2; const n = slot1 || slot2 ? 1 : 1 + ((i * 2 + row * 3) % 3); return N(n, (z) => <Box key={row + '-' + i + '-' + z} x={x} y={y} z={62 + z * 43} w={120} d={48} h={42} c={PAL[(i * 3 + row * 2 + z * 5) % 6]} rib={9} />); }))}
        </g>
        {/* darmaga */}
        <Box x={-900} y={0} z={-60} w={2600} d={1300} h={60} c={['#8d97a8', '#5f6b80', '#4d586c']} /><polygon points={P([I(-900, 0), I(1700, 0), I(1700, 16), I(-900, 16)])} fill="#f3c65a" />
        {[34, 210].map((y) => <L key={y} a={I(-900, y)} b={I(1700, y)} w={5} c="#4d586c" />)}{[262, 340].map((y) => <path key={y} d={`M${I(-900, y).join(' ')}L${I(1700, y).join(' ')}`} stroke="#fff3cf" strokeWidth={4} strokeDasharray="30 22" opacity={0.7} />)}
        {N(12, (i) => { const [a, b] = I(-800 + i * 150, 8); return <g key={i}><ellipse cx={a} cy={b} rx={11} ry={6} fill="#2b3650" /><rect x={a - 7} y={b - 14} width={14} height={14} fill="#2b3650" /></g>; })}
        {!c1.hold && <Box x={40} y={156} z={18} w={120} d={48} h={42} c={PAL[0]} rib={9} />}{!c2.hold && <Box x={-380} y={156} z={18} w={120} d={48} h={42} c={PAL[1]} rib={9} />}
        <Crane x={-380} t={t2} k={1} /><Crane x={40} t={t} k={0} />
        {/* trak */}
        {[0.1, 0.45, 0.8].map((p, i) => { const x = trk(p); return <g key={i}><Box x={x} y={284} z={8} w={128} d={44} h={9} c={['#4a5570', '#39435c', '#2b3650']} /><Box x={x + 2} y={284} z={17} w={112} d={44} h={40} c={PAL[(i * 2 + 2) % 6]} rib={8} /><Box x={x + 122} y={286} z={8} w={34} d={40} h={40} c={['#fff6e6', '#e2574a', '#bfe3ea']} /><circle cx={I(x + 160, 306, 16)[0]} cy={I(x + 160, 306, 16)[1]} r={44} fill="url(#g)" /></g>; })}
        {/* kawasan simpanan */}
        {STACK.sort((a, b) => a.i + a.j - b.i - b.j).map((s) => N(s.n, (z) => <Box key={s.i + '-' + s.j + '-' + z} x={-420 + s.i * 136} y={400 + s.j * 74 + (s.j > 1 ? 40 : 0)} z={z * 43} w={122} d={50} h={42} c={PAL[s.c[z]]} rib={9} />))}
        {/* surau pelabuhan */}
        <g><Box x={560} y={-10 + 60} z={0} w={150} d={130} h={86} c={['#fbf3e2', '#e9d9bd', '#c9b48f']} />{(() => { const [a, b] = I(635, 115, 86); return <g transform={`translate(${a} ${b})`}><path d="M-62 4C-74 -46 -30 -66 0 -104C30 -66 74 -46 62 4Q0 34 -62 4Z" fill="#2f9a8c" /><path d="M0 -104C30 -66 74 -46 62 4Q34 18 10 19C40 -30 20 -70 0 -104Z" fill="#1f7468" /><path d="M0 -104V-128" stroke="#ffe08a" strokeWidth={5} /><path transform="translate(0 -142) scale(0.15) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe08a" /></g>; })()}{N(3, (k) => { const [a, b] = I(585 + k * 42, 180, 14); return <path key={k} d={`M${a} ${b}v-34q10 -16 21 12v34Z`} fill="#ffcf6a" opacity={0.8 + 0.2 * wave(t, 1, k * 0.3)} />; })}<Box x={720} y={150} z={0} w={26} d={26} h={210} c={['#fbf3e2', '#e9d9bd', '#c9b48f']} />{(() => { const [a, b] = I(733, 163, 210); return <path d={`M${a - 22} ${b}Q${a} ${b - 30} ${a} ${b - 74}Q${a} ${b - 30} ${a + 22} ${b}Q${a} ${b + 14} ${a - 22} ${b}Z`} fill="#2f9a8c" />; })()}</g>
        {[[-560, 240], [-120, 366], [330, 366], [470, 240]].map(([x, y], i) => { const a = I(x, y), b = I(x, y, 190); return <g key={i}><L a={a} b={b} w={6} c="#2b3650" /><circle cx={b[0]} cy={b[1]} r={90} fill="url(#g)" opacity={0.75 + 0.15 * wave(t, 2, i * 0.3)} /><circle cx={b[0]} cy={b[1]} r={9} fill="#fff6d0" /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
