import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dewan solat tanpa hujung: saf permaidani dan tiang lengkung meluncur ke arah kamera dalam perspektif 3D. */
const F = 900, CAMY = 250, HOR = 500, ZF = 5200, SAF = 520;
const pr = (x: number, y: number, z: number): [number, number] => { const k = F / Math.max(40, z); return [960 + x * k, HOR + (CAMY - y) * k]; };
const P = (v: [number, number, number][]) => 'M' + v.map((q) => pr(...q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const R = mulberry32(17);
const DUST = Array.from({length: 60}, () => ({x: R() * W, y: R() * 640, r: 1.5 + R() * 3.5, p: R(), k: 1 + Math.floor(R() * 2)}));
const fog = (z: number) => Math.max(0, Math.min(1, (z - 900) / (ZF - 900)));
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(' ')})`;
const FOG = [255, 226, 160];
export const M446SafCarpetRunway: React.FC = () => {
  const t = useT(), mv = ((t * 4) % 1) * SAF, NW = 230;
  const rows = Array.from({length: 11}, (_, i) => 60 + i * SAF - mv).reverse();
  const mv2 = ((t * 2) % 1) * SAF * 2, cols = Array.from({length: 6}, (_, i) => 520 + i * SAF * 2 - mv2).reverse();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={960} cy={HOR - 20} r={1150}><stop offset="0" stopColor="#fffbe6" /><stop offset="0.18" stopColor="#ffe6a8" /><stop offset="0.5" stopColor="#dcb977" /><stop offset="1" stopColor="#6f7f62" /></radialGradient>
          <radialGradient id="gw" gradientUnits="userSpaceOnUse" cx={960} cy={HOR} r={760}><stop offset="0" stopColor="#fff8dc" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ffe9ae" stopOpacity={0.45} /><stop offset="1" stopColor="#ffe9ae" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lantai hijau */}
        <path d={P([[-3000, 0, 60], [3000, 0, 60], [3000, 0, ZF], [-3000, 0, ZF]])} fill={mix([22, 92, 66], FOG, 0.25)} />
        {rows.map((z0, ri) => {
          const a = Math.max(60, z0), b = z0 + SAF, k = fog(z0 + SAF * 0.5), z = (v: number) => Math.max(60, z0 + v * SAF); if (b < 80) return null;
          const g1 = mix([18, 96, 68], FOG, k), g2 = mix([12, 66, 50], FOG, k), gd = mix([232, 186, 92], FOG, k), cr = mix([250, 238, 206], FOG, k), rd = mix([176, 52, 46], FOG, k);
          return (
            <g key={ri}>
              <path d={P([[-3000, 0, a], [3000, 0, a], [3000, 0, b], [-3000, 0, b]])} fill={g1} />
              <path d={P([[-3000, 0, z(0)], [3000, 0, z(0)], [3000, 0, z(0.11)], [-3000, 0, z(0.11)]])} fill={rd} /><path d={P([[-3000, 0, z(0.02)], [3000, 0, z(0.02)], [3000, 0, z(0.035)], [-3000, 0, z(0.035)]]) + P([[-3000, 0, z(0.08)], [3000, 0, z(0.08)], [3000, 0, z(0.095)], [-3000, 0, z(0.095)]])} fill={gd} />
              {Array.from({length: 17}, (_, i) => {
                const x = (i - 8) * NW, w = NW * 0.4, q = (u: number, v: number): [number, number, number] => [x + u * w, 0, z(v)];
                return (
                  <g key={i}>
                    <path d={P([q(-1, 0.16), q(1, 0.16), q(1, 0.6), q(0.86, 0.72), q(0.42, 0.8), q(0, 0.94), q(-0.42, 0.8), q(-0.86, 0.72), q(-1, 0.6)])} fill={gd} /><path d={P([q(-0.88, 0.185), q(0.88, 0.185), q(0.88, 0.59), q(0.75, 0.69), q(0.36, 0.77), q(0, 0.89), q(-0.36, 0.77), q(-0.75, 0.69), q(-0.88, 0.59)])} fill={g2} />
                    {k < 0.75 && <g><path d={P([q(0, 0.36), q(0.34, 0.5), q(0, 0.64), q(-0.34, 0.5)])} fill={gd} /><path d={P([q(0, 0.42), q(0.2, 0.5), q(0, 0.58), q(-0.2, 0.5)])} fill={rd} /><path d={P([q(0, 0.67), q(0.09, 0.72), q(0, 0.79), q(-0.09, 0.72)]) + P([q(0, 0.21), q(0.09, 0.26), q(0, 0.31), q(-0.09, 0.26)])} fill={cr} /></g>}
                    <path d={P([[x + NW / 2, 0, z(0.045)], [x + NW / 2 + 22, 0, z(0.057)], [x + NW / 2, 0, z(0.07)], [x + NW / 2 - 22, 0, z(0.057)]]) + P([[x, 0, z(0.045)], [x + 22, 0, z(0.057)], [x, 0, z(0.07)], [x - 22, 0, z(0.057)]])} fill={cr} />
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* jalur cahaya melintang di lantai (ikut tiang) */}
        {cols.map((z, i) => { const a = Math.max(60, z + 240), b = z + 700; if (b < 100) return null; return <path key={i} d={P([[-3000, 1, a], [3000, 1, a], [3000, 1, Math.max(60, b)], [-3000, 1, Math.max(60, b)]])} fill="#fff2bd" opacity={0.16 * (1 - fog(z))} />; })}
        {/* tiang + lengkung */}
        {cols.map((z, i) => {
          if (z < 432) return null; const k = fog(z), fade = 1, wh = mix([246, 238, 220], FOG, k), sd = mix([176, 170, 146], FOG, k), gd = mix([214, 164, 72], FOG, k), gr = mix([32, 110, 84], FOG, k), hy = 620;
          return (
            <g key={i} opacity={fade}>
              {[-1, 1].map((s) => {
                const X = s * 640, w = 62, arch = (r: number, dir: number): [number, number, number][] => Array.from({length: 19}, (_, q) => { const u = q / 18, e = u < 0.5 ? u * 2 : (1 - u) * 2; return [X + dir * (w + u * 520), hy + r + 250 * Math.sin((Math.PI / 2) * e) ** 0.8 + (e > 0.86 ? (e - 0.86) * 260 : 0), z]; });
                return (
                  <g key={s}>
                    {/* spandrel luar */}
                    <path d={P([...arch(0, s), [X + s * (w + 520), 1500, z], [X + s * w, 1500, z]])} fill={sd} />
                    <path d={P([[X - w, 0, z], [X + w, 0, z], [X + w, 1500, z], [X - w, 1500, z]])} fill={wh} /><path d={P([[X - s * w, 0, z], [X - s * w, 0, z + 110], [X - s * w, 1500, z + 110], [X - s * w, 1500, z]])} fill={sd} />{[[0, 70], [hy - 50, hy + 6], [150, 162], [470, 482]].map(([a, b]) => <path key={a} d={P([[X - s * w, a, z], [X - s * w, a, z + 110], [X - s * w, b, z + 110], [X - s * w, b, z]])} fill={gd} />)}<path d={P([[X - s * w, 230, z + 20], [X - s * w, 180, z + 55], [X - s * w, 230, z + 90], [X - s * w, 400, z + 90], [X - s * w, 450, z + 55], [X - s * w, 400, z + 20]])} fill={gr} /><path d={P([[X - s * w, 315, z + 36], [X - s * w, 260, z + 55], [X - s * w, 315, z + 74], [X - s * w, 370, z + 55]])} fill={gd} />
                    <path d={P([[X - w * 1.35, 0, z - 2], [X + w * 1.35, 0, z - 2], [X + w * 1.35, 70, z - 2], [X - w * 1.35, 70, z - 2]]) + P([[X - w * 1.3, hy - 50, z - 2], [X + w * 1.3, hy - 50, z - 2], [X + w * 1.3, hy + 6, z - 2], [X - w * 1.3, hy + 6, z - 2]])} fill={gd} /><path d={P([[X - w * 0.7, 200, z - 2], [X, 160, z - 2], [X + w * 0.7, 200, z - 2], [X + w * 0.7, 420, z - 2], [X, 460, z - 2], [X - w * 0.7, 420, z - 2]])} fill={gr} /><path d={P([[X - w * 0.4, 310, z - 3], [X, 250, z - 3], [X + w * 0.4, 310, z - 3], [X, 370, z - 3]])} fill={gd} />
                    <path d={'M' + arch(0, s).map((q) => pr(...q).join(' ')).join('L')} stroke={gd} strokeWidth={Math.max(2, (9 * F) / z)} fill="none" />
                  </g>
                );
              })}
              {/* lengkung tengah */}
              <path d={'M' + Array.from({length: 41}, (_, q) => { const u = q / 40, e = u < 0.5 ? u * 2 : (1 - u) * 2; return pr(-578 + u * 1156, hy + 330 * Math.sin((Math.PI / 2) * e) ** 0.75 + (e > 0.9 ? (e - 0.9) * 500 : 0), z).join(' '); }).join('L') + `L${pr(578, 1500, z).join(' ')}L${pr(-578, 1500, z).join(' ')}Z`} fill={wh} stroke={gd} strokeWidth={Math.max(2, (10 * F) / z)} strokeLinejoin="round" />
              {/* lampu gantung */}
              {(() => { const [x, y] = pr(0, hy + 150, z), q = F / z, [, y0] = pr(0, hy + 370, z); return <g><path d={`M${x} ${y0}V${y}`} stroke={gd} strokeWidth={4 * q} /><circle cx={x} cy={y + 24 * q} r={90 * q} fill="#fff3c0" opacity={0.3 + 0.05 * wave(t, 3)} /><path d={`M${x - 26 * q} ${y}H${x + 26 * q}L${x + 16 * q} ${y + 56 * q}H${x - 16 * q}Z`} fill="#fffbe6" stroke={gd} strokeWidth={5 * q} /></g>; })()}
            </g>
          );
        })}
        <circle cx={960} cy={HOR} r={760} fill="url(#gw)" opacity={0.78 + 0.1 * wave(t, 1)} />
        {DUST.map((d, i) => <circle key={i} cx={d.x + 26 * wave(t, d.k, d.p)} cy={d.y + 22 * wave(t, 1, d.p + 0.3)} r={d.r} fill="#fffbe6" opacity={0.35 + 0.3 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
