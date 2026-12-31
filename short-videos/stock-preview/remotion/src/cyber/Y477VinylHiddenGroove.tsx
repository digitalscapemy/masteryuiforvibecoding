import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Retro 70-an, pandangan atas: piring hitam berputar; satu alur menyimpan mesej titik dan sengkang yang menyala selepas jarum. */
const CX = 740, CY = 545, r0 = mulberry32(58), GRV = Array.from({length: 40}, (_, i) => ({r: 208 + i * 6.3, o: 0.05 + r0() * 0.12, w: 1 + r0() * 2})), CODE = (() => { const o: [number, number][] = []; let a = 0; while (a < 352) { const l = r0() > 0.55 ? 9 : 2.4; o.push([a, l]); a += l + 5 + r0() * 3; } return o; })();
export const Y477VinylHiddenGroove: React.FC = () => {
  const t = useT(), rot = 360 * 3 * t, NA = -38, sw = 0.7 * wave(t, 3);
  const p = (r: number, a: number) => `${(CX + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(CY + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#7a3f1c'}}>
      <defs>
        <linearGradient id="bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7ead0" /><stop offset="1" stopColor="#dcc49a" /></linearGradient><radialGradient id="vn"><stop offset="0" stopColor="#2a2220" /><stop offset="1" stopColor="#0f0b0a" /></radialGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a8078" /><stop offset="0.4" stopColor="#fffdf6" /><stop offset="1" stopColor="#8a8078" /></linearGradient>
        <radialGradient id="kb" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#d6cbb8" /><stop offset="1" stopColor="#7f7364" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffd06a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient>
      </defs>
      {/* meja jalur retro */}
      <rect width={W} height={H} fill="#7a3f1c" />{[['#b5521f', 0], ['#e0852f', 1], ['#f2b851', 2], ['#2f8a80', 3]].map(([c, i]) => <path key={c} d={`M1180 1100C1300 800 1500 ${620 - +i * 4} 1960 ${560 + +i * 66}`} stroke={c as string} strokeWidth={66} fill="none" transform={`translate(${+i * 62} ${+i * 26})`} />)}
      <rect x={196} y={64} width={1290} height={960} rx={64} fill="#2a1206" opacity={0.45} transform="translate(20 28)" /><rect x={196} y={64} width={1290} height={960} rx={64} fill="#8a4a22" /><rect x={214} y={78} width={1254} height={926} rx={54} fill="url(#bs)" />
      <circle cx={CX + 10} cy={CY + 16} r={470} fill="#5a3a1c" opacity={0.45} /><circle cx={CX} cy={CY} r={466} fill="#c9bda6" />{Array.from({length: 90}, (_, i) => <circle key={i} cx={CX + 456 * Math.cos((i / 90) * TAU + TAU * 3 * t)} cy={CY + 456 * Math.sin((i / 90) * TAU + TAU * 3 * t)} r={5} fill="#6a5c48" />)}
      {/* piring */}
      <circle cx={CX} cy={CY} r={444} fill="url(#vn)" />{GRV.map((g, i) => <circle key={i} cx={CX} cy={CY} r={g.r} fill="none" stroke="#fff" strokeWidth={g.w} opacity={g.o} />)}
      {/* kilauan pegun */}
      {[[-62, 26], [118, 26]].map(([a, w], i) => <path key={i} d={`M${CX} ${CY}L${p(442, a - w)}A442 442 0 0 1 ${p(442, a + w)}Z`} fill="url(#sh)" opacity={0.5} />)}{[-48, 132].map((a) => <path key={a} d={`M${CX} ${CY}L${p(442, a - 5)}A442 442 0 0 1 ${p(442, a + 5)}Z`} fill="#fff" opacity={0.13} />)}
      {/* alur mesej: berputar; terang selepas melepasi jarum */}
      {CODE.map(([a, l], i) => { const w = (((a + rot - NA) % 360) + 360) % 360, k = Math.max(0, 1 - w / 230), A = a + rot; return <g key={i}><path d={`M${p(352, A)}A352 352 0 0 1 ${p(352, A + l)}`} stroke="#6a4a20" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />{k > 0.02 && <><path d={`M${p(352, A)}A352 352 0 0 1 ${p(352, A + l)}`} stroke="#ff9a3a" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.3 * k} /><path d={`M${p(352, A)}A352 352 0 0 1 ${p(352, A + l)}`} stroke="#ffe08a" strokeWidth={10} strokeLinecap="round" fill="none" opacity={k} /></>}</g>; })}
      {/* label */}
      <circle cx={CX} cy={CY} r={186} fill="#0c0908" /><g transform={`rotate(${rot} ${CX} ${CY})`}><circle cx={CX} cy={CY} r={172} fill="#e0852f" /><path d={`M${CX - 172} ${CY}A172 172 0 0 1 ${CX + 172} ${CY}Z`} fill="#b5521f" />{[140, 108, 76].map((r, i) => <path key={r} d={`M${CX - r} ${CY}A${r} ${r} 0 0 1 ${CX + r} ${CY}Z`} fill={['#f2b851', '#2f8a80', '#f7ead0'][i]} />)}{[0, 1, 2].map((i) => <rect key={i} x={CX - 80 + i * 14} y={CY + 40 + i * 28} width={160 - i * 28} height={12} rx={6} fill="#7a3f1c" />)}</g><circle cx={CX} cy={CY} r={13} fill="url(#kb)" stroke="#4a3f34" strokeWidth={3} />
      {/* lengan nada */}
      <g transform={`rotate(${sw} 1330 230)`}><path d={`M1340 252C1330 480 1290 560 ${CX + 352 * Math.cos((NA * Math.PI) / 180) + 58} ${CY + 352 * Math.sin((NA * Math.PI) / 180) + 58}`} stroke="#2a1206" strokeOpacity={0.35} strokeWidth={26} fill="none" transform="translate(18 24)" /><path d={`M1330 160C1330 420 1240 420 ${CX + 352 * Math.cos((NA * Math.PI) / 180) + 24} ${CY + 352 * Math.sin((NA * Math.PI) / 180) - 20}`} stroke="#6f655a" strokeWidth={25} fill="none" strokeLinecap="round" /><path d={`M1330 160C1330 420 1240 420 ${CX + 352 * Math.cos((NA * Math.PI) / 180) + 24} ${CY + 352 * Math.sin((NA * Math.PI) / 180) - 20}`} stroke="#fdf8ec" strokeWidth={13} fill="none" strokeLinecap="round" />
        <g transform={`translate(${CX + 352 * Math.cos((NA * Math.PI) / 180)} ${CY + 352 * Math.sin((NA * Math.PI) / 180)}) rotate(38)`}><rect x={-30} y={-64} width={60} height={92} rx={12} fill="#b5521f" /><rect x={-22} y={-56} width={18} height={76} rx={8} fill="#f08a4a" /><path d="M-10 26H10L0 44Z" fill="#fdf8ec" /></g></g>
      <circle cx={CX + 352 * Math.cos((NA * Math.PI) / 180)} cy={CY + 352 * Math.sin((NA * Math.PI) / 180) + 10} r={80 + 8 * wave(t, 12)} fill="url(#gl)" opacity={0.75} />
      <circle cx={1338} cy={244} r={78} fill="#2a1206" opacity={0.35} /><circle cx={1330} cy={230} r={76} fill="#b9ab94" /><circle cx={1330} cy={230} r={58} fill="url(#kb)" /><rect x={1296} y={110} width={68} height={74} rx={16} fill="#4a3f34" />
      {[[1360, 640, 1], [1360, 780, 2]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cx={5} cy={8} r={48} fill="#2a1206" opacity={0.35} /><circle r={46} fill="#b5521f" /><circle r={35} fill="url(#kb)" /><path d="M0 -31V-11" stroke="#7a3f1c" strokeWidth={8} strokeLinecap="round" transform={`rotate(${50 * wave(t, k, i * 0.3)})`} /></g>)}
      {Array.from({length: 7}, (_, i) => { const h = 10 + 26 * Math.abs(wave(t, 5 + (i % 3), i * 0.2)); return <rect key={i} x={1310 + i * 16} y={930 - h} width={10} height={h} rx={4} fill={i > 4 ? '#b5521f' : '#2f8a80'} />; })}
    </svg>
  );
};
