import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj kadbod: hab isihan bungkusan (isometrik); pelencong merah menghantar bungkusan ke gelongsor yang salah. */
const cl = (x: number) => Math.min(1, Math.max(0, x)), ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const I = (x: number, y: number, z = 0): [number, number] => [940 + (x - y) * 0.86, 420 + (x + y) * 0.44 - z];
const P = (p: [number, number, number?][]) => 'M' + p.map(([x, y, z]) => I(x, y, z ?? 0).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const KR = '#d2a56d', K2 = '#b98750', K3 = '#96683a', BL = '#2f6fa8', RD = '#d8402c', CR = '#f2e2c6';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c?: string[]; tape?: string}> = ({x, y, z, w, d, h, c = [KR, K2, K3], tape}) => <g strokeLinejoin="round" stroke="#fff3dc" strokeWidth={2.5}><path d={P([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c[1]} /><path d={P([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={c[2]} /><path d={P([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c[0]} />{tape && <g stroke="none"><path d={P([[x + w * 0.4, y, z + h], [x + w * 0.6, y, z + h], [x + w * 0.6, y + d, z + h], [x + w * 0.4, y + d, z + h]])} fill={tape} /><path d={P([[x + w * 0.4, y + d, z + h], [x + w * 0.6, y + d, z + h], [x + w * 0.6, y + d, z + h * 0.6], [x + w * 0.4, y + d, z + h * 0.6]])} fill={tape} /></g>}</g>;
// tali utama sepanjang x (y 0..110), 3 gelongsor sepanjang y pada x = -120, 200, 520
const CH = [-190, 130, 450], X0 = -900, X1 = 900;
const NP = 8, PK = (() => { const r = mulberry32(4); return Array.from({length: NP}, (_, i) => ({c: [2, 0, 1, 0, 2, 1, 0, 2][i], w: 74 + r() * 22, h: 44 + r() * 34, b: i % 2, hue: i % 3})); })();
const COR = (() => { const r = mulberry32(9); return Array.from({length: 60}, () => [r() * W, r() * H, 40 + r() * 160]); })();
export const Y392ParcelSorter: React.FC = () => {
  const t = useT();
  const items = PK.map((p, i) => { const u = (t * 2 + i / NP) % 1, cx = CH[p.c] + 50, v = u * 2300, dx = cx - X0; let px: number, py: number, pz = 60, rot = 0; if (v < dx) { px = X0 + v; py = 55; } else { px = cx; py = 55 + (v - dx) * 0.9; rot = 1; } if (py > 130) pz = 60 - (py - 130) * 0.1; return {p, i, px, py, pz: Math.max(8, pz), rot, o: rot ? 1 - ss(640, 740, py) : ss(0, 60, v)}; });
  const gate = CH.map((_, k) => { let g = 0; items.forEach((q) => { if (q.p.c === k) { const d = Math.abs(q.px - CH[k] - 50) < 150 && q.py < 190 ? 1 - Math.max(0, Math.abs(q.px - CH[k] - 50) - 40) / 110 - Math.max(0, q.py - 120) / 70 : 0; g = Math.max(g, cl(d)); } }); return g * g * (3 - 2 * g); });
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="co" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M3 0V12" stroke="#a97a45" strokeWidth="2.4" opacity="0.4" /></pattern><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e9d1" /><stop offset="1" stopColor="#dfc191" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={0} width={W} height={H} fill="url(#co)" opacity={0.35} />{COR.map(([x, y, l], i) => <path key={i} d={`M${x} ${y}h${l}`} stroke="#b98750" strokeWidth={2} opacity={0.22} />)}
        {/* bayang lantai */}
        <path d={P([[X0, 20], [X1, 20], [X1, 170], [X0, 170]])} fill="#8a5d30" opacity={0.28} />{CH.map((x) => <path key={x} d={P([[x + 14, 130], [x + 130, 130], [x + 130, 790], [x + 14, 790]])} fill="#8a5d30" opacity={0.25} />)}
        {/* kaki tali */}
        {Array.from({length: 10}, (_, i) => <Box key={i} x={X0 + 60 + i * 190} y={96} z={0} w={20} d={14} h={44} c={[BL, '#275d8d', '#1f4a70']} />)}
        <Box x={X0} y={0} z={40} w={X1 - X0} d={112} h={18} c={['#8b6a4a', BL, '#1f4a70']} />
        {Array.from({length: 46}, (_, i) => { const x = X0 + (((i + (t * 2 * 2300) / 40) * 40) % (X1 - X0)); return <path key={i} d={P([[x, 8, 58], [x + 7, 8, 58], [x + 7, 104, 58], [x, 104, 58]])} fill="#5e432b" />; })}
        {/* imbasan gerbang */}
        <Box x={-640} y={-26} z={40} w={44} d={14} h={170} c={[CR, '#d9c4a0', '#c2a878']} />
        {/* gelongsor */}
        {CH.map((x, k) => <g key={k}><path d={P([[x, 112, 56], [x + 100, 112, 56], [x + 100, 700, 2], [x, 700, 2]])} fill="#a9774a" stroke="#fff3dc" strokeWidth={2.5} />{Array.from({length: 20}, (_, i) => { const q = (i + (t * 80) % 1) / 20, y = 116 + q * 580; return <path key={i} d={P([[x + 8, y, 57 - q * 54], [x + 92, y, 57 - q * 54], [x + 92, y + 7, 57 - q * 54], [x + 8, y + 7, 57 - q * 54]])} fill="#6d4a2a" opacity={0.75} />; })}<path d={P([[x, 112, 56], [x, 700, 2], [x, 700, 24], [x, 112, 78]])} fill={k === 1 ? '#a32b1b' : '#275d8d'} stroke="#fff3dc" strokeWidth={2.5} /></g>)}
        {/* bungkusan disusun ikut kedalaman */}
        {[...items].sort((a, b) => a.px + a.py - b.px - b.py).map(({p, i, px, py, pz, o}) => <g key={i} opacity={o}><Box x={px - p.w / 2} y={py - 34} z={pz} w={p.w} d={68} h={p.h} c={p.hue === 2 ? ['#f0dcb8', '#d9bf92', '#c0a374'] : p.hue ? ['#5b97c8', BL, '#1f4a70'] : undefined} tape={p.hue === 1 ? CR : p.b ? RD : BL} /></g>)}
        {CH.map((x, k) => <g key={k}><path d={P([[x + 100, 112, 56], [x + 100, 700, 2], [x + 100, 700, 26], [x + 100, 112, 80]])} fill={k === 1 ? RD : BL} stroke="#fff3dc" strokeWidth={2.5} /><Box x={x - 12} y={700} z={0} w={126} d={104} h={44} c={k === 1 ? ['#a32b1b', RD, '#a32b1b'] : ['#1f4a70', BL, '#1f4a70']} />
          {/* pelencong merah */}
          {(() => { const a = gate[k] * 0.95, hx = x + 104, hy = 116, L = 142, ex = hx + (gate[k] > 0 ? Math.sin(a) * 26 : 0), ey = hy - Math.sin(a) * L, bx = hx + (1 - Math.sin(a)) * L * 0.72, by = ey; return <g strokeLinejoin="round"><path d={P([[hx, hy, 58], [gate[k] > 0.02 ? ex + (bx - ex) * (1 - gate[k]) : bx, by, 58], [gate[k] > 0.02 ? ex + (bx - ex) * (1 - gate[k]) : bx, by, 92], [hx, hy, 92]])} fill={RD} stroke="#fff3dc" strokeWidth={4} /><Box x={hx - 9} y={hy - 9} z={56} w={18} d={18} h={48} c={['#f0705c', RD, '#a32b1b']} /></g>; })()}
          {(() => { const [lx, ly] = I(x + 150, 128, 150); return <g><path d={`M${lx} ${ly}V${ly + 100}`} stroke="#6d4a2a" strokeWidth={7} /><circle cx={lx} cy={ly} r={19} fill={gate[k] > 0.3 ? RD : '#f0c04a'} stroke="#fff3dc" strokeWidth={4} />{gate[k] > 0.05 && <circle cx={lx} cy={ly} r={26 + 20 * gate[k]} fill="none" stroke={RD} strokeWidth={5} opacity={gate[k] * (0.7 + 0.3 * wave(t, 20))} />}</g>; })()}</g>)}
        <Box x={-640} y={124} z={0} w={44} d={14} h={210} c={[CR, '#d9c4a0', '#c2a878']} /><Box x={-646} y={-28} z={210} w={56} d={170} h={36} c={[RD, '#a32b1b', '#8a2114']} />{(() => { const q = 0.5 + 0.5 * wave(t, 8); const [a, b] = I(-618, 4 + q * 98, 60), [c, d] = I(-618, 57, 208); return <path d={`M${c} ${d}L${a} ${b}`} stroke={RD} strokeWidth={5} opacity={0.75} />; })()}
      </svg>
    </AbsoluteFill>
  );
};
