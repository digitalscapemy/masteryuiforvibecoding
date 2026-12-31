import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {Cv, f1, H, Lg, lit, mod, mulberry32, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Tenunan manik: lajur manik baru dipasang di jarum lalu bergerak ke kiri; motif wajik berulang setiap 16 lajur. */
const B = 34, NR = 19, Y0 = 96, NX = 1560, PAL = ['#0f8a86', '#f4efe2', '#ee7a2f', '#123f52', '#f2c14e'];
const pat = (c: number, r: number) => { const q = mod(c, 16), d = Math.abs(q - 7.5) + Math.abs(r - 9), e = Math.abs(mod(q + 8, 16) - 7.5) + Math.abs(r - 9); if (r === 0 || r === NR - 1) return c % 2 ? 2 : 1; if (r === 1 || r === NR - 2) return 3; return d < 1.6 ? 4 : d < 3.6 ? 2 : d < 5.6 ? 1 : d < 7.6 ? 3 : e < 2.6 ? 4 : e < 4.6 ? 1 : (r + q) % 7 === 0 ? 1 : 0; };
export const K436BeadLoomDiamonds: React.FC = () => {
  const t = useT(), r0 = mulberry32(5);
  const spr = useMemo(() => PAL.map((c) => { const s = document.createElement('canvas'); s.width = s.height = 80; const g = s.getContext('2d', {willReadFrequently: true})!; g.scale(80 / 40, 80 / 40); g.fillStyle = 'rgba(20,12,6,.45)'; g.beginPath(); g.ellipse(21.5, 23, 16.5, 16, 0, 0, TAU); g.fill(); const q = g.createRadialGradient(14, 13, 1, 20, 20, 19); q.addColorStop(0, lit(c, 0.6)); q.addColorStop(0.35, lit(c, 0.12)); q.addColorStop(0.8, lit(c, -0.18)); q.addColorStop(1, lit(c, -0.45)); g.fillStyle = q; g.beginPath(); g.ellipse(20, 20, 15.6, 16.2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(20,12,6,.55)'; g.beginPath(); g.ellipse(20, 20, 3.6, 4.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(14.5, 12.4, 4.2, 2.4, -0.5, 0, TAU); g.fill(); return s; }), []);
  const N = 16, off = t * N, fr = mod(off), base = Math.floor(off);
  const ny = Y0 + (NR * B) * (0.5 - 0.5 * Math.cos(TAU * off / 2));
  return (
    <AbsoluteFill style={{background: '#7a4c2c'}}>
      <Svg bg="#8a5a36"><defs><Lg id="wd" x2={1} s={[[0, '#c4925f'], [0.6, '#a06d40'], [1, '#74482a']]} /></defs><rect width={W} height={H} fill="url(#wd)" /><path d={times(40, (i) => { const y = i * 28 + r0() * 14; return `M0 ${f1(y)}C500 ${f1(y - r0() * 26)} 1200 ${f1(y + r0() * 26)} ${W} ${f1(y + r0() * 10)}`; }).join('')} stroke="#5d3719" strokeOpacity={0.3} strokeWidth={2.6} fill="none" /><rect y={Y0 - 10} width={W} height={NR * B + 44} fill="#3a200e" opacity={0.42} /></Svg>
      <Cv draw={(g) => {
        g.lineWidth = 3; for (let r = 0; r <= NR; r++) { g.strokeStyle = 'rgba(40,22,10,.4)'; g.beginPath(); g.moveTo(0, Y0 + r * B + 3); g.lineTo(W, Y0 + r * B + 3); g.stroke(); g.strokeStyle = '#efe4cc'; g.beginPath(); g.moveTo(0, Y0 + r * B); g.lineTo(W, Y0 + r * B); g.stroke(); }
        for (let k = 0; k < 48; k++) { const x = NX - (k + fr) * B; if (x < -B) break; const c = base - k; for (let r = 0; r < NR; r++) { const s = 40; g.drawImage(spr[pat(c, r)], x - s / 2, Y0 + (r + 0.5) * B - s / 2, s, s); } }
        const q = g.createLinearGradient(0, Y0, 0, Y0 + NR * B); q.addColorStop(0, 'rgba(255,248,225,.16)'); q.addColorStop(0.5, 'rgba(255,248,225,0)'); q.addColorStop(1, 'rgba(20,8,0,.22)'); g.fillStyle = q; g.fillRect(0, Y0, NX + 17, NR * B);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d={`M${NX + 8} ${Y0}V${f1(ny)}`} stroke="#f7efdc" strokeWidth={4} /><path d={`M${NX + 8} ${f1(ny + 150)}Q${NX + 40} ${f1(ny + 300)} 1760 ${f1(880 + 14 * wave(t, 2))}T1930 930`} stroke="#f7efdc" strokeWidth={4} fill="none" />
        <g transform={`translate(${NX + 8} ${f1(ny)})`}><path d="M4 -60L10 170L16 -60" fill="#2a1508" opacity={0.3} /><path d="M0 -74C5 -40 6 60 5 160Q0 172 -5 160C-6 60 -5 -40 0 -74Z" fill="#dfe3e8" /><path d="M-1.5 -50V130" stroke="#fff" strokeWidth={2} /><ellipse cy={150} rx={2} ry={8} fill="#6b7078" /></g>
        {/* mangkuk manik */}
        {[[1620, 930, 2], [1780, 900, 0]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={8} cy={12} rx={74} ry={70} fill="#2a1508" opacity={0.35} /><circle r={66} fill="#f3ead8" /><circle r={55} fill="#cdbf9f" />{times(26, (k) => { const q = mulberry32(k * 7 + i), a = q() * TAU, d = Math.sqrt(q()) * 43; return <circle key={k} cx={f1(d * Math.cos(a))} cy={f1(d * Math.sin(a))} r={10} fill={PAL[c]} stroke={lit(PAL[c], -0.35)} strokeWidth={2} />; })}</g>)}
        <Vig c="#1c0c03" o={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
