import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan litar dengan soket kosong: denyut data berhenti tanpa cip; cip turun, litar menyala, kemudian cip diangkat pergi. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const CX = 720, CY = 540, S = 210, r = mulberry32(338);
type T = {d: string; L: number; p: number; k: number};
const TR: T[] = [];
for (let i = 0; i < 11; i++) { const o = (i - 5) * 34; const j = 60 + Math.abs(i - 5) * 26, s = Math.sign(i - 5) || 1, e = o * 2.1;
  TR.push({d: `M${CX + S} ${CY + o}H${CX + S + j}L${CX + S + j + Math.abs(e - o)} ${CY + e}H${W + 40}`, L: 1400, p: r(), k: 2 + (i % 2)});
  TR.push({d: `M${CX - S} ${CY + o}H${CX - S - j}L${CX - S - j - Math.abs(e - o)} ${CY + e}H-40`, L: 900, p: r(), k: 1 + (i % 2)});
  TR.push({d: `M${CX + o} ${CY - S}V${CY - S - j * 0.5}L${CX + e} ${CY - S - j * 0.5 - Math.abs(e - o)}V-40`, L: 560, p: r(), k: 1 + (i % 2)});
  TR.push({d: `M${CX + o} ${CY + S}V${CY + S + j * 0.5}L${CX + e} ${CY + S + j * 0.5 + Math.abs(e - o)}V1120`, L: 560, p: r(), k: 1 + (i % 2)}); void s; }
const VIA = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 6 + r() * 6})).filter((v) => Math.abs(v.x - CX) > 330 || Math.abs(v.y - CY) > 330);
const Smd: React.FC<{x: number; y: number; a?: number; c?: string}> = ({x, y, a = 0, c = '#2b2b30'}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-34} y={-17} width={72} height={38} fill="#02120b" opacity={0.5} /><rect x={-38} y={-20} width={76} height={40} rx={4} fill="#d9d4c4" /><rect x={-24} y={-20} width={48} height={40} fill={c} /><rect x={-24} y={-20} width={48} height={8} fill="#fff" opacity={0.2} /></g>;
export const W338MissingChip: React.FC = () => {
  const t = useT(), dn = ss((t - 0.2) / 0.2) * (1 - ss((t - 0.68) / 0.22)), on = ss((t - 0.41) / 0.05) * (1 - ss((t - 0.66) / 0.05)), up = 1 - dn;
  const chip = (o: number) => <g opacity={o}>{[0, 1, 2, 3].map((q) => <g key={q} transform={`rotate(${q * 90})`}>{Array.from({length: 11}, (_, i) => <rect key={i} x={(i - 5) * 34 - 9} y={-S - 8} width={18} height={40} rx={3} fill="#e7cf8a" />)}</g>)}<rect x={-S + 22} y={-S + 22} width={2 * S - 44} height={2 * S - 44} rx={14} fill="url(#c338)" /><rect x={-S + 22} y={-S + 22} width={2 * S - 44} height={2 * S - 44} rx={14} fill="none" stroke="#6d7480" strokeWidth={4} /><rect x={-96} y={-96} width={192} height={192} rx={10} fill="url(#h338)" /><path d="M-60 -20H60M-60 0H60M-60 20H20" stroke="#8d95a1" strokeWidth={7} opacity={0.7} /><circle cx={-S + 54} cy={-S + 54} r={11} fill="#4a505b" /></g>;
  return (
    <AbsoluteFill style={{background: '#07402b'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b338" cx=".38" cy=".5" r=".85"><stop offset="0" stopColor="#0f7a4c" /><stop offset=".55" stopColor="#095436" /><stop offset="1" stopColor="#032419" /></radialGradient><linearGradient id="c338" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4d545f" /><stop offset=".4" stopColor="#24282f" /><stop offset="1" stopColor="#101318" /></linearGradient><linearGradient id="h338" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3d9e0" /><stop offset=".5" stopColor="#8f98a4" /><stop offset="1" stopColor="#5d6570" /></linearGradient><radialGradient id="g338"><stop offset="0" stopColor="#ffe27a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd34a" stopOpacity="0" /></radialGradient><radialGradient id="r338"><stop offset="0" stopColor="#ff4438" stopOpacity=".7" /><stop offset="1" stopColor="#ff4438" stopOpacity="0" /></radialGradient><radialGradient id="s338"><stop offset=".3" stopColor="#010a06" stopOpacity=".7" /><stop offset="1" stopColor="#010a06" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b338)" />
      <g fill="none" strokeLinejoin="round">{TR.map((q, i) => <g key={i}><path d={q.d} stroke="#032b1c" strokeWidth={17} /><path d={q.d} stroke="#23a068" strokeWidth={9} /><path d={q.d} stroke="#ffe27a" strokeWidth={8} opacity={on * 0.55} /></g>)}
        {TR.map((q, i) => { const L = q.L, inb = i % 4 === 1 || i % 4 === 2, u = t * q.k + q.p; return <path key={i} d={q.d} stroke={on > 0.5 ? '#fffbe0' : '#ffd34a'} strokeWidth={9} strokeLinecap="round" strokeDasharray={`46 ${L - 46}`} strokeDashoffset={(inb ? 1 : -1) * (u % 1) * L} opacity={inb ? 0.95 : on} />; })}</g>
      {VIA.map((v, i) => <g key={i}><circle cx={v.x} cy={v.y} r={v.s} fill="#d4b45e" /><circle cx={v.x} cy={v.y} r={v.s * 0.48} fill="#03180f" /></g>)}
      <Smd x={1230} y={170} /><Smd x={1230} y={240} c="#6b4a2c" /><Smd x={250} y={140} a={90} /><Smd x={330} y={140} a={90} c="#6b4a2c" /><Smd x={220} y={930} /><Smd x={1220} y={910} a={90} /><Smd x={1300} y={910} a={90} c="#6b4a2c" />
      {/* soket */}
      <g transform={`translate(${CX} ${CY})`}><rect x={-S - 34} y={-S - 34} width={2 * S + 68} height={2 * S + 68} rx={18} fill="#02120b" opacity={0.55} transform="translate(12 14)" /><rect x={-S - 34} y={-S - 34} width={2 * S + 68} height={2 * S + 68} rx={18} fill="#e8e2d0" /><rect x={-S + 6} y={-S + 6} width={2 * S - 12} height={2 * S - 12} rx={8} fill="#1b2420" />{[0, 1, 2, 3].map((q) => <g key={q} transform={`rotate(${q * 90})`}>{Array.from({length: 11}, (_, i) => <rect key={i} x={(i - 5) * 34 - 9} y={-S - 22} width={18} height={36} rx={3} fill="#c9a441" />)}</g>)}
        {Array.from({length: 9}, (_, y) => Array.from({length: 9}, (_, x) => <circle key={`${y}${x}`} cx={(x - 4) * 38} cy={(y - 4) * 38} r={7} fill="#c9a441" opacity={0.85} />))}
        <circle r={330} fill="url(#r338)" opacity={(1 - on) * up * (0.55 + 0.4 * wave(t, 5))} />
        <path d={`M-70 0H70M0 -70V70`} stroke="#ff6a5c" strokeWidth={0} /></g>
      <ellipse cx={CX + up * 170} cy={CY + up * 190} rx={290 + up * 90} ry={270 + up * 90} fill="url(#s338)" opacity={Math.min(1, dn * 3) * (0.35 + 0.65 * dn)} />
      {dn > 0.001 && <g transform={`translate(${CX - up * 60} ${CY - up * 900}) rotate(${up * 14}) scale(${1 + up * 0.45})`}>{chip(1)}<circle r={250} fill="url(#g338)" opacity={on * (0.75 + 0.2 * wave(t, 6))} /></g>}
      {/* kapasitor kanan bawah */}
      {[[1600, 850], [1740, 850], [1670, 180]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x + 12} cy={y + 16} r={58} fill="#02120b" opacity={0.5} /><circle cx={x} cy={y} r={56} fill="#27303c" /><circle cx={x} cy={y} r={46} fill="url(#h338)" /><path d={`M${x - 26} ${y - 26}L${x + 26} ${y + 26}M${x + 26} ${y - 26}L${x - 26} ${y + 26}`} stroke="#4d5560" strokeWidth={5} /></g>)}
    </svg></AbsoluteFill>
  );
};
