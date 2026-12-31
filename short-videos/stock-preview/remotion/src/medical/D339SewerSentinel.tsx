import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Infografik keratan rentas: bandar di atas, air kumbahan mengalir di bawah, probe mengesan serpihan virus dan menghantar data. */
const r = mulberry32(339), PY = 800, PR = 150;
const SOIL = Array.from({length: 110}, () => ({x: r() * W, y: 470 + r() * 600, s: 6 + r() * 20, c: Math.floor(r() * 3), a: r() * 180}));
const P = Array.from({length: 46}, (_, i) => ({p: r(), y: (r() - 0.15) * 0.8, s: 8 + r() * 9, v: i % 4 === 0, k: 1 + (i % 2)}));
const HB = [[120, 170, 210], [310, 130, 320], [460, 190, 170], [1180, 160, 260], [1360, 210, 190], [1600, 150, 340], [1770, 190, 220]];
const G0 = 430;
const Vg: React.FC<{s: number; c: string}> = ({s, c}) => <g>{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 0V${-s * 1.5}`} transform={`rotate(${i * 51.4})`} stroke={c} strokeWidth={s * 0.3} strokeLinecap="round" />)}<circle r={s} fill={c} /></g>;

export const D339SewerSentinel: React.FC = () => {
  const t = useT(), sx = 1010;
  const wy = (x: number) => PY - 34 + 9 * Math.sin((x / 240) * TAU - t * TAU * 6) + 4 * Math.sin((x / 96) * TAU - t * TAU * 10);
  const water = (o: number) => { let d = `M-10 ${PY + PR}`; for (let x = -10; x <= W + 10; x += 14) d += `L${x} ${(wy(x) + o).toFixed(1)}`; return d + `L${W + 10} ${PY + PR}Z`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3cf" /><stop offset="1" stopColor="#cfe3b0" /></linearGradient><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5a45" /><stop offset="1" stopColor="#12302a" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a7b84a" /><stop offset="1" stopColor="#4d6b35" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#ffd93b" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd93b" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={G0} fill="url(#s)" />
      {[[260, 90, 1], [900, 70, 0.8], [1480, 100, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 36 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#fff" opacity={0.85}><ellipse rx={110} ry={26} /><circle cx={-30} cy={-20} r={34} /><circle cx={26} cy={-28} r={44} /></g>)}
      {HB.map(([x, w, h], i) => <g key={i}><rect x={x} y={G0 - h} width={w} height={h} fill={['#3f7f62', '#5a9a72', '#2f6a55'][i % 3]} /><rect x={x + w - 26} y={G0 - h} width={26} height={h} fill="#12302a" opacity={0.25} />{Array.from({length: 15}, (_, k) => { const Y = G0 - h + 24 + Math.floor(k / 3) * 46; return Y < G0 - 40 ? <rect key={k} x={x + 18 + (k % 3) * ((w - 60) / 2.4)} y={Y} width={22} height={24} rx={3} fill={wave(t, 1, k * 0.31 + i * 0.17) > -0.2 ? '#ffe889' : '#1c4a3b'} /> : null; })}{i % 2 === 0 && <path d={`M${x + w / 2} ${G0}V${PY - PR - 6}`} stroke="#8fae9f" strokeWidth={30} />}{i % 2 === 0 && [0, 1, 2].map((k) => { const q = (t * 3 + k / 3 + i * 0.2) % 1; return <rect key={k} x={x + w / 2 - 7} y={G0 + 10 + q * 180} width={14} height={34} rx={7} fill="#a7b84a" opacity={Math.sin(Math.PI * q)} />; })}</g>)}
      <rect y={G0} width={W} height={H - G0} fill="url(#e)" /><rect y={G0} width={W} height={30} fill="#46525a" /><path d={`M0 ${G0 + 15}H${W}`} stroke="#f7f3cf" strokeWidth={4} strokeDasharray="46 34" />
      {SOIL.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.s} ry={s.s * 0.6} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill={['#4c7d5e', '#1d463a', '#7a9a5a'][s.c]} opacity={0.55} />)}
      {HB.filter((_, i) => i % 2 === 0).map(([x, w], i) => <g key={i}><path d={`M${x + w / 2} ${G0 + 30}V${PY - PR}`} stroke="#8fae9f" strokeWidth={34} /><path d={`M${x + w / 2} ${G0 + 30}V${PY - PR}`} stroke="#2a4a3f" strokeWidth={20} />{[0, 1, 2].map((k) => { const q = (t * 3 + k / 3 + i * 0.2) % 1; return <rect key={k} x={x + w / 2 - 7} y={G0 + 30 + q * 160} width={14} height={36} rx={7} fill="#c3cf5e" opacity={Math.sin(Math.PI * q)} />; })}</g>)}
      {/* paip utama */}
      <rect y={PY - PR - 26} width={W} height={2 * PR + 52} fill="#93a9a0" /><rect y={PY - PR - 26} width={W} height={12} fill="#c7d6cd" /><rect y={PY - PR} width={W} height={2 * PR} fill="#1b352f" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 + 60} ${PY - PR - 26}v26M${i * 240 + 60} ${PY + PR}v26`} stroke="#5f776d" strokeWidth={7} />)}
      <path d={water(0)} fill="url(#w)" /><path d={water(26)} fill="#5f7f3a" opacity={0.5} />
      {P.map((p, i) => { const q = (t * p.k + p.p) % 1, x = -40 + q * (W + 80), y = Math.max(wy(x) + 22, PY + p.y * PR + 8 * wave(t, 3, p.p)), near = Math.max(0, 1 - Math.abs(x - sx) / 170); return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 400})`}>{p.v && near > 0 && <circle r={70 * near} fill="url(#g)" />}{p.v ? <Vg s={p.s * (1 + 0.5 * near)} c={near > 0.05 ? '#ffd93b' : '#e8654a'} /> : <rect x={-p.s} y={-p.s * 0.4} width={p.s * 2} height={p.s * 0.8} rx={p.s * 0.4} fill={i % 3 ? '#d3dc8a' : '#8a7a4a'} opacity={0.8} />}</g>; })}
      {/* stesen sensor */}
      <rect x={sx - 27} y={G0 + 30} width={54} height={PY - PR - G0 - 30} fill="#0f2621" stroke="#ffd93b" strokeWidth={5} /><path d={`M${sx} 330V${PY + 40}`} stroke="#dfe8e0" strokeWidth={12} /><path d={`M${sx} 330V${PY + 40}`} stroke="#ffd93b" strokeWidth={6} strokeDasharray="26 34" strokeDashoffset={t * 60 * 10} />
      <g transform={`translate(${sx} ${PY + 50})`}><circle r={120 + 16 * wave(t, 2)} fill="url(#g)" opacity={0.6} />{[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <circle key={k} r={34 + 90 * q} fill="none" stroke="#ffd93b" strokeWidth={6 * (1 - q)} opacity={1 - q} />; })}<rect x={-24} y={-52} width={48} height={92} rx={24} fill="#f4f7ee" stroke="#0f2621" strokeWidth={5} /><rect x={-14} y={2} width={28} height={26} rx={12} fill="#ffd93b" /></g>
      <g transform={`translate(${sx} 300)`}><rect x={-120} y={-150} width={240} height={176} rx={22} fill="#0f2621" /><rect x={-106} y={-136} width={212} height={148} rx={12} fill="#1c4a3b" />{Array.from({length: 9}, (_, i) => { const h = 24 + 78 * (0.5 + 0.5 * wave(t, 1, i * 0.11)); return <rect key={i} x={-94 + i * 21.5} y={2 - h} width={14} height={h} rx={4} fill={h > 78 ? '#ffd93b' : '#6fc49a'} />; })}<path d="M-20 26H20V130H-20Z" fill="#0f2621" /></g>
      {[0, 1, 2].map((k) => { const q = (t * 3 + k / 3) % 1; return <path key={k} d={`M${sx - 40 - 40 * q} ${120 - 30 * q}Q${sx} ${84 - 60 * q} ${sx + 40 + 40 * q} ${120 - 30 * q}`} stroke="#2f6a55" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * q)} />; })}
    </svg>
  );
};
