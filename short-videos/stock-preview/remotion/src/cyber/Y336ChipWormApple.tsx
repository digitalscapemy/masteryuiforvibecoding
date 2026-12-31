import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj kertas: cip pemproses sebagai epal berdaun, ulat digital hijau keluar masuk lubang. */
const CX = 560, CY = 580;
const tear = (s: number, pts: [number, number][], j = 7) => { const r = mulberry32(s), o: string[] = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 24)); for (let k = 0; k < n; k++) o.push(`${(p[0] + ((q[0] - p[0]) * k) / n + (r() - 0.5) * j).toFixed(1)} ${(p[1] + ((q[1] - p[1]) * k) / n + (r() - 0.5) * j).toFixed(1)}`); }); return `M${o.join('L')}Z`; };
const arc = (cx: number, cy: number, rx: number, ry: number, n = 26): [number, number][] => Array.from({length: n}, (_, i) => [cx + Math.cos((i / n) * 6.283) * rx, cy + Math.sin((i / n) * 6.283) * ry]);
const APPLE: [number, number][] = [[0, -250], [70, -290], [170, -300], [270, -250], [320, -150], [330, -20], [300, 110], [240, 220], [160, 296], [80, 310], [0, 286], [-80, 310], [-160, 296], [-240, 220], [-300, 110], [-330, -20], [-320, -150], [-270, -250], [-170, -300], [-70, -290]].map(([x, y]) => [CX + x, CY + y]);
const FIB = (() => { const r = mulberry32(4); return Array.from({length: 260}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${((r() - 0.5) * 26).toFixed(0)} ${((r() - 0.5) * 26).toFixed(0)}`).join(''); })();
const Cut: React.FC<{d: string; c: string; tr?: string; w?: number}> = ({d, c, tr, w = 9}) => <g transform={tr}><path d={d} fill="#3b1c14" opacity={0.25} transform="translate(8 13)" /><path d={d} fill={c} stroke="#fffaf0" strokeWidth={w} strokeLinejoin="round" /></g>;
const A1 = tear(1, APPLE), HOLE = tear(5, arc(CX + 150, CY - 40, 78, 70), 5), HOLE2 = tear(6, arc(CX - 130, CY + 150, 50, 45), 4), LEAF = tear(8, [[0, 0], [40, -60], [120, -96], [210, -90], [190, -30], [120, 14], [50, 20]], 4), STEM = tear(9, [[-14, 10], [-22, -50], [-4, -108], [26, -118], [16, -50], [14, 14]], 4);
const DOTS = (() => { const r = mulberry32(14), o: {d: string; c: string}[] = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) o.push({d: tear(100 + j * 20 + i, arc(i * 150 + (j % 2) * 75, j * 145 + 30, 34, 34, 12), 4), c: r() > 0.85 ? '#ef9a8a' : '#f3d9a8'}); return o; })();

export const Y336ChipWormApple: React.FC = () => {
  const t = useT(), out = 0.5 - 0.5 * Math.cos(6.283 * t), N = 11, L = 120 + out * 620;
  // tulang ulat: keluar dari lubang, melengkung ke kanan atas
  const pos = (s: number): [number, number] => { const a = -0.25 + 0.5 * Math.sin(s / 170 + 6.283 * t) * Math.min(1, s / 200); return [CX + 150 + s * 0.98, CY - 30 - s * 0.22 + Math.sin(s / 105 - 6.283 * 3 * t) * 34 * Math.min(1, s / 140) + a * 20]; };
  const seg = Array.from({length: N}, (_, i) => { const s = L - i * 62; return {i, s, p: pos(Math.max(-30, s))}; }).filter((q) => q.s > -30).reverse();
  return (
    <AbsoluteFill style={{background: '#f8e8c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="r"><path d={`M${CX + 150} 0H1920V1080H${CX + 150}V${CY + 28}A78 70 0 0 1 ${CX + 74} ${CY - 40}A78 70 0 0 1 ${CX + 150} ${CY - 108}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#f8e8c4" />{DOTS.map((q, i) => <path key={i} d={q.d} fill={q.c} />)}
        <Cut d={tear(40, [[-40, 940], [500, 916], [1100, 934], [1960, 910], [1960, 1120], [-40, 1120]])} c="#3e8f6a" /><path d={`M0 985H1920M0 1035H1920`} stroke="#fffaf0" strokeWidth={5} strokeDasharray="30 22" opacity={0.5} />
        <ellipse cx={CX} cy={940} rx={320} ry={30} fill="#1c4a35" opacity={0.5} />
        <g transform={`rotate(${1.6 * wave(t, 1)} ${CX} ${CY + 330})`}>
          {/* kaki cip */}
          {[-150, -75, 0, 75, 150].map((o, i) => <g key={o}>{[-1, 1].map((s) => <Cut key={s} w={5} d={tear(50 + i + s, [[CX + s * 300, CY + o - 15], [CX + s * 398, CY + o - 15], [CX + s * 398, CY + o + 15], [CX + s * 300, CY + o + 15]], 3)} c="#d9a441" />)}</g>)}
          <Cut d={STEM} c="#7a4a2c" tr={`translate(${CX} ${CY - 250})`} /><Cut d={LEAF} c="#5fae57" tr={`translate(${CX + 14} ${CY - 300}) rotate(${6 * wave(t, 2)})`} /><path d="M20 -6Q100 -30 180 -70" stroke="#2f7a45" strokeWidth={6} fill="none" transform={`translate(${CX + 14} ${CY - 300}) rotate(${6 * wave(t, 2)})`} />
          <Cut d={A1} c="#d9382f" w={12} />
          <path d={tear(61, arc(CX - 190, CY - 170, 66, 40, 16), 5)} fill="#f0857a" transform={`rotate(-34 ${CX - 190} ${CY - 170})`} />
          <Cut w={8} d={tear(70, [[CX - 190, CY - 160], [CX + 40, CY - 160], [CX + 40, CY + 60], [CX - 190, CY + 60]], 4)} c="#3a3f4b" /><Cut w={5} d={tear(71, [[CX - 142, CY - 112], [CX - 8, CY - 112], [CX - 8, CY + 12], [CX - 142, CY + 12]], 4)} c="#e8b94f" />
          {/* jejak litar */}
          {[`M${CX - 75} ${CY + 66}V${CY + 210}H${CX + 60}`, `M${CX - 30} ${CY + 66}V${CY + 140}H${CX + 210}V${CY + 80}`, `M${CX - 196} ${CY - 50}H${CX - 268}V${CY + 60}`, `M${CX - 100} ${CY - 166}V${CY - 236}`, `M${CX + 46} ${CY - 110}H${CX + 90}V${CY - 220}H${CX + 180}`].map((d, i) => <g key={i}><path d={d} fill="none" stroke="#fffaf0" strokeWidth={11} strokeLinejoin="round" /><path d={d} fill="none" stroke="#ffd65c" strokeWidth={6} strokeDasharray="16 22" strokeDashoffset={-t * 38 * 8} /></g>)}
          {[[60, 210], [210, 80], [-268, 60], [-100, -236], [180, -220]].map(([x, y], i) => <circle key={i} cx={CX + x} cy={CY + y} r={15} fill="#e8b94f" stroke="#fffaf0" strokeWidth={6} />)}
          <path d={HOLE2} fill="#2a1512" stroke="#fffaf0" strokeWidth={8} /><path d={HOLE} fill="#2a1512" stroke="#fffaf0" strokeWidth={9} />
          {/* serpihan digigit */}
          {Array.from({length: 9}, (_, i) => { const k = (t * 3 + i / 9 * 4) % 1, a = -0.7 + i * 0.22; return <rect key={i} x={-9} y={-9} width={18} height={18} fill={i % 2 ? '#e8b94f' : '#d9382f'} stroke="#fffaf0" strokeWidth={3} transform={`translate(${CX + 180 + Math.cos(a) * k * 220} ${CY - 20 + Math.sin(a) * k * 120 + k * k * 330}) rotate(${k * 300}) scale(${Math.sin(Math.PI * k)})`} />; })}
        </g>
        {/* ulat */}
        <g clipPath="url(#r)">{seg.map(({i, p}) => { const head = i === 0, r = head ? 62 : 47 - i * 1.4; return <g key={i} transform={`translate(${p[0]} ${p[1]})`}>{!head && [-1, 1].map((s) => <path key={s} d={`M${s * 14} ${r - 8}l${s * 5 + 7 * wave(t, 6, i * 0.2)} 26`} stroke="#2f7a45" strokeWidth={10} strokeLinecap="round" />)}<circle r={r} cx={7} cy={12} fill="#3b1c14" opacity={0.25} /><circle r={r} fill={i % 2 ? '#7cc95a' : '#9fdc6c'} stroke="#fffaf0" strokeWidth={8} />{head ? <><path d={`M-20 -50Q-40 -100 ${-60 + 8 * wave(t, 4)} -106M22 -50Q34 -100 ${58 + 8 * wave(t, 4, 0.2)} -110`} stroke="#2f7a45" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-60 + 8 * wave(t, 4)} cy={-106} r={11} fill="#d9382f" /><circle cx={58 + 8 * wave(t, 4, 0.2)} cy={-110} r={11} fill="#d9382f" /><circle cx={4} cy={-10} r={17} fill="#fff" /><circle cx={38} cy={-10} r={15} fill="#fff" /><circle cx={9} cy={-8} r={8} fill="#2a1512" /><circle cx={42} cy={-8} r={7} fill="#2a1512" /><path d="M-4 22Q22 40 44 18" stroke="#2a1512" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M10 27l6 12 8 -9Z" fill="#fff" /></> : <rect x={-13} y={-13} width={26} height={26} rx={4} fill={i % 3 ? '#2f7a45' : '#d9382f'} opacity={0.9} />}</g>; })}</g>
        <path d={FIB} stroke="#7a4a2c" strokeWidth={1.5} opacity={0.25} />
      </svg>
    </AbsoluteFill>
  );
};
