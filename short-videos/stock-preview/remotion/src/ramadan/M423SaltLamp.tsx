import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu garam Himalaya: segi kristal merah jambu bernafas cahaya di meja sisi katil. */
const R = mulberry32(1206), CX = 1300, BY = 850;
type V = [number, number, number];
const PR: [number, number][] = [[170, 0], [212, 70], [226, 160], [206, 260], [176, 350], [120, 440], [62, 505]];
const NS = 11;
const RING = PR.map(([r, y], j) => Array.from({length: NS}, (_, i): V => { const a = ((i + (j % 2) * 0.5) / NS) * TAU, k = 0.84 + R() * 0.3; return [Math.cos(a) * r * k, y + (R() - 0.5) * (j ? 44 : 6), Math.sin(a) * r * k]; }));
const TOP: V = [16, 560, 0];
type F = {d: string; g: number; l: number; p: number; z: number; cx: number; cy: number};
const FC: F[] = (() => {
  const o: F[] = [], add = (a: V, b: V, c: V) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n), mx = (a[0] + b[0] + c[0]) / 3, my = (a[1] + b[1] + c[1]) / 3, mz = (a[2] + b[2] + c[2]) / 3; n = n.map((q) => q / m); if (n[0] * mx + n[2] * mz + n[1] * (my - 250) < 0) n = n.map((q) => -q); if (n[2] < 0.02) return;
    const P = (q: V) => `${(CX + q[0]).toFixed(1)} ${(BY - q[1] - q[2] * 0.12).toFixed(1)}`, d = Math.hypot(mx, my - 190); o.push({d: `M${P(a)}L${P(b)}L${P(c)}Z`, g: Math.exp(-((d / 250) ** 2)) * (0.55 + 0.45 * n[2]), l: Math.max(0, -n[0] * 0.5 + n[1] * 0.6 + n[2] * 0.3), p: R(), z: mz, cx: CX + mx, cy: BY - my}); };
  for (let j = 0; j < PR.length - 1; j++) for (let i = 0; i < NS; i++) { const A = RING[j], B = RING[j + 1], n = (i + 1) % NS; if (j % 2 === 0) { add(A[i], A[n], B[i]); add(B[i], B[n], A[n]); } else { add(A[i], B[i], B[n]); add(A[i], A[n], B[n]); } }
  const T = RING[PR.length - 1]; for (let i = 0; i < NS; i++) add(T[i], T[(i + 1) % NS], TOP); return o.sort((a, b) => a.z - b.z);
})();
const VEIN = Array.from({length: 26}, () => { const x = CX - 120 + R() * 240, y = BY - 50 - R() * 270; return {d: `M${x} ${y}l${(R() - 0.5) * 70} ${-20 - R() * 46}l${(R() - 0.5) * 60} ${-16 - R() * 40}`, p: R()}; });
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const col = (g: number, l: number) => { const s = [[92, 26, 34], [196, 70, 52], [255, 140, 78], [255, 206, 138], [255, 244, 214]], q = Math.min(3.99, g * 4.3), i = Math.floor(q); return `rgb(${mix(mix(s[i], s[i + 1], q - i), [255, 190, 180], l * 0.22).map(Math.round).join(' ')})`; };
export const M423SaltLamp: React.FC = () => {
  const t = useT(), b = 0.86 + 0.14 * wave(t, 2) + 0.03 * wave(t, 5, 0.2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" gradientUnits="userSpaceOnUse" cx={CX} cy={600} r={1300}><stop offset="0" stopColor="#a34d3e" /><stop offset="0.3" stopColor="#5f3344" /><stop offset="0.65" stopColor="#263048" /><stop offset="1" stopColor="#121b2e" /></radialGradient>
          <radialGradient id="ha" gradientUnits="userSpaceOnUse" cx={CX} cy={620} r={760}><stop offset="0" stopColor="#ffb070" stopOpacity={0.85} /><stop offset="0.35" stopColor="#ff7a54" stopOpacity={0.35} /><stop offset="1" stopColor="#ff7a54" stopOpacity={0} /></radialGradient>
          <linearGradient id="tb" gradientUnits="userSpaceOnUse" x1={200} y1={0} x2={1900} y2={0}><stop offset="0" stopColor="#2a2130" /><stop offset="0.62" stopColor="#b5674a" /><stop offset="1" stopColor="#4a2c34" /></linearGradient>
          <linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#3a1a14" /><stop offset="0.45" stopColor="#a65a36" /><stop offset="1" stopColor="#2c120e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <g opacity={0.35}><path d="M120 900V400C120 240 300 190 430 90C560 190 740 240 740 400V900Z" fill="#0e1628" /><path d="M150 900V408C150 262 316 214 430 124C544 214 710 262 710 408V900Z" fill="#1b2a4c" />{Array.from({length: 13}, (_, i) => <circle key={i} cx={200 + ((i * 137) % 460)} cy={250 + ((i * 91) % 420)} r={2.4 + (i % 3)} fill="#dbe8ff" opacity={0.6 + 0.4 * wave(t, 2, i * 0.23)} />)}<path d="M430 124V900M150 520H710" stroke="#0e1628" strokeWidth={14} /></g>
        {/* bayang daun di dinding */}
        <g fill="#1a1226" opacity={0.42} transform="translate(1720 760)">{[-70, -44, -20, 6, 32].map((a, i) => <path key={a} transform={`rotate(${a + 3 * wave(t, 1, i * 0.13)}) scale(${1.1 + (i % 2) * 0.2})`} d="M0 0C-70 -120 -60 -330 0 -470C60 -330 70 -120 0 0Z" />)}</g>
        <circle cx={CX} cy={620} r={760} fill="url(#ha)" opacity={b} />
        <path d={`M0 890H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 892H${W}`} stroke="#ffb98a" strokeWidth={5} opacity={0.6 * b} /><path d={Array.from({length: 6}, (_, i) => `M0 ${925 + i * 27}C600 ${915 + i * 27} 1300 ${937 + i * 27} ${W} ${922 + i * 27}`).join('')} stroke="#2a1420" strokeWidth={3} fill="none" opacity={0.4} />
        <ellipse cx={CX} cy={930} rx={420} ry={34} fill="#ffb070" opacity={0.4 * b} /><ellipse cx={CX} cy={922} rx={246} ry={18} fill="#1a0b0e" opacity={0.75} />
        <path d={`M${CX - 226} ${BY - 14}H${CX + 226}L${CX + 208} 916H${CX - 208}Z`} fill="url(#wd)" /><path d={`M${CX - 222} ${BY + 4}H${CX + 222}`} stroke="#ffcf9e" strokeWidth={5} opacity={0.6} /><path d={Array.from({length: 11}, (_, i) => `M${CX - 190 + i * 38} 880l12 -13l12 13l-12 13Z`).join('')} fill="#e8a868" />
        {FC.map((f, i) => { const g = f.g * b + 0.06 * wave(t, 3, f.p) + 0.1; const c = col(g, f.l); return <path key={i} d={f.d} fill={c} stroke={c} strokeWidth={1.6} strokeLinejoin="round" />; })}
        {FC.map((f, i) => i % 3 === 0 && <path key={i} d={f.d} fill="none" stroke="#fff0dc" strokeWidth={2} strokeLinejoin="round" opacity={0.16 + 0.3 * Math.max(0, wave(t, 1, f.p)) ** 4} />)}
        {VEIN.map((v, i) => <path key={i} d={v.d} stroke="#fff3df" strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.2 + 0.14 * wave(t, 2, v.p)} />)}
        {FC.filter((_, i) => i % 7 === 2).map((f, i) => { const g = Math.max(0, wave(t, 2, f.p)) ** 6; return <path key={i} transform={`translate(${f.cx} ${f.cy}) scale(${g})`} d="M0 -30Q2.6 -2.6 30 0Q2.6 2.6 0 30Q-2.6 2.6 -30 0Q-2.6 -2.6 0 -30Z" fill="#fffaf0" />; })}
        {/* buku + tasbih kecil */}
        <g transform="translate(880 890)"><rect x={-140} y={-34} width={270} height={34} rx={5} fill="#2f6b6a" /><rect x={-128} y={-28} width={250} height={22} fill="#f1ddc0" /><path d="M-140 -34H130V-26H-140Z" fill="#4a918c" /><rect x={-120} y={-64} width={236} height={30} rx={5} fill="#8a3348" /><rect x={-108} y={-58} width={216} height={18} fill="#f1ddc0" /><path d="M-120 -64H116V-57H-120Z" fill="#b54d62" />{Array.from({length: 17}, (_, i) => { const a = (i * TAU) / 17; return <circle key={i} cx={6 + Math.cos(a) * 62} cy={-74 + Math.sin(a) * 9} r={8} fill={i % 2 ? '#e0a56a' : '#c98550'} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
