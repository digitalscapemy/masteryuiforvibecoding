import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi berbintik: lubang pasir berbentuk corong di gurun menelan syiling; pasir mengalir ke pusat, syiling baharu masuk dari tepi. */
const r = mulberry32(168), CX = 900, CY = 720;
const RG = Array.from({length: 15}, (_, i) => i), DOT = Array.from({length: 900}, () => ({a: r() * TAU, p: r(), s: 1.4 + r() * 3, k: 1 + Math.floor(r() * 2), c: Math.floor(r() * 3)}));
const CO = Array.from({length: 12}, (_, i) => ({a: i * 2.399 + 0.4, p: i / 12, s: 0.85 + r() * 0.35, ro: r() * 360}));
const ST = Array.from({length: 1100}, () => { const y = 470 + r() ** 0.8 * 620; return {x: r() * W, y, s: 1.2 + r() * 2.8, c: r()}; }).filter((q) => ((q.x - CX) / 700) ** 2 + ((q.y - CY) / 300) ** 2 > 1);
const pit = (q: number) => ({rx: 700 * q, ry: 300 * q, y: CY + 150 * Math.max(0, 1 - q) ** 1.3});
const ANG = 24;
const lip = (q: number, w: number) => 'M' + Array.from({length: ANG * 3}, (_, i) => { const a = (i / (ANG * 3)) * TAU, p = pit(q), k = 1 + w * (0.02 * Math.sin(a * 5 + q * 9) + 0.014 * Math.sin(a * 11)); return `${(CX + p.rx * k * Math.cos(a)).toFixed(1)} ${(p.y + p.ry * k * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
export const W068AntlionPit: React.FC = () => {
  const t = useT(), f = (t * 6) % 1, fl = Math.floor(t * 6 + 1e-9);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#5b2c6b 0%, #b2475f 22%, #f08a4b 38%, #ffc26b 44%)'}}>
      <svg width={W} height={H}>
        <circle cx={1430} cy={330} r={120} fill="#ffe3a0" /><circle cx={1430} cy={330} r={150 + 6 * wave(t, 1)} fill="none" stroke="#ffe3a0" strokeWidth={6} opacity={0.5} />
        <path d="M0 470C240 380 420 400 620 452S1000 400 1220 440S1640 380 1920 450V700H0Z" fill="#8f3f5a" /><path d="M0 510C300 440 560 470 840 496S1420 450 1920 500V800H0Z" fill="#c9643f" /><path d="M0 540C400 500 900 520 1300 512S1760 520 1920 530V1090H0Z" fill="#eaa353" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-10 ${900 + i * 34}q240 ${-26 - i * 2} 480 0t480 0t480 0t480 0`} fill="none" stroke="#c97b39" strokeWidth={6} opacity={0.4} />)}
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y + (s.y < 560 ? 40 : 0)} r={s.s} fill={s.c > 0.6 ? '#fff0c4' : s.c > 0.25 ? '#b2602c' : '#7a3a4a'} opacity={0.55} />)}
        <path d={lip(1.06, 1)} fill="#ffd38a" /><path d={lip(1, 1)} fill="hsl(26 72% 60%)" />
        {RG.map((i) => { const q = 1 - (i + f) / 15; return q > 0.03 && <path key={i} d={lip(q, 1.4)} fill={`hsl(26 ${72 - (1 - q) * 22}% ${60 - (1 - q) * 44}%)`} stroke={(i - fl + 60) % 2 ? "#7a3a3a" : "#ffc77a"} strokeWidth={(i - fl + 60) % 2 ? 3 : 2} strokeOpacity={0.3 * Math.min(1, (1 - q) * 6)} />; })}
        <path d={`M${CX - 660} ${CY - 60}A700 300 0 0 1 ${CX + 660} ${CY - 60}A760 380 0 0 0 ${CX - 660} ${CY - 60}Z`} fill="#4b1f3f" opacity={0.28} />
        {DOT.map((d, i) => { const u = (t * d.k + d.p) % 1, q = (1 - u) ** 0.9, p = pit(q), a = d.a + u * 1.1; return <circle key={i} cx={CX + p.rx * Math.cos(a)} cy={p.y + p.ry * Math.sin(a)} r={d.s * (0.5 + 0.5 * q)} fill={['#fff0c4', '#8a3f33', '#ffd38a'][d.c]} opacity={Math.min(1, u * 8, q * 5) * 0.85} />; })}
        <ellipse cx={CX} cy={CY + 146} rx={58} ry={24} fill="#1c0a1c" />
        {CO.map((c, i) => { const u = (t + c.p) % 1, q = (1 - u) ** 0.85, p = pit(q * 1.12), a = c.a + u * 2.2, x = CX + p.rx * Math.cos(a), y = p.y + p.ry * Math.sin(a), s = c.s * (0.42 + 0.75 * q) * Math.min(1, u * 10) * Math.min(1, q * 7), wob = 12 * wave(t, 6, c.p); return {i, x, y, s, q, rot: c.ro + u * 200 + wob}; }).sort((a, b) => a.y - b.y).map((c) => <g key={c.i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}><ellipse cx={8} cy={16} rx={74} ry={38} fill="#5a2436" opacity={0.4} /><g transform={`rotate(${16 * Math.sin(c.rot * 0.05)})`}><path d="M-70 -4V12A70 38 0 0 0 70 12V-4Z" fill="#8f5010" /><ellipse cy={-4} rx={70} ry={38} fill="#ffcf4d" /><ellipse cy={-4} rx={52} ry={27} fill="none" stroke="#b9741a" strokeWidth={6} /><path d="M-22 -4L0 -18L22 -4L0 10Z" fill="#e29c2a" stroke="#b9741a" strokeWidth={4} /><path d="M-54 -14A60 32 0 0 1 -16 -34" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" fill="none" /></g><path d="M-78 22Q-40 6 0 24T78 20Q60 48 0 48T-78 22Z" fill="#c97b39" opacity={0.9 * (1 - c.q)} /></g>)}
        {[[180, 640, 1], [1690, 700, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#4b2a4a"><path d="M-16 0V-170a16 16 0 0 1 32 0V0ZM-60 -118a13 13 0 0 1 26 0v30h20v26h-24a22 22 0 0 1 -22 -22ZM34 -140a13 13 0 0 1 26 0v46a22 22 0 0 1 -22 22H14v-26h20Z" /><ellipse cy={4} rx={60} ry={9} opacity={0.4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
