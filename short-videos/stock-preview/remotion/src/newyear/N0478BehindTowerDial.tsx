import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Cv, fr, glow, LG, RG, Svg} from './N0401Kit';

/** Dari dalam loteng menara: muka jam kaca gergasi terbalik, kota malam dan kilauan bunga api kabur di luar; gear gergasi bersiluet berpusing, bayang jarum pada lantai. */
const gear = (n: number, r: number, h: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, s = TAU / n, p = (q: number, R: number) => `${(R * Math.cos(a + q * s)).toFixed(1)} ${(R * Math.sin(a + q * s)).toFixed(1)}`; return `${i ? 'L' : 'M'}${p(0, r)}L${p(0.12, r + h)}L${p(0.4, r + h)}L${p(0.52, r)}`; }).join('') + 'Z';
const A = gear(40, 300, 34), B = gear(24, 176, 32), C = gear(16, 112, 30);
const CT = (() => { const r = mulberry32(21); return Array.from({length: 120}, () => [r(), r(), r(), r()]); })();
const FW = (() => { const r = mulberry32(5); return Array.from({length: 9}, (_, i) => ({x: 700 + r() * 760, y: 220 + r() * 260, p: i / 9, c: ['#ffcf6a', '#7ab8ff', '#ff8ab0', '#9affc4'][i % 4], k: 1 + (i % 2), s: 60 + r() * 70})); })();
export const N0478BehindTowerDial: React.FC = () => {
  const t = useT(), CX = 1080, CY = 500, R = 420;
  const cog = (d: string, x: number, y: number, a: number, r: number, sp: number, col: string) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={d} fill={col} /><circle r={r * 0.8} fill="#1a0f0a" opacity={0.5} />{Array.from({length: sp}, (_, i) => <path key={i} d={`M${-r * 0.06} 0L${-r * 0.05} ${-r * 0.85}H${r * 0.05}L${r * 0.06} 0Z`} fill={col} transform={`rotate(${(i * 360) / sp})`} />)}<circle r={r * 0.2} fill={col} /></g>;
  return (<>
    <Cv draw={(c) => {
      const g = c.createLinearGradient(0, 60, 0, 950); g.addColorStop(0, '#0d1838'); g.addColorStop(0.6, '#2b3f7a'); g.addColorStop(1, '#e0a05a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
      c.globalCompositeOperation = 'lighter'; for (const f of FW) { const u = fr(t * f.k * 2 + f.p), e = 1 - (1 - u) ** 3, o = (1 - u) ** 1.3; glow(c, f.x, f.y + 30 * u * u, f.s * (0.6 + 2.2 * e), f.c, 0.75 * o); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + f.p * 9; c.fillStyle = f.c; c.globalAlpha = o * 0.9; c.beginPath(); c.arc(f.x + f.s * 1.5 * e * Math.cos(a), f.y + f.s * 1.5 * e * Math.sin(a) + 50 * u * u, 5, 0, TAU); c.fill(); } c.globalAlpha = 1; }
      c.globalCompositeOperation = 'source-over'; for (let k = 0; k < 3; k++) { c.fillStyle = ['#2b3766', '#1c264c', '#111935'][k]; for (let i = 0; i < 26; i++) { const q = CT[i + k * 26], x = 560 + i * 42, h = 120 + 190 * q[0] - k * 36; c.fillRect(x, 920 - h + k * 6, 44, h + 40); } }
      c.globalCompositeOperation = 'lighter'; for (const [a, b, d, e] of CT) { const x = 620 + a * 940, y = 740 + b * 170; c.fillStyle = `rgba(255,${190 + 50 * d},120,${0.35 + 0.25 * Math.sin(TAU * (2 * t + e))})`; c.beginPath(); c.arc(x, y, 5 + 8 * d, 0, TAU); c.fill(); } c.globalCompositeOperation = 'source-over';
    }} abs />
    <Svg bg="transparent" abs>
      <defs><RG i="gl" s={['#ffe0a0/0.12', '#ffd28a/0.3@0.75', '#e8a04a/0.55']} /><LG i="wl" s={['#1a0f0a', '#2e1c12@0.5', '#120a06']} /><LG i="fl" s={['#4a2e1a', '#150c07']} /><LG i="lt" s={['#ffd08a/0.5', '#ffd08a/0']} /></defs>
      <path d={`M0 0H1920V1080H0ZM${CX + R + 10} ${CY}A${R + 10} ${R + 10} 0 1 0 ${CX - R - 10} ${CY}A${R + 10} ${R + 10} 0 1 0 ${CX + R + 10} ${CY}Z`} fillRule="evenodd" fill="url(#wl)" />{Array.from({length: 11}, (_, r) => <path key={r} d={`M0 ${r * 96}H${Math.abs(r * 96 - CY) < R + 30 ? CX - Math.sqrt(Math.max(0, (R + 34) ** 2 - (r * 96 - CY) ** 2)) : 1920}M${Math.abs(r * 96 - CY) < R + 30 ? CX + Math.sqrt(Math.max(0, (R + 34) ** 2 - (r * 96 - CY) ** 2)) : 1920} ${r * 96}H1920`} stroke="#5b3a24" strokeWidth={3} opacity={0.5} />)}
      <circle cx={CX} cy={CY} r={R} fill="url(#gl)" /><circle cx={CX} cy={CY} r={R + 14} fill="none" stroke="#0c0604" strokeWidth={34} /><circle cx={CX} cy={CY} r={R - 110} fill="none" stroke="#120a06" strokeWidth={9} /><circle cx={CX} cy={CY} r={130} fill="none" stroke="#120a06" strokeWidth={9} />{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30} ${CX} ${CY})`}><path d={`M${CX} ${CY - 130}V${CY - R}`} stroke="#120a06" strokeWidth={6} /><path d={i % 3 ? `M${CX - 9} ${CY - R + 20}h18v72h-18Z` : `M${CX - 24} ${CY - R + 16}h14v82h-14ZM${CX + 10} ${CY - R + 16}h14v82h-14Z`} fill="#120a06" /></g>)}
      <g transform={`rotate(${-30 * fr(t) * 12} ${CX} ${CY})`}><path d={`M${CX - 13} ${CY + 70}L${CX - 5} ${CY - 350}L${CX} ${CY - 380}L${CX + 5} ${CY - 350}L${CX + 13} ${CY + 70}Z`} fill="#0c0604" /></g><g transform={`rotate(14 ${CX} ${CY})`}><path d={`M${CX - 18} ${CY + 50}L${CX - 9} ${CY - 170}Q${CX - 40} ${CY - 200} ${CX} ${CY - 250}Q${CX + 40} ${CY - 200} ${CX + 9} ${CY - 170}L${CX + 18} ${CY + 50}Z`} fill="#0c0604" /></g><circle cx={CX} cy={CY} r={28} fill="#0c0604" />
      <path d="M0 960L600 920H1560L1920 960V1080H0Z" fill="url(#fl)" /><path d={`M${CX - 330} 926H${CX + 330}L${CX + 640} 1080H${CX - 640}Z`} fill="url(#lt)" opacity={0.7 + 0.08 * wave(t, 5)} />
      {cog(A, 250, 790, 72 * t, 300, 5, '#4a2e1c')}{cog(B, 590, 560 - 250, -120 * t + 4, 176, 6, '#654026')}{cog(C, 1740, 300, 180 * t, 112, 4, '#4a2e1c')}{cog(B, 1790, 640, -120 * t + 2, 176, 6, '#3a2415')}
      <path d="M0 150L1920 90" stroke="#0c0604" strokeWidth={36} /><path d="M1620 0V1080" stroke="#0c0604" strokeWidth={44} />{Array.from({length: 24}, (_, i) => { const u = fr(i * 0.37 - t); return <circle key={i} cx={620 + 880 * fr(i * 0.618) + 30 * Math.sin(TAU * (t + i * 0.2))} cy={300 + 640 * u} r={2 + (i % 3)} fill="#ffe0a8" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
    </Svg>
  </>);
};
