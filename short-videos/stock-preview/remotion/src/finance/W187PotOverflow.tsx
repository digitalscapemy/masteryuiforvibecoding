import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: periuk tembaga mendidih melimpahkan buih dan syiling, tudung bergegar di atas; dapur hijau pudina. */
const r = mulberry32(31), X = 1000, TY = 470;
const FO = Array.from({length: 30}, (_, i) => ({x: -330 + (i / 29) * 660 + (r() - 0.5) * 20, y: (r() - 0.5) * 46, s: 40 + r() * 34, p: r(), k: 2 + Math.floor(r() * 3)})), CO = Array.from({length: 13}, (_, i) => ({p: i / 13, vx: (r() - 0.5) * 1100, h: 170 + r() * 190, a: r() * 360, w: r() > 0.5 ? 1 : -1, s: 0.85 + r() * 0.35}));
const DR = [{x: -300, l: 250, p: 0}, {x: -196, l: 120, p: 0.4}, {x: 226, l: 190, p: 0.7}, {x: 316, l: 300, p: 0.25}], DN = Array.from({length: 26}, () => ({x: r() * W, y: r() * 800, s: 26 + r() * 60, a: r() * 180}));
const Coin: React.FC<{s: number; f: number}> = ({s, f}) => <g transform={`scale(${s} ${s * (0.35 + 0.65 * Math.abs(f))})`}><ellipse cy={13} rx={50} ry={50} fill="#9a5a10" /><circle r={50} fill="#f7bd3e" /><circle r={34} fill="none" stroke="#c98418" strokeWidth={8} /><path d="M-30 -24C-20 -36 -8 -40 4 -40" stroke="#fff0b4" strokeWidth={9} fill="none" strokeLinecap="round" /><circle r={12} fill="#c98418" /></g>;

export const W187PotOverflow: React.FC = () => {
  const t = useT(), lid = Math.abs(wave(t, 9)) * 26 + 34, la = wave(t, 9, 0.12) * 6 - 5;
  return (
    <AbsoluteFill style={{background: '#a9dcc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".35" r=".85"><stop offset="0" stopColor="#d0f0e0" /><stop offset=".6" stopColor="#a4d9c2" /><stop offset="1" stopColor="#6fb59a" /></radialGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a34e22" /><stop offset=".22" stopColor="#f2a274" /><stop offset=".5" stopColor="#d87a46" /><stop offset="1" stopColor="#8a3c18" /></linearGradient><radialGradient id="fm" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#fdf3e0" /><stop offset="1" stopColor="#e3cfae" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{DN.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.s} ry={d.s * 0.45} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill={i % 2 ? '#fff' : '#4f9a7c'} opacity={0.09} />)}
        {/* rak + balang */}
        <rect x={60} y={420} width={430} height={26} rx={12} fill="#c98a56" /><rect x={60} y={438} width={430} height={12} rx={6} fill="#9a6234" />{[[140, 120, '#f0b04a'], [270, 160, '#e8745c'], [396, 100, '#6fa3d6']].map(([x, h, c], i) => <g key={i}><rect x={(x as number) - 48} y={420 - (h as number)} width={96} height={h as number} rx={22} fill={c as string} /><rect x={(x as number) - 36} y={432 - (h as number)} width={14} height={(h as number) - 34} rx={7} fill="#fff" opacity={0.45} /><rect x={(x as number) - 40} y={402 - (h as number)} width={80} height={26} rx={11} fill="#9a6234" /></g>)}
        <path d="M0 900C500 884 1400 886 1920 902V1080H0Z" fill="#f6e3c8" /><path d="M0 902C500 886 1400 888 1920 904" stroke="#fff6e4" strokeWidth={11} fill="none" />
        <rect x={X - 420} y={884} width={840} height={62} rx={26} fill="#4a4f5c" /><rect x={X - 400} y={878} width={800} height={24} rx={12} fill="#6b7180" />{Array.from({length: 13}, (_, i) => { const h = 52 + 15 * wave(t, 7 + (i % 3), i * 0.29); return <path key={i} transform={`translate(${X - 260 + i * 43.3} 884)`} d={`M-20 0C-28 ${-h * 0.5} -7 ${-h * 0.6} 0 ${-h}C7 ${-h * 0.6} 28 ${-h * 0.5} 20 0Z`} fill={i % 2 ? '#4f8df0' : '#7fb4ff'} />; })}
        <ellipse cx={X} cy={960} rx={500} ry={24} fill="#a88a5c" opacity={0.4} />
        {/* periuk */}
        {[-1, 1].map((d) => <path key={d} d={`M${X + d * 350} 560C${X + d * 470} 540 ${X + d * 470} 680 ${X + d * 344} 664`} stroke="#5a3a2a" strokeWidth={44} fill="none" strokeLinecap="round" />)}{[-1, 1].map((d) => <path key={d} d={`M${X + d * 356} 552C${X + d * 456} 540 ${X + d * 462} 640 ${X + d * 396} 654`} stroke="#8a614a" strokeWidth={13} fill="none" strokeLinecap="round" />)}
        <ellipse cx={X} cy={TY} rx={372} ry={62} fill="#6e2d10" />
        {/* syiling belakang */}
        {CO.map((c, i) => { const u = (t * 3 + c.p) % 1; if (u > 0.42) return null; return <g key={i} transform={`translate(${X + c.vx * 0.5 * u} ${TY + 20 - c.h * 4 * u * (1 - u)}) rotate(${c.a + u * 200 * c.w}) scale(${Math.min(1, u * 8)})`}><Coin s={c.s} f={Math.cos(u * 10 + c.a)} /></g>; })}
        <path d={`M${X - 364} ${TY}C${X - 372} 640 ${X - 366} 780 ${X - 340} 840Q${X - 322} 880 ${X - 270} 880H${X + 270}Q${X + 322} 880 ${X + 340} 840C${X + 366} 780 ${X + 372} 640 ${X + 364} ${TY}C${X + 200} ${TY + 84} ${X - 200} ${TY + 84} ${X - 364} ${TY}Z`} fill="url(#cp)" /><path d={`M${X - 366} ${TY + 100}C${X - 200} ${TY + 178} ${X + 200} ${TY + 178} ${X + 366} ${TY + 100}`} stroke="#8a3c18" strokeWidth={13} fill="none" opacity={0.6} /><path d={`M${X - 290} 640C${X - 292} 720 ${X - 286} 780 ${X - 270} 822`} stroke="#ffd2b4" strokeWidth={27} fill="none" strokeLinecap="round" opacity={0.75} />
        {[[-120, 760], [40, 720], [190, 780]].map(([x, y], i) => <path key={i} d={`M${X + x} ${y}q30 14 62 0`} stroke="#8a3c18" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4} />)}
        {/* limpahan buih */}
        {DR.map((d, i) => { const g = 1 + 0.12 * wave(t, 2, d.p), l = d.l * g; return <g key={i}><path d={`M${X + d.x - 38} ${TY + 10}C${X + d.x - 40} ${TY + l * 0.6} ${X + d.x - 44} ${TY + l * 0.8} ${X + d.x - 34} ${TY + l}C${X + d.x - 24} ${TY + l + 44} ${X + d.x + 26} ${TY + l + 44} ${X + d.x + 36} ${TY + l}C${X + d.x + 44} ${TY + l * 0.8} ${X + d.x + 40} ${TY + l * 0.6} ${X + d.x + 38} ${TY + 10}Z`} fill="#fdf3e0" /><path d={`M${X + d.x - 20} ${TY + 50}V${TY + l - 10}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />{(() => { const u = (t * 3 + d.p) % 1; return <ellipse cx={X + d.x + 8} cy={TY + 60 + u * (l - 40)} rx={26} ry={13} fill="#f7bd3e" stroke="#c98418" strokeWidth={6} opacity={Math.sin(Math.PI * u) > 0.15 ? 1 : 0} />; })()}</g>; })}
        {FO.map((f, i) => { const k = 0.82 + 0.26 * wave(t, f.k, f.p); return <g key={i} transform={`translate(${X + f.x} ${TY + f.y - 12 - 14 * wave(t, f.k, f.p + 0.2)}) scale(${k})`}><circle r={f.s} fill="url(#fm)" /><path d={`M${-f.s * 0.5} ${-f.s * 0.35}A${f.s * 0.66} ${f.s * 0.66} 0 0 1 ${-f.s * 0.05} ${-f.s * 0.64}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
        {/* syiling melompat ke hadapan */}
        {CO.map((c, i) => { const u = (t * 3 + c.p) % 1; if (u <= 0.42) return null; const y = TY + 20 - c.h * 4 * u * (1 - u) + Math.max(0, u - 0.5) ** 2 * 1700, x = X + c.vx * (0.5 * 0.42 + (u - 0.42) * 1.1); return <g key={i} transform={`translate(${x} ${Math.min(y, 1200)}) rotate(${c.a + u * 200 * c.w})`}><Coin s={c.s} f={Math.cos(u * 10 + c.a)} /></g>; })}
        {/* tudung */}
        <g transform={`translate(${X + 6} ${TY - 62 - lid}) rotate(${la})`}><path d="M-350 26C-330 -84 -180 -130 0 -130S330 -84 350 26C200 66 -200 66 -350 26Z" fill="url(#cp)" /><path d="M-350 26C-200 66 200 66 350 26C340 58 200 84 0 84S-340 58 -350 26Z" fill="#8a3c18" /><path d="M-280 -14C-250 -66 -170 -90 -90 -98" stroke="#ffd2b4" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.8} /><rect x={-22} y={-170} width={44} height={48} rx={14} fill="#5a3a2a" /><ellipse cy={-184} rx={56} ry={30} fill="#5a3a2a" /><ellipse cx={-14} cy={-194} rx={22} ry={8} fill="#a07a62" /></g>
        {[-300, -120, 130, 310].map((x, i) => { const u = (t * 3 + i * 0.27) % 1; return <ellipse key={i} cx={X + x + (x > 0 ? 1 : -1) * u * 90} cy={330 - u * 230} rx={40 + u * 50} ry={30 + u * 40} fill="#fff" opacity={0.55 * Math.sin(Math.PI * u)} />; })}<circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
