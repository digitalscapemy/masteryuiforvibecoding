import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(801), CRT = seq(26, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.9; return [Math.cos(a) * d, Math.sin(a) * d, 12 + r() ** 2 * 66, r()]; }), ST = seq(110, () => [r() * W, r() * 620, 0.8 + r() * 1.8, r()]);
const RG = (() => { const q = mulberry32(77); let y = 860; return seq(75, (i) => { const x = i * 27 - 30, tr = 880 - 330 * Math.exp(-(((x - 1330) / 420) ** 2)) - 90 * Math.exp(-(((x - 560) / 190) ** 2)); y = tr + (q() - 0.5) * 26; return [x, y]; }); })();
const ry = (x: number) => { const q = clamp((x + 30) / 27, 0, 73.99), i = Math.floor(q); return lerp(RG[i][1], RG[i + 1][1], q - i); };
/** Rabung ultra di bawah bulan gergasi; lampu kecil mendaki. */
export const P0730UltraMoonRidge: React.FC = () => {
  const t = useT(), mx = 1180, my = 470, R = 370;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#1a1038'], [0.45, '#4a2c78'], [0.8, '#a55f9f'], [1, '#f0a88f']]} /><G id="mo" r a={[0.42, 0.38, 0.72]} s={[[0, '#fffbe8'], [0.6, '#f8e6c0'], [1, '#d9b596']]} /><G id="ha" r s={[[0.55, '#ffe9c4', 0.5], [1, '#ffe9c4', 0]]} /><G id="cl" s={[[0, '#f3c6c4', 0.9], [1, '#a86fa8', 0]]} /><G id="lp" r s={[[0, '#fff6d2', 0.95], [0.3, '#ffd88a', 0.5], [1, '#ffc75a', 0]]} /><clipPath id="c"><circle cx={mx} cy={my} r={R} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#s)" />{ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.4 + 0.35 * wave(t, 1 + (i % 3), p)} />)}
      <circle cx={mx} cy={my} r={R * 1.5 + 12 * wave(t, 1)} fill="url(#ha)" opacity={0.6} /><circle cx={mx} cy={my} r={R} fill="url(#mo)" />
      <g clipPath="url(#c)">{[[-120, -90, 130, 84], [60, -150, 110, 60], [110, 30, 150, 96], [-80, 120, 120, 70], [-210, 30, 70, 90]].map(([x, y, a, b], i) => <ellipse key={i} cx={mx + x} cy={my + y} rx={a} ry={b} fill="#dcbf9c" opacity={0.45} transform={`rotate(${i * 30} ${mx + x} ${my + y})`} />)}{CRT.map(([x, y, s], i) => <g key={i}><ellipse cx={mx + x * R} cy={my + y * R} rx={s * 0.5} ry={s * 0.46} fill="#d0ac88" opacity={0.6} /><path d={`M${mx + x * R - s * 0.5} ${my + y * R}A${s * 0.5} ${s * 0.46} 0 0 1 ${mx + x * R + s * 0.5} ${my + y * R}`} stroke="#fffaf0" strokeWidth={s * 0.08} fill="none" opacity={0.75} /></g>)}</g>
      {/* awan nipis melintas bulan */}
      {seq(6, (i) => { const u = fr(t * (i % 2 ? 1 : 1) + i / 6), x = -700 + u * 3320, y = 300 + (i * 83) % 330; return <path key={i} d={`M${x - 330} ${y}Q${x - 200} ${y - 30} ${x - 80} ${y - 20}Q${x} ${y - 46} ${x + 110} ${y - 22}Q${x + 230} ${y - 26} ${x + 340} ${y}Q${x + 120} ${y + 17} ${x} ${y + 12}Q${x - 180} ${y + 19} ${x - 330} ${y}Z`} fill={i % 2 ? '#7a4a8f' : '#c98fb0'} opacity={0.62} />; })}
      <path d={sm([[-60, 800], [200, 700], [420, 760], [700, 690], [960, 770], [1300, 720], [1640, 690], [1980, 760]]) + 'V1100H-60Z'} fill="#6b3f80" opacity={0.75} />
      {seq(5, (i) => { const u = fr(-t + i / 5); return <ellipse key={i} cx={-400 + u * 2720} cy={830} rx={460} ry={56} fill="url(#cl)" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
      <path d={'M' + RG.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'V1120H-30Z'} fill="#150b2a" /><path d={'M' + RG.map((p) => `${p[0].toFixed(1)} ${(p[1] + 3).toFixed(1)}`).join('L')} stroke="#e9b7b0" strokeWidth={3} fill="none" opacity={0.45} />
      {/* bendera + gerbang di puncak */}
      {[[330, 0], [560, 1], [820, 2], [1040, 3]].map(([x, i]) => { const y = ry(x); return <g key={i}><path d={`M${x} ${y + 4}v-72`} stroke="#150b2a" strokeWidth={6} /><path d={`M${x} ${y - 68}Q${x + 24} ${y - 74 + 6 * wave(t, 3, i * 0.2)} ${x + 50} ${y - 56 + 6 * wave(t, 3, i * 0.2 - 0.1)}L${x} ${y - 38}Z`} fill="#150b2a" /></g>; })}
      <path d={`M1296 ${ry(1296) + 4}V${ry(1330) - 118}M1366 ${ry(1366) + 6}V${ry(1330) - 118}M1282 ${ry(1330) - 112}H1380M1290 ${ry(1330) - 92}H1372`} stroke="#150b2a" strokeWidth={11} strokeLinecap="round" />
      {/* lampu kepala kecil mendaki */}
      {seq(15, (i) => { const u = fr(t + i / 15), x = lerp(-60, 1330, u), y = ry(x) - 22 - 3 * Math.abs(wave(t, 18, i * 0.3)), o = clamp((1 - u) * 14); return <g key={i} opacity={o}><path d={`M${x} ${y}L${x + 90} ${ry(x + 90) - 34}L${x + 92} ${ry(x + 92) + 2}Z`} fill="#ffe7a8" opacity={0.35} /><circle cx={x} cy={y} r={32} fill="url(#lp)" /><circle cx={x} cy={y} r={5.5} fill="#fffbe6" /></g>; })}
      {seq(46, (i) => { const x = i * 44 - 20, b = ry(x) + 170 + 60 * Math.sin(i * 0.6), h = 60 + 80 * fr(i * 0.618); return <path key={i} d={`M${x - h * 0.22} 1100L${x - h * 0.2} ${b + h * 0.6}L${x} ${b - h * 0.4}L${x + h * 0.2} ${b + h * 0.6}V1100Z`} fill="#0a0517" />; })}
    </Sv>
  );
};
