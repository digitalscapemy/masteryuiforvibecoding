import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Lumba-lumba melompat melengkung di hadapan sabit gergasi, percikan masuk dan keluar air. Grafik cetak skrin. */
const N = '#16306b', C1 = '#ff6f5e', CR = '#fff1d6', T1 = '#1fa3a8', T2 = '#147a92';
type P = [number, number];
/** Badan sepanjang tulang melengkung: b = lengkung. Hidung di +x. */
const Dolphin: React.FC<{b: number; f: number}> = ({b, f}) => {
  const L = 420, sp = (u: number): [number, number, number] => { const s = (u - 0.5) * L, a = s * b; const x = Math.abs(b) < 1e-5 ? s : Math.sin(a) / b, y = Math.abs(b) < 1e-5 ? 0 : (1 - Math.cos(a)) / b; const tail = u < 0.3 ? (0.3 - u) ** 2 * f * 500 : 0; return [x, y + tail, a]; };
  const w = (u: number, up: number) => (u > 0.9 ? 9 * Math.sqrt(Math.max(0, (1 - u) / 0.1)) + 1 : u > 0.82 ? 10 + ((0.9 - u) / 0.08) * (up ? 26 : 16) : (up ? 50 : 56) * Math.sin(Math.PI * Math.min(1, (u + 0.02) / 1.18)) ** 0.9 + 4);
  const pt = (u: number, k: number): P => { const [x, y, a] = sp(u); return [x - Math.sin(a) * k, y + Math.cos(a) * k]; }, j = (p: P[]) => p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L'), U = Array.from({length: 41}, (_, i) => i / 40);
  const body = `M${j(U.map((u) => pt(u, -w(u, 1))))}L${j(U.slice().reverse().map((u) => pt(u, w(u, 0))))}Z`;
  const belly = `M${j(U.filter((u) => u > 0.2).map((u) => pt(u, w(u, 0) * (0.18 + 0.1 * Math.sin(u * 8)))))}L${j(U.filter((u) => u > 0.2).reverse().map((u) => pt(u, w(u, 0))))}Z`;
  const at = (u: number, k: number) => { const [x, y, a] = sp(u), p = pt(u, k); void x; void y; return `translate(${p[0]} ${p[1]}) rotate(${(a * 180) / Math.PI})`; };
  return <g><g transform={at(0.0, 0)}><g transform={`rotate(${f * 26})`}><path d="M18 0C-20 -14 -50 -50 -84 -58C-78 -30 -62 -10 -46 0C-62 10 -78 30 -84 58C-50 50 -20 14 18 0Z" fill={N} transform="scale(1 0.7)" /></g></g>
    <g transform={at(0.5, -w(0.5, 1) + 8)}><path d="M34 0C10 -30 -14 -66 -58 -74C-46 -44 -42 -20 -44 0Z" fill={N} /></g><path d={body} fill={N} /><path d={belly} fill={CR} /><path d={`M${j(U.filter((u) => u > 0.3 && u < 0.82).map((u) => pt(u, -w(u, 1) * 0.62)))}`} stroke={T1} strokeWidth={11} fill="none" strokeLinecap="round" />
    <g transform={at(0.64, w(0.64, 0) * 0.42)}><path d="M26 -6C10 30 -30 74 -74 84C-62 50 -46 16 -28 -8Z" fill={N} stroke={CR} strokeWidth={5} /></g>
    <g transform={at(0.845, -4)}><circle r={7.5} fill={CR} /><circle cx={1.5} r={4} fill={N} /></g><path d={`M${j(U.filter((u) => u > 0.84).map((u) => pt(u, w(u, 0) * 0.3)))}`} stroke={N} strokeWidth={4} fill="none" /></g>;
};
const Splash: React.FC<{x: number; y: number; u: number; s: number}> = ({x, y, u, s}) => (u <= 0 || u >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: 13}, (_, i) => { const a = (-162 + i * 12) * (Math.PI / 180), v = 240 + ((i * 61) % 130), X = Math.cos(a) * v * u, Y = Math.sin(a) * v * 1.25 * u + 330 * u * u; return <path key={i} transform={`translate(${X} ${Y}) rotate(${(Math.atan2(Math.sin(a) * v * 1.25 + 660 * u, Math.cos(a) * v) * 180) / Math.PI})`} d="M20 0C8 -13 -14 -11 -26 0C-14 11 8 13 20 0Z" fill={i % 3 ? CR : C1} opacity={Math.min(1, (1 - u) * 3)} />; })}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-90 + i * 34} 80C${-90 + i * 34 - 8} ${-70 * Math.sin(u * Math.PI) - 20} ${-70 + i * 34} ${-(150 - Math.abs(i - 2) * 34) * Math.sin(u * Math.PI)} ${-64 + i * 34 + (i - 2) * 12} ${-(170 - Math.abs(i - 2) * 40) * Math.sin(u * Math.PI)}C${-50 + i * 34} -40 ${-46 + i * 34} -10 ${-44 + i * 34} 80Z`} fill={CR} />)}</g>);
export const M334DolphinLeap: React.FC = () => {
  const t = useT();
  const sea = (y: number, a: number, L: number, k: number, dir: number) => { let d = ''; for (let x = -20; x <= W + 20; x += 12) d += `${d ? 'L' : 'M'}${x} ${(y + a * Math.sin(TAU * (x / L - dir * k * t)) + a * 0.35 * Math.sin(TAU * (x / (L / 2) - dir * 2 * k * t + 0.2))).toFixed(1)}`; return d + `V${H + 20}H-20Z`; };
  // satu lompatan mengambil 0.32 loop; dua set
  const leap = (ph: number, x0: number, x1: number, y0: number, h: number, s: number, key: string) => { const u = ((((t * 2 + ph) % 1) + 1) % 1) / 0.62, v = Math.min(1, u), X = x0 + (x1 - x0) * v, Y = y0 + 110 * s - (h + 110 * s) * 4 * v * (1 - v), dy = -(h + 110 * s) * 4 * (1 - 2 * v), a = Math.atan2(dy, x1 - x0), sIn = (u * 0.62 - 0.03) / 0.3, sOut = (u * 0.62 - 0.52) / 0.3; return {k: key, fish: u < 1 ? <g key={key} transform={`translate(${X} ${Y}) rotate(${(a * 180) / Math.PI}) scale(${s})`}><Dolphin b={0.0026 + 0.0012 * Math.sin(v * Math.PI)} f={Math.sin(v * TAU * 1.5) * 0.7} /></g> : null, sp: <g key={key}><Splash x={x0 + (x1 - x0) * 0.07} y={y0} u={sIn} s={s * 0.8} /><Splash x={x0 + (x1 - x0) * 0.93} y={y0} u={sOut > 0 ? sOut : sOut + 1 / 0.3 > 0 && sOut + 1 / 0.3 < 1 ? sOut + 1 / 0.3 : 0} s={s} /></g>}; };
  const A = leap(0.72, 560, 1420, 800, 430, 1.12, 'a'), B = leap(0.42, 330, 960, 770, 280, 0.72, 'b'), D = leap(0.1, 1080, 1700, 780, 320, 0.8, 'd');
  return (
    <AbsoluteFill style={{background: '#ffb48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8f78" /><stop offset="0.7" stopColor="#ffd3a0" /></linearGradient><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="2.4" fill={C1} /></pattern></defs>
        <rect width={W} height={H} fill="url(#s)" /><rect width={W} height={360} fill="url(#h)" opacity={0.45} />
        <g transform={`translate(1010 470) rotate(${wave(t, 1) * 2})`}><path d="M150 -346A378 378 0 1 0 346 152A306 306 0 1 1 150 -346Z" transform="translate(12 14)" fill={C1} opacity={0.6} /><path d="M150 -346A378 378 0 1 0 346 152A306 306 0 1 1 150 -346Z" fill={CR} /></g>
        {[[250, 200, 1], [1640, 170, 1.15], [1500, 330, 0.7], [470, 380, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 34} ${y}) scale(${s})`} fill={CR}><rect x={-140} y={-16} width={280} height={32} rx={16} /><rect x={-80} y={-48} width={170} height={36} rx={18} /><rect x={-40} y={14} width={210} height={26} rx={13} fill="#ffc9a8" /></g>)}
        {Array.from({length: 14}, (_, i) => { const s = (6 + (i % 3) * 4) * (0.75 + 0.25 * wave(t, 1 + (i % 3), i * 0.3)); return <path key={i} transform={`translate(${(i * 419) % 1880 + 20} ${40 + ((i * 97) % 420)})`} d={`M0 ${-s * 2}L${s * 0.5} ${-s * 0.5}L${s * 2} 0L${s * 0.5} ${s * 0.5}L0 ${s * 2}L${-s * 0.5} ${s * 0.5}L${-s * 2} 0L${-s * 0.5} ${-s * 0.5}Z`} fill={CR} />; })}
        <path d={sea(730, 16, 480, 1, 1)} fill="#7fd0c4" />{B.fish}{B.sp}<path d={sea(772, 22, 640, 1, -1)} fill={T1} />{D.fish}{D.sp}
        {A.fish}{A.sp}<path d={sea(822, 26, 480, 1, 1)} fill={T2} />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${((i * 331) % 1960) - 40 + wave(t, 1, i * 0.13) * 40} ${860 + ((i * 47) % 200)}q30 -14 60 0t60 0`} stroke={i % 3 ? '#4fc0bd' : CR} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}
        <path d={sea(930, 30, 960, 1, -1)} fill="#0f5478" opacity={0.75} /><path d={sea(1004, 24, 640, 1, 1)} fill={N} />{[0, 1].map((k) => <path key={k} d={sea(1024 + k * 24, 22, 640, 1, 1).replace(/V\d+H-20Z$/, '')} stroke={T1} strokeWidth={5} fill="none" opacity={0.7} />)}
      </svg>
    </AbsoluteFill>
  );
};
