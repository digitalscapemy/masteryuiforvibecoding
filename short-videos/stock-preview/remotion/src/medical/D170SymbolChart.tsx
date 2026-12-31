import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro bilik mata: carta simbol (hati, bintang, rumah, epal, ikan) mengecil setiap baris, penunjuk menuding bergilir. */
const SH: Record<string, string> = {
  hati: 'M0 34C-52 -2 -46 -40 -20 -40C-8 -40 0 -30 0 -22C0 -30 8 -40 20 -40C46 -40 52 -2 0 34Z', bintang: 'M0 -42L12 -14L42 -12L19 8L27 38L0 21L-27 38L-19 8L-42 -12L-12 -14Z', rumah: 'M-40 -4L0 -42L40 -4H28V36H8V12H-8V36H-28V-4Z', bulan: 'M12 -40A40 40 0 1 0 38 20A34 34 0 0 1 12 -40Z', payung: 'M-42 0A42 38 0 0 1 42 0Q32 -10 21 0Q10 -10 4 -2V26A12 12 0 0 1 -20 26H-12A4 4 0 0 0 -4 26V-2Q-10 -10 -21 0Q-32 -10 -42 0Z', ikan: 'M-40 0C-24 -26 8 -28 24 -6L42 -22V22L24 6C8 28 -24 26 -40 0ZM-22 -8A5 5 0 1 0 -21.9 -8Z', daun: 'M-34 34C-44 -14 -4 -42 38 -38C42 6 14 42 -20 28L-28 40Z', cawan: 'M-36 -28H24V-18H34C46 -18 46 10 30 12H22C18 26 8 32 -6 32C-26 32 -36 18 -36 -2ZM24 -8V2H30C36 2 36 -8 30 -8Z',
};
const K = Object.keys(SH), ROW = [[0], [1, 2], [3, 5, 4], [6, 0, 7, 1], [2, 5, 3, 0, 4], [1, 7, 6, 2, 5, 3]], SC = [3.1, 2.1, 1.55, 1.12, 0.82, 0.6], YY = [214, 404, 560, 688, 790, 872];
const IT = ROW.flatMap((r, i) => r.map((k, j) => ({k: K[k], x: (j - (r.length - 1) / 2) * SC[i] * 122, y: YY[i], s: SC[i], row: i})));
export const D170SymbolChart: React.FC = () => {
  const t = useT(), N = IT.length, u = t * N, i0 = Math.floor(u) % N, f = u - Math.floor(u), e = f < 0.55 ? 0 : (f - 0.55) / 0.45, s = e * e * (3 - 2 * e), A = IT[i0], B = IT[(i0 + 1) % N], px = A.x + (B.x - A.x) * s, py = A.y + A.s * 34 + (B.y + B.s * 34 - A.y - A.s * 34) * s + 16 - Math.sin(Math.PI * s) * 12, CX = 690;
  return (
    <AbsoluteFill style={{background: '#7fb5a2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={6} cy={6} r={2.6} fill="#5f9886" /></pattern><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.75" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="#84b9a6" /><rect width={W} height={H} fill="url(#ht)" opacity={0.6} /><rect y={930} width={W} height={150} fill="#2f5a50" /><rect y={930} width={W} height={12} fill="#f3e6c6" />
        {/* lampu dinding berayun menerangi carta */}
        <g transform={`rotate(${wave(t, 2) * 1.6} ${CX} -40)`}><path d={`M${CX - 70} 40L${CX - 420} 1000H${CX + 420}L${CX + 70} 40Z`} fill="url(#lt)" opacity={0.65 + 0.12 * wave(t, 2, 0.2)} /></g>
        <rect x={CX - 340} y={70} width={680} height={880} rx={10} fill="#1f3f38" opacity={0.35} transform="translate(20 24)" /><rect x={CX - 340} y={70} width={680} height={880} rx={10} fill="#f8efd8" /><rect x={CX - 318} y={92} width={636} height={836} rx={4} fill="none" stroke="#d9583c" strokeWidth={7} /><rect x={CX - 380} y={44} width={760} height={36} rx={18} fill="#8a5236" /><rect x={CX - 380} y={48} width={760} height={10} rx={5} fill="#b77a52" /><rect x={CX - 366} y={936} width={732} height={30} rx={15} fill="#8a5236" /><circle cx={CX} cy={44} r={12} fill="#f0c04d" />
        {[318, 486, 624, 738, 830].map((y, i) => <path key={y} d={`M${CX - 290} ${y}H${CX + 290}`} stroke={i === 2 ? '#d9583c' : i === 4 ? '#4c9a7c' : '#2c2a28'} strokeWidth={i === 2 || i === 4 ? 6 : 2.5} opacity={i === 2 || i === 4 ? 0.9 : 0.3} />)}
        {IT.map((q, i) => { const on = i === i0 ? 1 - s : i === (i0 + 1) % N ? s : 0; return <g key={i} transform={`translate(${CX + q.x} ${q.y}) scale(${q.s * (1 + 0.12 * on)}) rotate(${on * 4 * wave(t, 26)})`}><circle r={60} fill="#f6c65a" opacity={0.75 * on} /><path d={SH[q.k]} fill="#2c2a28" fillRule="evenodd" /></g>; })}
        {/* kayu penunjuk dari kanan bawah */}
        <g transform={`translate(${CX + px} ${py})`}><path d="M16 22L2320 1164" stroke="#1f3f38" strokeWidth={20} opacity={0.22} strokeLinecap="round" transform="translate(10 26)" /><path d="M6 8L2320 1152" stroke="#6b3f2a" strokeWidth={18} strokeLinecap="round" /><path d="M8 5L2320 1149" stroke="#b77a52" strokeWidth={5} strokeLinecap="round" /><path d="M0 0L52 12L38 34Z" fill="#d9583c" /></g>
        {/* cermin mata percubaan bulat di meja kanan */}
        <g transform="translate(1510 838)"><ellipse cy={104} rx={250} ry={18} fill="#17332c" opacity={0.4} /><g fill="none" stroke="#2c2a28" strokeWidth={15}><circle cx={-104} r={82} /><circle cx={104} r={82} /><path d="M-24 -10Q0 -34 24 -10M-186 -10L-236 -34M186 -10L236 -34" strokeLinecap="round" /></g><circle cx={-104} r={74} fill="#d5eef0" opacity={0.75} /><circle cx={104} r={74} fill="#f6c65a" opacity={0.55} />{[-104, 104].map((x) => <g key={x}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(${x} 0) rotate(${i * 30 + (x > 0 ? 1 : -1) * 30 * Math.floor(t * 12) + (x > 0 ? 1 : -1) * 30 * Math.min(1, ((t * 12) % 1) * 3)})`} d="M0 -96V-88" stroke="#f3e6c6" strokeWidth={5} />)}<path d={`M${x - 44} -34Q${x - 20} -58 ${x + 8} -56`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} /></g>)}</g>
        <g transform="translate(1530 330)">{[0, 1, 2].map((i) => <circle key={i} r={150 - i * 46} fill={['#f3e6c6', '#d9583c', '#2c2a28'][i]} />)}<circle cx={14 * Math.cos(TAU * t)} cy={14 * Math.sin(TAU * t)} r={22} fill="#f3e6c6" /><path d="M-206 0C-120 -128 120 -128 206 0C120 128 -120 128 -206 0Z" fill="none" stroke="#2c2a28" strokeWidth={16} strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
