import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Dail siang malam: gelang langit berpusing dengan matahari dan bulan mengelilingi rumah kecil yang lampunya ikut waktu. */
const R = mulberry32(163), CX = 960, CY = 560;
const ST = Array.from({length: 70}, () => ({a: Math.PI * (0.08 + 0.84 * R()), r: 290 + R() * 185, s: 1.2 + R() * 2.6, p: R()}));
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
export const D163CircadianDial: React.FC = () => {
  const t = useT(), rot = 360 * t, sunY = Math.cos(TAU * t), day = Math.min(1, Math.max(0, 0.5 + sunY * 1.1)), nt = 1 - day, sm = day * day * (3 - 2 * day);
  const seg = (a0: number, a1: number, r0: number, r1: number) => { const p = (a: number, r: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; return `M${p(a0, r1)}A${r1} ${r1} 0 0 1 ${p(a1, r1)}L${p(a1, r0)}A${r0} ${r0} 0 0 0 ${p(a0, r0)}Z`; };
  const cols = Array.from({length: 48}, (_, i) => { const d = Math.cos((i / 48) * TAU), k = Math.min(1, Math.max(0, 0.5 + d * 1.4)), du = Math.exp(-((d / 0.24) ** 2)); const base = [38 + (126 - 38) * k, 46 + (200 - 46) * k, 112 + (234 - 112) * k]; return `rgb(${base.map((v, j) => Math.round(v + ([255, 158, 104][j] - v) * du * 0.82)).join()})`; });
  return (
    <AbsoluteFill style={{background: '#f7e3c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={mix([44, 48, 104], [253, 233, 204], sm)} />
        {Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 15})`} d="M-70 -1300L0 -500L70 -1300Z" fill="#fff" opacity={0.05 + 0.05 * day} />)}
        <circle cx={CX + 10} cy={CY + 18} r={508} fill="#1c1838" opacity={0.2} /><circle cx={CX} cy={CY} r={506} fill="#fff8ea" />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>
          {cols.map((c, i) => <path key={i} d={seg(((i - 0.52) / 48) * TAU, ((i + 0.54) / 48) * TAU, 262, 488)} fill={c} />)}
          {ST.map((s, i) => { const a = s.a + Math.PI / 2; return <circle key={i} cx={Math.sin(a) * s.r} cy={-Math.cos(a) * s.r} r={s.s} fill="#fff4cf" opacity={0.3 + 0.7 * pulse(t, s.p, 0.13)} />; })}
          {/* awan siang */}
          {[-0.75, 0.62, 0.05].map((a, i) => <g key={i} transform={`rotate(${(a * 360) / TAU}) translate(0 ${-330 - (i % 2) * 120}) rotate(${wave(t, 1, i * 0.3) * 3})`}><path d="M-62 16C-76 4 -62 -14 -44 -10C-38 -34 -4 -38 6 -18C22 -34 50 -24 50 -6C68 -8 74 12 60 18Z" fill="#fff" opacity={i === 2 ? 0 : 0.92} /></g>)}
          <g transform={`translate(0 -374) rotate(${-rot})`}><circle r={104} fill="#ffe08a" opacity={0.35} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + 60 * t})`} d={`M-13 -76L0 ${-104 - 6 * wave(t, 4, i / 6)}L13 -76Z`} fill="#ffb648" />)}<circle r={66} fill="#ffcf52" /><circle cx={-12} cy={-14} r={42} fill="#ffe18a" /></g>
          <g transform={`translate(0 374) rotate(${-rot})`}><circle r={92} fill="#fff3d0" opacity={0.18} /><path d="M20 -66A68 68 0 1 0 66 26A58 58 0 0 1 20 -66Z" fill="#fff0c4" /><circle cx={-26} cy={18} r={9} fill="#e8d29a" /><circle cx={2} cy={38} r={6} fill="#e8d29a" /></g>
        </g>
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, b = i % 6 === 0; return <path key={i} d={`M${CX + Math.sin(a) * 496} ${CY - Math.cos(a) * 496}L${CX + Math.sin(a) * (b ? 464 : 480)} ${CY - Math.cos(a) * (b ? 464 : 480)}`} stroke="#fff8ea" strokeWidth={b ? 12 : 5} strokeLinecap="round" />; })}
        {/* pusat: rumah kecil */}
        <circle cx={CX} cy={CY} r={262} fill="#fff8ea" /><clipPath id="c"><circle cx={CX} cy={CY} r={246} /></clipPath>
        <g clipPath="url(#c)"><rect x={CX - 250} y={CY - 250} width={500} height={500} fill={mix([58, 66, 132], [176, 226, 240], sm)} /><path d={`M${CX - 260} ${CY + 80}Q${CX - 120} ${CY + 10} ${CX + 20} ${CY + 70}T${CX + 260} ${CY + 60}V${CY + 260}H${CX - 260}Z`} fill={mix([46, 78, 92], [124, 190, 130], sm)} /><path d={`M${CX - 260} ${CY + 130}Q${CX} ${CY + 80} ${CX + 260} ${CY + 134}V${CY + 260}H${CX - 260}Z`} fill={mix([34, 60, 76], [92, 164, 110], sm)} />
          <g transform={`translate(${CX} ${CY + 120})`}><rect x={-86} y={-104} width={172} height={110} fill={mix([150, 120, 140], [255, 240, 214], sm)} /><path d="M-108 -98L0 -188L108 -98Z" fill={mix([120, 52, 80], [226, 96, 78], sm)} /><rect x={44} y={-186} width={26} height={56} fill={mix([120, 52, 80], [198, 78, 66], sm)} /><rect x={-20} y={-58} width={40} height={64} rx={6} fill={mix([80, 52, 60], [140, 86, 60], sm)} />{[-62, 34].map((x) => <g key={x}>{nt > 0.05 && <circle cx={x + 16} cy={-60} r={52} fill="#ffd873" opacity={0.32 * nt} />}<rect x={x} y={-76} width={32} height={32} rx={4} fill={mix([255, 216, 115], [150, 200, 224], sm)} /><path d={`M${x + 16} -76v32M${x} -60h32`} stroke="#fff" strokeWidth={4} /></g>)}
            {[0, 1, 2].map((i) => { const u = (i / 3 + t * 5) % 1; return <circle key={i} cx={57 + 16 * u} cy={-196 - u * 70} r={7 + 13 * u} fill="#fff" opacity={0.65 * (1 - u)} />; })}
            {[-150, 146, 182].map((x, i) => <g key={x} transform={`translate(${x} ${6 + i * 3}) rotate(${wave(t, 3, i * 0.2) * 2.4})`}><rect x={-6} y={-30} width={12} height={36} fill="#7c5548" /><circle cy={-58} r={36} fill={mix([40, 84, 88], [88, 170, 104], sm)} /><circle cx={-9} cy={-66} r={21} fill={mix([56, 104, 104], [126, 200, 128], sm)} /></g>)}</g></g>
        <circle cx={CX} cy={CY} r={254} fill="none" stroke="#fff8ea" strokeWidth={18} />
        {/* penunjuk tetap di atas */}
        <path d={`M${CX - 30} ${CY - 536}H${CX + 30}L${CX} ${CY - 478}Z`} fill="#e8604c" stroke="#fff8ea" strokeWidth={7} strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};
