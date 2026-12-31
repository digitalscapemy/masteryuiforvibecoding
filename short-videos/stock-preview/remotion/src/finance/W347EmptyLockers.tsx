import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blok warna: loker pekerja terbuka satu demi satu, semuanya kosong kecuali satu penyangkut, kemudian tertutup beralun. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const CO = [['#1f9e95', '#157a74', '#0d4f4d'], ['#ffb48f', '#ee8a66', '#8a4533'], ['#f5d9b8', '#dcb58a', '#7d5c3c'], ['#1f9e95', '#157a74', '#0d4f4d'], ['#ee6f57', '#cf5140', '#75261f'], ['#ffb48f', '#ee8a66', '#8a4533']];
const LW = 190, LH = 410;
export const W347EmptyLockers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbe3cf'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#fbe3cf" /><path d="M1290 0H1920V640A630 630 0 0 1 1290 0Z" fill="#ffd0b2" /><rect y={930} width={W} height={150} fill="#2b3a4a" /><path d="M0 930H1920V944H0Z" fill="#435668" />
      <path d={`M${1320 + 30 * wave(t, 1)} 0H${1620 + 30 * wave(t, 1)}L${1240 + 30 * wave(t, 1)} 930H${860 + 30 * wave(t, 1)}Z`} fill="#fff" opacity={0.28} />
      <rect x={76} y={66} width={6 * LW + 30} height={2 * LH + 44} fill="#c99a78" opacity={0.6} transform="translate(22 14)" /><rect x={66} y={62} width={6 * LW + 28} height={2 * LH + 48} fill="#34495a" />
      {Array.from({length: 12}, (_, i) => {
        const x = 80 + (i % 6) * LW, y = 76 + Math.floor(i / 6) * (LH + 10), n = (i * 7) % 12, c = CO[(i + Math.floor(i / 6) * 2) % 6], o = ss((t - 0.05 - n * 0.045) / 0.08) * (1 - ss((t - 0.74 - (i % 6) * 0.022 - Math.floor(i / 6) * 0.03) / 0.09)), ang = o * 118, cs = Math.cos((ang * TAU) / 360), sn = Math.sin((ang * TAU) / 360), w = LW - 12, dw = w * cs, sk = sn * 34;
        const door = `M${x} ${y}L${x + dw} ${y - sk}V${y + LH + sk}L${x} ${y + LH}Z`;
        return <g key={i}><rect x={x} y={y} width={w} height={LH} fill={c[2]} /><rect x={x} y={y} width={w} height={26} fill="#000" opacity={0.25} /><path d={`M${x} ${y}h34v${LH}h-34Z`} fill="#000" opacity={0.18} /><rect x={x} y={y + 92} width={w} height={12} fill={c[1]} /><rect x={x} y={y + LH - 18} width={w} height={18} fill={c[1]} opacity={0.7} />
          <path d={`M${x + 14} ${y + 132}H${x + w - 14}`} stroke="#e9d9c6" strokeWidth={8} strokeLinecap="round" />{i % 3 === 0 && <g transform={`translate(${x + 96} ${y + 132}) rotate(${9 * o * wave(t, 3, i * 0.1)})`} fill="none" stroke="#e9d9c6" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"><path d="M0 0c12 -8 16 10 0 14v12L-54 62H54L0 26" /></g>}{i === 7 && <g><rect x={x + 40} y={y + 56} width={70} height={36} rx={6} fill="#fbe3cf" /><rect x={x + 40} y={y + 66} width={70} height={9} fill="#ee6f57" /></g>}
          {cs >= 0 ? <g><path d={door} fill={c[0]} /><path d={`M${x} ${y}L${x + dw} ${y - sk}V${y - sk + 14}L${x} ${y + 14}Z`} fill="#fff" opacity={0.35} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${x + dw * 0.24} ${y + 50 + k * 19 - sk * 0.24}L${x + dw * 0.76} ${y + 50 + k * 19 - sk * 0.76}`} stroke={c[2]} strokeWidth={8} strokeLinecap="round" />)}<path d={`M${x + dw * 0.84} ${y + 200}V${y + 250}`} stroke={c[2]} strokeWidth={Math.max(3, 15 * cs)} strokeLinecap="round" /><rect x={x + dw * 0.3} y={y + 166 - sk * 0.4} width={dw * 0.4} height={22} fill="#fff6e8" /></g>
            : <g><path d={door} fill={c[1]} /><path d={`M${x + dw * 0.2} ${y + 40}L${x + dw * 0.8} ${y + 40 - sk * 0.6}V${y + 160}L${x + dw * 0.2} ${y + 160}Z`} fill="#dfeef0" opacity={0.85} /></g>}</g>; })}
      {/* bangku */}
      <g><ellipse cx={1560} cy={1016} rx={250} ry={14} fill="#182430" opacity={0.6} /><rect x={1330} y={850} width={460} height={34} rx={8} fill="#ee6f57" /><rect x={1330} y={850} width={460} height={12} rx={6} fill="#ff9c84" /><path d="M1390 884V1010M1730 884V1010" stroke="#f5d9b8" strokeWidth={24} /><path d="M1390 960H1730" stroke="#dcb58a" strokeWidth={12} /></g>
    </svg></AbsoluteFill>
  );
};
