import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Acuan bahulu tembaga dari atas: adunan mengisi, mengembang keemasan, terangkat bergilir. */
const CX = 1260, CY = 540;
const flower = (R: number, n: number, k: number) => { let d = ''; for (let i = 0; i <= 96; i++) { const a = (i / 96) * TAU, q = R * (1 - k + k * Math.abs(Math.cos((a * n) / 2)) ** 0.7); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d + 'Z'; };
const CAV = [{x: 0, y: 0, r: 0}, ...Array.from({length: 6}, (_, i) => ({x: Math.cos((i / 6) * TAU + 0.52) * 282, y: Math.sin((i / 6) * TAU + 0.52) * 282, r: i * 60}))];
const F = flower(122, 8, 0.2), FO = flower(134, 8, 0.2), FI = flower(84, 8, 0.24);
const DENT = (() => { const r = mulberry32(8); return Array.from({length: 120}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 440; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 6 + r() * 16}; }); })();
const EMB = (() => { const r = mulberry32(18); return Array.from({length: 84}, (_, i) => { const a = (i / 84) * TAU + r() * 0.05, d = 486 + r() * 74; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 22 + r() * 26, a: r() * 90, ph: r(), k: 1 + Math.floor(r() * 3)}; }); })();
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const mix = (a: number[], b: number[], f: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',')})`;

export const M082BahuluMold: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4a2f22'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#8a5a3c" /><stop offset="0.6" stopColor="#5a3624" /><stop offset="1" stopColor="#2e1a12" /></linearGradient>
          <radialGradient id="cu" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#ffd9a8" /><stop offset="0.35" stopColor="#dd8a4e" /><stop offset="0.75" stopColor="#a4512a" /><stop offset="1" stopColor="#6a2c14" /></radialGradient>
          <radialGradient id="cav" cx="0.62" cy="0.66" r="0.7"><stop offset="0" stopColor="#c97a48" /><stop offset="0.7" stopColor="#6d3018" /><stop offset="1" stopColor="#3a160a" /></radialGradient>
          <radialGradient id="gw"><stop offset="0.6" stopColor="#ff7a1f" stopOpacity="0.85" /><stop offset="0.8" stopColor="#ff5a10" stopOpacity="0.3" /><stop offset="1" stopColor="#ff5a10" stopOpacity="0" /></radialGradient>
          <radialGradient id="hl" cx="0.34" cy="0.28" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="dn"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#3a1204" stopOpacity="0.12" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={0} y={i * 182} width={W} height={5} fill="#22110a" opacity={0.8} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${i * 182 + 34 + k * 38}C300 ${i * 182 + 20 + k * 38 + (i * k * 7) % 20} 620 ${i * 182 + 52 + k * 36} 1920 ${i * 182 + 30 + k * 38}`} stroke="#2a160c" strokeWidth={3} fill="none" opacity={0.4} />)}</g>)}
        {/* telur + pemukul di kiri bawah */}
        {[[120, 930, 20], [236, 980, -14], [170, 1040, 60]].map((e, i) => <g key={i} transform={`translate(${e[0]} ${e[1]}) rotate(${e[2]})`}><ellipse cx={14} cy={18} rx={56} ry={72} fill="#1a0c06" opacity={0.5} /><ellipse rx={54} ry={70} fill="#eec39a" /><ellipse cx={-14} cy={-20} rx={24} ry={34} fill="#ffe9d0" opacity={0.8} /></g>)}
        {/* bara keliling */}
        <circle cx={CX} cy={CY} r={650} fill="url(#gw)" opacity={0.85 + 0.15 * wave(t, 2)} /><circle cx={CX} cy={CY} r={576} fill="#1c0d08" />
        {EMB.map((e, i) => { const g = 0.5 + 0.5 * wave(t, e.k, e.ph); return <g key={i} transform={`translate(${CX + e.x} ${CY + e.y}) rotate(${e.a})`}><path d={`M${-e.s} ${-e.s * 0.6}L${-e.s * 0.2} ${-e.s}L${e.s} ${-e.s * 0.4}L${e.s * 0.8} ${e.s * 0.7}L${-e.s * 0.4} ${e.s}Z`} fill={mix([60, 24, 16], [255, 122, 30], g)} /><path d={`M${-e.s * 0.5} ${-e.s * 0.3}L${e.s * 0.5} ${e.s * 0.2}`} stroke="#ffd27a" strokeWidth={5} opacity={g * 0.8} strokeLinecap="round" /></g>; })}
        {/* acuan */}
        <circle cx={CX + 12} cy={CY + 18} r={472} fill="#0c0503" opacity={0.6} /><path d={`M${CX - 470} ${CY - 60}C${CX - 580} ${CY - 60} ${CX - 580} ${CY + 60} ${CX - 470} ${CY + 60}M${CX + 470} ${CY - 60}C${CX + 580} ${CY - 60} ${CX + 580} ${CY + 60} ${CX + 470} ${CY + 60}`} stroke="#b9683a" strokeWidth={30} fill="none" /><path d={`M${CX - 470} ${CY - 66}C${CX - 586} ${CY - 66} ${CX - 586} ${CY + 50} ${CX - 474} ${CY + 52}`} stroke="#ffcf9a" strokeWidth={8} fill="none" />
        <circle cx={CX} cy={CY} r={470} fill="#7a3518" /><circle cx={CX} cy={CY} r={462} fill="url(#cu)" />
        <g transform={`translate(${CX} ${CY})`}>
          {DENT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill="url(#dn)" />)}
          <circle r={446} fill="none" stroke="#7a3518" strokeWidth={5} opacity={0.7} />{Array.from({length: 60}, (_, i) => <circle key={i} cx={Math.cos((i / 60) * TAU) * 430} cy={Math.sin((i / 60) * TAU) * 430} r={6} fill={i % 2 ? '#ffdcae' : '#8a3f1e'} />)}
          {CAV.map((c, i) => {
            const p = (t + 1 - i / 7) % 1, fill = sm(p / 0.13), bake = sm((p - 0.16) / 0.42), lift = sm((p - 0.72) / 0.14), out = sm((p - 0.86) / 0.13);
            const s = (0.3 + 0.62 * fill) * (1 + bake * 0.13) * (1 + lift * 0.16), top = mix([255, 226, 120], [232, 158, 58], bake), rim = mix([244, 196, 84], [158, 84, 24], bake);
            return <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
              <path d={FO} fill="#ffd09a" opacity={0.8} transform="translate(3 4)" /><path d={FO} fill="#5c2610" /><path d={F} fill="url(#cav)" />{Array.from({length: 8}, (_, k) => <path key={k} d="M34 0H92" stroke="#e0935c" strokeWidth={6} opacity={0.5} transform={`rotate(${k * 45})`} strokeLinecap="round" />)}
              {p > 0.005 && out < 1 && <g opacity={(1 - out) * Math.min(1, p * 30)}>
                {lift > 0 && <path d={F} fill="#1a0803" opacity={0.5 * lift} transform={`rotate(${-c.r}) translate(${lift * 26} ${lift * 36}) rotate(${c.r}) scale(${s})`} />}
                <g transform={`rotate(${-c.r}) translate(${-lift * 8} ${-lift * 14 - out * 30}) rotate(${c.r}) scale(${s})`}><path d={F} fill={rim} /><path d={F} fill={top} transform={`scale(${0.93 - bake * 0.03})`} />{Array.from({length: 8}, (_, k) => <path key={k} d="M40 0Q70 -7 102 0Q70 7 40 0Z" fill={rim} opacity={0.35 + bake * 0.5} transform={`rotate(${k * 45})`} />)}<path d={FI} fill={mix([255, 238, 160], [246, 186, 84], bake)} transform={`scale(${0.5 + bake * 0.45})`} />
                  {bake > 0.2 && [0, 1, 2].map((k) => <path key={k} d="M-4 0Q6 -16 34 -20" stroke="#a65a1c" strokeWidth={5} fill="none" strokeLinecap="round" opacity={(bake - 0.2) * 1.1} transform={`rotate(${k * 120 + 20})`} />)}
                  <g transform={`rotate(${-c.r})`}><circle r={112} fill="url(#hl)" opacity={0.7} /></g></g>
              </g>}
              {/* percik wap */}
              {bake > 0 && lift < 1 && [0, 1, 2].map((k) => { const q = (4 * t + k / 3 + i * 0.2) % 1; return <circle key={k} transform={`rotate(${-c.r})`} cx={-40 + k * 40 + Math.sin(q * 6 + i) * 14} cy={-20 - q * 120} r={14 + q * 30} fill="#fff" opacity={0.13 * Math.sin(q * Math.PI) * bake * (1 - lift)} />; })}
            </g>; })}
        </g>
        <path d={`M${CX - 380} ${CY - 230}A446 446 0 0 1 ${CX - 60} ${CY - 442}`} stroke="#fff3df" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
