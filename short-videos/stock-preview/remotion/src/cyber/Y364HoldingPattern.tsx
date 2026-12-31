import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pesawat beratur berpusing dalam gelung bertingkat di atas lautan awan; suar merah berdenyut dari lapangan terbang tertutup. */
const CX = 1230;
const CLD = (() => { const r = mulberry32(14), o: {x: number; y: number; s: number; p: number; c: number}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) o.push({x: i * 172 - 90 + (j % 2) * 80 + (r() - 0.5) * 60, y: 690 + j * 66 + (r() - 0.5) * 20, s: (0.55 + j * 0.13) * (0.85 + r() * 0.35), p: r(), c: j}); return o; })();
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
/** Pesawat 3D ringkas: titik badan (x depan, y atas, z kanan) diunjur ikut arah. */
const Plane: React.FC<{x: number; y: number; h: number; s: number; id: string; bank: number}> = ({x, y, h, s, bank}) => {
  const c = Math.cos(h), n = Math.sin(h), cb = Math.cos(bank), sb = Math.sin(bank), P = ([a, u, z]: number[]) => { const u1 = u * cb - z * sb, z1 = u * sb + z * cb; const X = a * c - z1 * n, Z = a * n + z1 * c; return [(X * s).toFixed(1), ((Z * 0.42 - u1) * s).toFixed(1)].join(' '); }, F = (q: number[][]) => `M${q.map(P).join('L')}Z`;
  const wing = (k: number) => F([[22, 0, 5 * k], [-14, 6, 92 * k], [-28, 6, 92 * k], [-12, 0, 5 * k]]), tail = (k: number) => F([[-58, 3, 3 * k], [-76, 6, 34 * k], [-84, 6, 34 * k], [-78, 3, 3 * k]]);
  const near = c > 0 ? 1 : -1;
  return <g transform={`translate(${x} ${y})`}><path d={wing(-near)} fill="#b7c6da" /><path d={tail(-near)} fill="#b7c6da" />
    <path d={F([[-50, 5, 0], [-80, 36, 0], [-92, 36, 0], [-84, 4, 0]])} fill="#ff6b57" />
    <path d={`M${P([86, 0, 0])}Q${P([80, 9, 0])} ${P([58, 9, 0])}L${P([-50, 9, 0])}L${P([-92, 5, 0])}L${P([-60, -8, 0])}L${P([56, -9, 0])}Q${P([80, -8, 0])} ${P([86, 0, 0])}Z`} fill="#fff" stroke="#fff" strokeWidth={4 * s} strokeLinejoin="round" /><path d={`M${P([70, -5, 4 * near])}L${P([-76, -2, 3 * near])}`} stroke="#c6d3e4" strokeWidth={8 * s} strokeLinecap="round" /><path d={`M${P([56, 4, 5 * near])}L${P([-48, 4, 5 * near])}`} stroke="#3f6a9c" strokeWidth={3.4 * s} strokeDasharray={`${4 * s} ${4 * s}`} />
    <path d={wing(near)} fill="#e4ecf6" stroke="#c6d3e4" strokeWidth={2 * s} /><path d={tail(near)} fill="#e4ecf6" />{[34].map((z) => <path key={z} d={`M${P([14, -8, z * near])}L${P([-8, -8, z * near])}`} stroke="#5b7ba3" strokeWidth={12 * s} strokeLinecap="round" />)}</g>;
};

export const Y364HoldingPattern: React.FC = () => {
  const t = useT(), R = [{y: 610, r: 560, n: 4, s: 0.82, o: 0}, {y: 430, r: 430, n: 3, s: 0.7, o: 0.09}, {y: 270, r: 320, n: 3, s: 0.58, o: 0.2}], pul = 0.5 + 0.5 * wave(t, 5);
  const E = 0.3;
  const planes = R.flatMap((q, l) => Array.from({length: q.n}, (_, i) => { const a = TAU * (t + i / q.n + q.o); return {l, a, x: CX + Math.cos(a) * q.r, y: q.y + Math.sin(a) * q.r * E, z: Math.sin(a), s: q.s * (1 + 0.28 * Math.sin(a)), id: `${l}${i}`}; }));
  const ringBack = (q: (typeof R)[0], f: boolean) => <path d={`M${CX - q.r} ${q.y}A${q.r} ${q.r * E} 0 0 ${f ? 0 : 1} ${CX + q.r} ${q.y}`} fill="none" stroke={f ? '#fff' : '#dbe8f7'} strokeWidth={f ? 5 : 3.5} strokeDasharray="26 20" strokeDashoffset={(f ? 1 : -1) * t * 46 * 12} opacity={f ? 0.85 : 0.5} strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{background: '#8fb6e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5fa3" /><stop offset="0.45" stopColor="#86b3e0" /><stop offset="0.66" stopColor="#ffd9c0" /></linearGradient><radialGradient id="sun"><stop offset="0" stopColor="#fff7e0" /><stop offset="0.12" stopColor="#ffe9bd" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd0a0" stopOpacity="0" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff3f45" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ff3f45" stopOpacity="0.35" /><stop offset="1" stopColor="#ff3f45" stopOpacity="0" /></radialGradient><linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff5a5a" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5a5a" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={330} cy={600} r={560} fill="url(#sun)" />
        {[[260, 180, 1], [700, 110, 0.6], [1780, 200, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#fff" opacity={0.55}><rect x={-190} y={-9} width={380} height={18} rx={9} /><rect x={-110} y={-26} width={260} height={16} rx={8} /><rect x={-60} y={12} width={210} height={14} rx={7} /></g>)}
        {CLD.filter((c) => c.c < 2).map((q, i) => <g key={i} transform={`translate(${q.x + 22 * wave(t, 1, q.p)} ${q.y}) scale(${q.s})`} fill={mixc([255, 232, 214], [226, 236, 250], q.c / 2)}><circle r={96} /><circle cx={-90} cy={26} r={66} /><circle cx={94} cy={22} r={74} /><rect x={-160} y={20} width={330} height={120} /></g>)}
        {ringBack(R[2], false)}{ringBack(R[1], false)}{ringBack(R[0], false)}{planes.filter((q) => q.z < 0).sort((a, b) => a.z - b.z).map((q) => <Plane key={q.id} {...q} h={q.a + Math.PI / 2} bank={0.32} />)}
        {/* suar menegak */}
        <path d={`M${CX - 26} 760L${CX - 200} 120H${CX + 200}L${CX + 26} 760Z`} fill="url(#bm)" opacity={0.35 + 0.65 * pul} /><circle cx={CX} cy={770} r={330} fill="url(#rd)" opacity={0.35 + 0.65 * pul} />
        {CLD.filter((c) => c.c >= 2).map((q, i) => { const d = Math.hypot(q.x - CX, (q.y - 780) * 1.6), rd = Math.max(0, 1 - d / 520) * (0.25 + 0.6 * pul), base = [[236, 240, 250], [214, 226, 243], [190, 208, 233], [168, 190, 222], [150, 175, 212]][q.c - 2]; return <g key={i} transform={`translate(${q.x + (22 + q.c * 5) * wave(t, 1, q.p)} ${q.y + 5 * wave(t, 1, q.p + 0.3)}) scale(${q.s})`} fill={mixc(base, [255, 96, 96], rd)}><circle r={100} /><circle cx={-96} cy={30} r={68} /><circle cx={98} cy={24} r={78} /><rect x={-170} y={24} width={350} height={140} /><path d="M-70 -62A94 94 0 0 1 40 -86" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6} /></g>; })}
        {planes.filter((q) => q.z >= 0).sort((a, b) => a.z - b.z).map((q) => <Plane key={q.id} {...q} h={q.a + Math.PI / 2} bank={0.32} />)}{ringBack(R[2], true)}{ringBack(R[1], true)}{ringBack(R[0], true)}
      </svg>
    </AbsoluteFill>
  );
};
