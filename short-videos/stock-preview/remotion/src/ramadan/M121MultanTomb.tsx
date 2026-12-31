import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makam segi lapan bata dan jubin firus gaya Multan: model 3D faset berputar satu sisi simetri di atas pelantar. */
const CX = 1240, GY = 905, PIT = 0.2; // condong kamera
type V = [number, number, number];
const LX = -0.72, LY = 0.62; // arah cahaya (x, ke depan)
const mix = (a: string, b: string, k: number) => { const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b), m = Math.min(1, Math.max(0, k)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * m)).join(' ')})`; };
const BR = '#d9915c', SH = '#3a2350', TQ = '#23b0b8', CO = '#1d4fa8', WH = '#fbf1da';
const pr = ([x, y, z]: V) => `${(CX + x).toFixed(1)} ${(GY - z * Math.cos(PIT) + y * Math.sin(PIT) * 1.25).toFixed(1)}`;
/** Satu tingkat prisma segi lapan: jejari bawah/atas, tinggi, hiasan dalam koordinat (u -1..1, v 0..1). */
type Deco = {p: [number, number][]; c: string};
const band = (v0: number, v1: number, c: string): Deco => ({p: [[-1, v0], [1, v0], [1, v1], [-1, v1]], c});
const diam = (n: number, v: number, h: number, c: string): Deco[] => Array.from({length: n}, (_, i) => { const u = -1 + ((i + 0.5) * 2) / n, w = 0.82 / n; return {p: [[u - w, v], [u, v - h], [u + w, v], [u, v + h]] as [number, number][], c}; });
const arch = (w: number, v0: number, v1: number, c: string): Deco => ({c, p: [[-w, v0], [-w, v0 + (v1 - v0) * 0.6], [-w * 0.82, v0 + (v1 - v0) * 0.8], [-w * 0.45, v0 + (v1 - v0) * 0.93], [0, v1], [w * 0.45, v0 + (v1 - v0) * 0.93], [w * 0.82, v0 + (v1 - v0) * 0.8], [w, v0 + (v1 - v0) * 0.6], [w, v0]]});
const crown = (n: number): Deco[] => Array.from({length: n}, (_, i) => { const u = -1 + ((i + 0.5) * 2) / n, w = 0.78 / n; return {c: i % 2 ? TQ : CO, p: [[u - w, 1], [u - w, 1.05], [u, 1.11], [u + w, 1.05], [u + w, 1]] as [number, number][]}; });
type Tier = {z: number; h: number; r0: number; r1: number; d: Deco[]; tw: number};
const TIERS: Tier[] = [
  {z: 0, h: 34, r0: 470, r1: 470, d: [band(0.7, 1, WH)], tw: 0},
  {z: 34, h: 300, r0: 372, r1: 338, tw: 30, d: [band(0, 0.06, CO), ...[0.12, 0.17].map((v) => band(v, v + 0.02, TQ)), band(0.74, 0.86, CO), ...diam(7, 0.8, 0.045, WH), band(0.72, 0.735, WH), band(0.865, 0.88, WH), band(0.92, 0.97, TQ), arch(0.5, 0.2, 0.7, WH), arch(0.44, 0.2, 0.675, CO), arch(0.34, 0.2, 0.62, '#4a2a3a'), arch(0.3, 0.2, 0.59, '#ffb950'), ...crown(9)]},
  {z: 334, h: 168, r0: 252, r1: 244, tw: 17, d: [band(0, 0.08, TQ), band(0.7, 0.92, CO), ...diam(6, 0.81, 0.09, TQ), ...diam(6, 0.81, 0.04, WH), band(0.67, 0.69, WH), arch(0.42, 0.14, 0.64, WH), arch(0.34, 0.14, 0.6, '#3b2140'), arch(0.29, 0.14, 0.56, '#ffc765'), ...crown(7)]},
  {z: 502, h: 40, r0: 200, r1: 196, tw: 0, d: [band(0.1, 0.9, TQ), ...diam(5, 0.5, 0.3, WH)]},
];
const DR = 196, DZ = 542, DH = 215, EL = 9, SG = 32;
const rd = mulberry32(3);
const BIRDS = Array.from({length: 11}, (_, i) => ({p: i / 11 + rd() * 0.05, r: 380 + rd() * 190, z: 560 + rd() * 170, s: 0.7 + rd() * 0.5}));

export const M121MultanTomb: React.FC = () => {
  const t = useT(), rot = (t * TAU) / 8;
  const pt = (r: number, a: number, z: number): V => [Math.sin(a) * r, Math.cos(a) * r, z]; // y ke arah kamera
  const lum = (a: number) => Math.max(0, Math.min(1, 0.5 + 0.5 * (Math.sin(a) * LX + Math.cos(a) * LY * 0.55)));
  const tier = (T: Tier, ti: number) => {
    const out: React.ReactNode[] = [], cr = T.r0 / Math.cos(Math.PI / 8) * 1;
    const faces = Array.from({length: 8}, (_, i) => rot + (i * TAU) / 8).map((a) => ({a: ((a + Math.PI) % TAU) - Math.PI, f: Math.cos(a)})).filter((q) => q.f > -0.25).sort((p, q) => p.f - q.f);
    // atap tingkat
    out.push(<path key="top" d={'M' + Array.from({length: 8}, (_, i) => pr(pt(T.r1, rot + ((i + 0.5) * TAU) / 8, T.z + T.h))).join('L') + 'Z'} fill={ti === 0 ? '#e9b27c' : '#a9623f'} stroke={WH} strokeWidth={3} />);
    for (const {a, f} of faces) {
      if (f <= 0.02) continue;
      const k = lum(a), P = (u: number, v: number) => { const r = T.r0 + (T.r1 - T.r0) * v, A = pt(r, a - Math.PI / 8, 0), B = pt(r, a + Math.PI / 8, 0), m = (u + 1) / 2; return pr([A[0] + (B[0] - A[0]) * m, A[1] + (B[1] - A[1]) * m, T.z + v * T.h]); };
      const pol = (p: [number, number][]) => 'M' + p.map(([u, v]) => P(u, v)).join('L') + 'Z';
      out.push(<g key={a}><path d={pol([[-1, 0], [1, 0], [1, 1], [-1, 1]])} fill={mix(SH, BR, 0.25 + k * 0.85)} stroke={mix(SH, BR, 0.25 + k * 0.85)} strokeWidth={1.5} />
        {ti === 1 && <path d={Array.from({length: 22}, (_, i) => `M${P(-1, (i + 1) / 23)}L${P(1, (i + 1) / 23)}`).join('')} stroke={SH} strokeWidth={1.4} opacity={0.18} />}
        {T.d.map((d, i) => <path key={i} d={pol(d.p)} fill={d.c.startsWith('#ff') ? mix('#d9782c', d.c, 0.75 + 0.25 * wave(t, 2)) : mix(SH, d.c, 0.32 + k * 0.72)} />)}</g>);
    }
    if (T.tw) for (let i = 0; i < 8; i++) { // menara sudut
      const a = rot + ((i + 0.5) * TAU) / 8; if (Math.cos(a) < -0.1) continue;
      const b = pt(cr * 0.955, a, T.z), c0 = pt((T.r1 / Math.cos(Math.PI / 8)) * 0.96, a, T.z + T.h + 26), p0 = pr(b).split(' ').map(Number), p1 = pr(c0).split(' ').map(Number), w = T.tw, w1 = w * 0.66, k = lum(a), col = (c: string, q = k) => mix(SH, c, 0.3 + q * 0.75);
      const at = (v: number, s: number) => { const m = 1 - v, ww = w * m + w1 * v; return `${p0[0] * m + p1[0] * v + ww * s} ${p0[1] * m + p1[1] * v}`; };
      out.push(<g key={'t' + i}><path d={`M${at(0, -1)}L${at(1, -1)}L${at(1, 1)}L${at(0, 1)}Z`} fill={col(BR)} /><path d={`M${at(0, 0.25)}L${at(1, 0.25)}L${at(1, 1)}L${at(0, 1)}Z`} fill={SH} opacity={0.28} />{[0.1, 0.34, 0.58, 0.82].map((v, j) => <path key={v} d={`M${at(v, -1)}L${at(v + 0.07, -1)}L${at(v + 0.07, 1)}L${at(v, 1)}Z`} fill={col(j % 2 ? CO : TQ)} />)}<path d={`M${p1[0] - w1 * 1.2} ${p1[1]}C${p1[0] - w1 * 1.4} ${p1[1] - w1 * 1.3} ${p1[0] - 3} ${p1[1] - w1 * 1.6} ${p1[0]} ${p1[1] - w1 * 2.5}C${p1[0] + 3} ${p1[1] - w1 * 1.6} ${p1[0] + w1 * 1.4} ${p1[1] - w1 * 1.3} ${p1[0] + w1 * 1.2} ${p1[1]}Z`} fill={col(WH)} /></g>);
    }
    return <g key={ti}>{out}</g>;
  };
  const dome: React.ReactNode[] = [];
  for (let j = 0; j < EL; j++) for (let i = 0; i < SG; i++) {
    const a0 = rot + (i * TAU) / SG, a1 = a0 + TAU / SG, am = (a0 + a1) / 2, e0 = (j / EL) * Math.PI / 2, e1 = ((j + 1) / EL) * Math.PI / 2; if (Math.cos(am) < -0.3) continue;
    const q = (a: number, e: number) => pr(pt(DR * Math.cos(e) ** 0.9, a, DZ + DH * Math.sin(e))), k = lum(am) * (1 - 0.0) + Math.sin(e0) * 0.22;
    const c = j === 0 ? ((i % 2) ? CO : TQ) : j === 1 ? TQ : WH;
    dome.push(<path key={`${i}-${j}`} d={`M${q(a0, e0)}L${q(a1, e0)}L${q(a1, e1)}L${q(a0, e1)}Z`} fill={mix('#6d5a86', c, 0.2 + k * 0.85)} stroke={mix('#6d5a86', c, 0.2 + k * 0.85)} />);
  }
  const birds = (front: boolean) => BIRDS.map((b, i) => { const a = (b.p + t) * TAU, f = Math.cos(a); if ((f > 0) !== front) return null; const x = CX + Math.sin(a) * b.r, y = GY - b.z + f * 60, s = b.s * (1 + f * 0.25), fl = wave(t, 14, i * 0.31) * 13, d = f > 0 ? 1 : -1; return <path key={i} transform={`translate(${x} ${y}) scale(${s * d} ${s})`} d={`M-20 4Q0 -6 22 0L34 -4L26 6Q6 12 -20 4ZM-4 0Q-10 ${-20 - fl} -26 ${-26 - fl}Q2 ${-22 - fl * 0.6} 12 0Z`} fill={front ? '#fff7e6' : '#e7c3bd'} />; });
  return (
    <AbsoluteFill style={{background: '#f6bfa0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f8fc4" /><stop offset="0.45" stopColor="#e9aeb4" /><stop offset="0.85" stopColor="#ffd9a6" /><stop offset="1" stopColor="#ffe6bd" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e7a878" /><stop offset="1" stopColor="#8d5560" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a2350" stopOpacity="0.6" /><stop offset="1" stopColor="#3a2350" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[260, 210, 1.2], [620, 330, 0.8], [1700, 170, 1], [420, 470, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 4) * 24} ${y}) scale(${s})`} d="M-190 14C-196 -4 -150 -14 -120 -6C-104 -34 -48 -40 -26 -16C6 -44 66 -36 78 -8C120 -20 176 -8 180 14Z" fill="#fff2dc" opacity={0.6} />)}
        <path d="M0 820H60V790H130V806H190V770Q214 736 238 770V806H330V780H400V812H520V796H610V770H660V810H780V840H1920V900H0Z" fill="#d19a98" /><path d="M560 800V690H556V680H566V650Q572 638 578 650V680H588V690H584V800Z" fill="#d19a98" />
        <path d="M0 846H200V828H300V850H470V836H700V856H1920V920H0Z" fill="#bd8086" /><rect y={866} width={W} height={214} fill="url(#gd)" />
        <path d={`M${CX - 60} ${GY + 96}L${CX + 450} ${GY + 20}L1920 ${GY + 60}V1040L${CX + 300} ${GY + 120}Z`} fill="url(#sh)" />
        {/* pelantar bulat */}
        <ellipse cx={CX} cy={GY + 44} rx={600} ry={132} fill="#7b4a5a" opacity={0.5} /><path d={`M${CX - 570} ${GY + 8}V${GY + 34}A570 122 0 0 0 ${CX + 570} ${GY + 34}V${GY + 8}Z`} fill="#a4625a" /><ellipse cx={CX} cy={GY + 8} rx={570} ry={122} fill="#eec08e" />
        {Array.from({length: 16}, (_, i) => { const a = rot * 1 + (i * TAU) / 16, q = (r: number, b: number) => `${CX + Math.sin(b) * r} ${GY + 8 + Math.cos(b) * r * 0.214}`; return <path key={i} d={`M${q(490, a - 0.13)}L${q(552, a - 0.13)}L${q(552, a + 0.13)}L${q(490, a + 0.13)}Z`} fill={i % 2 ? TQ : '#c86f4a'} opacity={0.85} />; })}
        {birds(false)}
        {TIERS.map(tier)}{dome}
        <g transform={`translate(${CX} ${GY - (DZ + DH) * Math.cos(PIT)})`}><path d="M-10 4L-5 -20H5L10 4Z" fill="#e2a93b" /><circle cy={-26} r={11} fill="#f5c95a" /><circle cy={-48} r={7} fill="#f5c95a" /><path d="M-1.5 -54V-86H1.5V-54Z" stroke="#e2a93b" strokeWidth={3} /></g>
        {birds(true)}
      </svg>
    </AbsoluteFill>
  );
};
