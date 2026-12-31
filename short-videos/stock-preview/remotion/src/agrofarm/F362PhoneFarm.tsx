import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Telefon rebah isometrik: suis pada skrin dihidupkan, penyembur berpusing, tanaman tumbuh keluar dari skrin, kemudian dituai semula. */
const OX = 960, OY = 268, S = 1.12;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const L = (...a: [number, number, number][]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
/** segi empat bucu bulat atas satah z */
const rr = (x0: number, y0: number, x1: number, y1: number, r: number, z: number) => { const p: [number, number, number][] = []; for (const [cx, cy, a0] of [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180], [x1 - r, y0 + r, 270]]) for (let k = 0; k <= 8; k++) { const a = ((a0 + k * 11.25) * Math.PI) / 180; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); } return `M${L(...p)}Z`; };
const PX = 800, PY = 420, TH = 38;
const FX = [40, 520], FY = [34, 386]; // petak ladang pada skrin
const PLANT = Array.from({length: 7 * 6}, (_, n) => ({i: n % 7, j: Math.floor(n / 7)})).map((q) => ({...q, x: FX[0] + 40 + q.i * 66, y: FY[0] + 32 + q.j * 58})).sort((a, b) => a.x + a.y - b.x - b.y);

const Crop: React.FC<{k: number; g: number; sw: number}> = ({k, g, sw}) => (
  <g transform={`scale(${0.12 + 0.94 * g}) rotate(${sw})`}>
    {k === 0 ? <><path d="M-3 0V-96H3V0Z" fill="#3f9a4e" />{[[-1, -18, 46], [1, -30, 48], [-1, -48, 42], [1, -60, 38]].map(([d, y, l], i) => <path key={i} d={`M0 ${y}C${d * l * 0.5} ${y - 34} ${d * l} ${y - 26} ${d * l * 1.12} ${y + 2}C${d * l * 0.8} ${y - 12} ${d * l * 0.4} ${y - 12} 0 ${y + 11}Z`} fill={i % 2 ? '#59b65c' : '#86cf66'} />)}<path d="M4 -46C18 -52 20 -78 9 -88C0 -80 0 -58 4 -46Z" fill="#ffc940" /><path d="M0 -94l-9 -18M0 -94V-118M0 -94l9 -18" stroke="#e0b25a" strokeWidth={4} strokeLinecap="round" /></>
      : k === 1 ? <>{[-74, -46, -16, 16, 46, 74].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 3C-17 -8 -16 -36 0 -48C16 -36 17 -8 0 3Z" fill={Math.abs(a) > 60 ? '#3f9a4e' : '#6cc25c'} />)}{[-22, 0, 22].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-9 -5 -9 -22 0 -30C9 -22 9 -5 0 0Z" fill="#c2ea82" />)}</>
        : <><path d="M0 0V-62" stroke="#3f9a4e" strokeWidth={6} /><path d="M0 -14q-28 -2 -32 -26q28 0 32 26M0 -26q28 -2 32 -26q-28 0 -32 26" fill="#59b65c" />{[[-15, -46], [14, -56], [-4, -70], [17, -30], [-19, -26]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={10} fill="#ff5a45" /><circle cx={x - 3} cy={y - 3} r={3} fill="#ffb3a2" /></g>)}</>}
  </g>
);

export const F362PhoneFarm: React.FC = () => {
  const t = useT(), on = ss(0.05, 0.11, t) - ss(0.6, 0.66, t), rot = TAU * t * 8;
  const g = (i: number, j: number) => { const d = (i + j) * 0.012; return ss(0.12 + d, 0.42 + d, t) - ss(0.76 + d * 0.6, 0.94 + d * 0.6 > 0.995 ? 0.995 : 0.94 + d * 0.6, t); };
  const [sx, sy] = P(280, 210, 62);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#ffd9e8" /><stop offset="0.6" stopColor="#ffb9d2" /><stop offset="1" stopColor="#f58fb6" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#8f2b5c" stopOpacity="0.5" /><stop offset="1" stopColor="#8f2b5c" stopOpacity="0" /></radialGradient>
        <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34406e" /><stop offset="1" stopColor="#1b2247" /></linearGradient>
        <linearGradient id="sl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8693f" /><stop offset="1" stopColor="#7a4527" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[[170, 210, 90, 0], [1730, 170, 60, 0.3], [1680, 850, 110, 0.6], [240, 900, 56, 0.8]].map(([x, y, r, p], i) => <g key={i}><circle cx={x} cy={y + wave(t, 1, p) * 18} r={r} fill="#fff" opacity={0.35} /><circle cx={x} cy={y + wave(t, 1, p) * 18} r={r * 0.62} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} strokeDasharray={`${r} ${r * 0.3}`} transform={`rotate(${t * 360} ${x} ${y + wave(t, 1, p) * 18})`} /></g>)}
      <ellipse cx={P(PX / 2, PY / 2)[0] + 20} cy={P(PX / 2, PY / 2)[1] + 90} rx={760} ry={350} fill="url(#sh)" />
      <g transform={`translate(0 ${wave(t, 1) * 7})`}>
        {/* badan telefon */}
        {Array.from({length: 13}, (_, k) => <path key={k} d={rr(-22, -22, PX + 22, PY + 22, 62, -TH + k * (TH / 12))} fill={k < 11 ? (k > 8 ? '#cfd5ea' : '#8e97bd') : '#eef1fb'} />)}
        <path d={rr(-22, -22, PX + 22, PY + 22, 62, 0)} fill="#10142e" stroke="#eef1fb" strokeWidth={5} /><path d={rr(0, 0, PX, PY, 44, 1)} fill="url(#sc)" />
        {/* petak ladang timbul */}
        <path d={`M${L([FX[0], FY[1], 0], [FX[1], FY[1], 0], [FX[1], FY[1], 16], [FX[0], FY[1], 16])}Z`} fill="#6b3a20" /><path d={`M${L([FX[1], FY[0], 0], [FX[1], FY[1], 0], [FX[1], FY[1], 16], [FX[1], FY[0], 16])}Z`} fill="#532b17" /><path d={rr(FX[0], FY[0], FX[1], FY[1], 14, 16)} fill="url(#sl)" />
        {Array.from({length: 6}, (_, j) => <path key={j} d={`M${L([FX[0] + 14, FY[0] + 32 + j * 58, 17], [FX[1] - 14, FY[0] + 32 + j * 58, 17])}`} stroke="#5f3219" strokeWidth={24} strokeLinecap="round" opacity={0.6} />)}
        <path d={rr(FX[0], FY[0], FX[1], FY[1], 14, 16.5)} fill="#1f3c66" opacity={0.28 * on} />
        {PLANT.filter((q) => q.x + q.y < 490).map((q) => { const [a, b] = P(q.x, q.y, 18), v = g(q.i, q.j); return <g key={`${q.i}${q.j}`}><ellipse cx={a + 5} cy={b + 3} rx={8 + 26 * v} ry={5 + 12 * v} fill="#2f170a" opacity={0.42} /><g transform={`translate(${a} ${b})`}><Crop k={Math.floor(q.j / 2)} g={v} sw={wave(t, 2, q.i * 0.1 + q.j * 0.13) * 3} /></g></g>; })}
        {/* penyembur */}
        <path d={`M${P(280, 210, 16)}L${sx} ${sy - 96}`} stroke="#e8edf8" strokeWidth={13} strokeLinecap="round" /><path d={`M${sx - Math.cos(rot) * 44} ${sy - 98 - Math.sin(rot) * 20}L${sx + Math.cos(rot) * 44} ${sy - 98 + Math.sin(rot) * 20}`} stroke="#ff8a3c" strokeWidth={14} strokeLinecap="round" /><circle cx={sx} cy={sy - 98} r={13} fill="#fff" />
        {PLANT.filter((q) => q.x + q.y >= 490).map((q) => { const [a, b] = P(q.x, q.y, 18), v = g(q.i, q.j); return <g key={`${q.i}${q.j}`}><ellipse cx={a + 5} cy={b + 3} rx={8 + 26 * v} ry={5 + 12 * v} fill="#2f170a" opacity={0.42} /><g transform={`translate(${a} ${b})`}><Crop k={Math.floor(q.j / 2)} g={v} sw={wave(t, 2, q.i * 0.1 + q.j * 0.13) * 3} /></g></g>; })}
        {[0, 1].map((m) => Array.from({length: 44}, (_, k) => { const u = (k / 44 + t * 14) % 1, a = rot + m * Math.PI - u * 0.9, d = 44 + u * 250; return <circle key={`${m}${k}`} cx={sx + Math.cos(a) * d} cy={sy - 98 + Math.sin(a) * d * 0.46 - Math.sin(Math.PI * u) * 62 + u * u * 96} r={(3 + u * 5) * Math.min(1, (1 - u) * 5)} fill={k % 3 ? '#8fe3ff' : '#fff'} opacity={on * 0.95} />; }))}
        {/* kawalan: suis, gelangsar, gelang kemajuan */}
        <path d={rr(556, 40, 640, 380, 40, 2)} fill="#4a578f" opacity={0.55} />
        <path d={rr(570, 60, 626, 176, 28, 4)} fill={on > 0.5 ? '#54d98c' : '#6d78a8'} />{(() => { const y = 88 + on * 60, [a, b] = P(598, y, 16); return <g><ellipse cx={a} cy={b + 16} rx={30} ry={17} fill="#141937" opacity={0.4} /><ellipse cx={a} cy={b + 5} rx={29} ry={17} fill="#c7cfe8" /><ellipse cx={a} cy={b - 4} rx={29} ry={17} fill="#fff" /></g>; })()}
        <path d={`M${L([598, 222, 4], [598, 356, 4])}`} stroke="#6d78a8" strokeWidth={15} strokeLinecap="round" /><path d={`M${L([598, 222, 4], [598, 222 + 134 * (0.18 + 0.7 * on), 4])}`} stroke="#4cc6ff" strokeWidth={15} strokeLinecap="round" />{(() => { const [a, b] = P(598, 222 + 134 * (0.18 + 0.7 * on), 12); return <g><ellipse cx={a} cy={b + 9} rx={21} ry={12} fill="#141937" opacity={0.4} /><ellipse cx={a} cy={b} rx={20} ry={12} fill="#fff" /></g>; })()}
        {[[718, 116, '#ffc940', 0], [718, 304, '#ff7aa8', 1]].map(([x, y, c, m], i) => { const v = i ? g(3, 3) : 0.5 - 0.5 * Math.cos(TAU * t), R = 58, pt = (a: number): [number, number, number] => [(x as number) + Math.cos(a) * R, (y as number) + Math.sin(a) * R, 4], n = 40; return <g key={i}><path d={`M${L(...Array.from({length: n + 1}, (_, k) => pt((k / n) * TAU)))}`} stroke="#4a578f" strokeWidth={17} fill="none" />{v > 0.02 && <path d={`M${L(...Array.from({length: n + 1}, (_, k) => pt(-Math.PI / 2 + (k / n) * TAU * v)))}`} stroke={c as string} strokeWidth={17} fill="none" strokeLinecap="round" />}{(() => { const [a, b] = P(x as number, y as number, 4); return m ? <g transform={`translate(${a} ${b + 10}) scale(0.62)`}><Crop k={1} g={0.9} sw={0} /></g> : <g transform={`translate(${a} ${b})`}><ellipse rx={17} ry={11} fill="#ffc940" />{[0, 45, 90, 135, 180, 225, 270, 315].map((q) => <path key={q} d={`M${Math.cos((q * Math.PI) / 180) * 23} ${Math.sin((q * Math.PI) / 180) * 14}L${Math.cos((q * Math.PI) / 180) * 32} ${Math.sin((q * Math.PI) / 180) * 20}`} stroke="#ffc940" strokeWidth={5} strokeLinecap="round" />)}</g>; })()}</g>; })}
        <path d={`M${L([14, 40, 2], [14, 200, 2], [14, 260, 2])}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
      </g>
    </svg>
  );
};
