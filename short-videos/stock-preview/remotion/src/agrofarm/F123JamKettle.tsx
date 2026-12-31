import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dapur desa buku cerita: jem beri menggelegak dalam periuk tembaga, senduk mengacau, wap berpilin. Ruang teks kanan atas. */
const CX = 640, CY = 560, RX = 330, RY = 88;
const BUB = (() => { const r = mulberry32(4); return Array.from({length: 34}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.82; return {x: Math.cos(a) * d * (RX - 30), y: Math.sin(a) * d * (RY - 14), p: r(), k: 2 + Math.floor(r() * 3), s: 9 + r() * 19}; }).sort((a, b) => a.y - b.y); })();
const Jar: React.FC<{x: number; y: number; s: number; c: string; c2: string; lid: string}> = ({x, y, s, c, c2, lid}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={6} cy={2} rx={66} ry={9} fill="#5b2f1c" opacity={0.35} /><path d="M-54 -112C-58 -100 -60 -92 -60 -80V-14C-60 -4 -54 0 -46 0H46C54 0 60 -4 60 -14V-80C60 -92 58 -100 54 -112Z" fill={c} /><path d="M10 -112H54C58 -100 60 -92 60 -80V-14C60 -4 54 0 46 0H10C30 -30 30 -80 10 -112Z" fill={c2} opacity={0.7} />{[[-30, -30], [-8, -58], [22, -34], [-26, -82], [28, -80], [2, -16]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10} fill={c2} opacity={0.6} />)}<path d="M-46 -90V-22" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d="M-64 -112C-70 -128 -50 -132 0 -132C50 -132 70 -128 64 -112C76 -94 52 -100 40 -94C26 -102 14 -92 0 -98C-14 -92 -26 -102 -40 -94C-52 -100 -76 -94 -64 -112Z" fill={lid} /><path d="M-60 -113H60" stroke="#f7ead0" strokeWidth={6} /><path d="M-40 -126V-98M-14 -130V-96M14 -130V-96M40 -126V-98" stroke="#fff" strokeWidth={5} opacity={0.35} /></g>
);
const Flame: React.FC<{x: number; t: number; p: number; s: number}> = ({x, t, p, s}) => { const h = s * (1 + 0.24 * wave(t, 6, p) + 0.14 * wave(t, 9, p * 2)), k = wave(t, 5, p) * 7; return <g transform={`translate(${x} 934)`}><path d={`M-19 0C-28 -${h * 0.4} ${-8 + k} -${h * 0.6} ${k} -${h}C${12 + k} -${h * 0.6} 28 -${h * 0.4} 19 0Z`} fill="#f2822c" /><path d={`M-11 0C-15 -${h * 0.26} ${-4 + k * 0.6} -${h * 0.4} ${k * 0.6} -${h * 0.62}C${6 + k * 0.6} -${h * 0.4} 15 -${h * 0.26} 11 0Z`} fill="#ffd45e" /></g>; };

export const F123JamKettle: React.FC = () => {
  const t = useT(), sa = t * TAU * 2, sx = CX + Math.cos(sa) * 150, sy = CY + Math.sin(sa) * 34, hx = CX + 170 + Math.cos(sa) * 88, hy = 190 + Math.sin(sa) * 16;
  const steam = (x: number, p: number, k: number, w: number) => Array.from({length: 9}, (_, i) => { const u = (i / 9 + p + t * k) % 1, y = 510 - u * 470, a = Math.sin(TAU * (u * 1.4 - t * k + p)) * (20 + u * 62); return <circle key={`${x}-${i}`} cx={x + a} cy={y} r={w * (0.4 + u * 1.1)} fill="#fff8ea" opacity={0.2 * Math.sin(Math.PI * u)} />; });
  const r = mulberry32(2);
  const front = Math.sin(sa) > 0;
  return (
    <AbsoluteFill style={{background: '#f1d3a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8e3b8" /><stop offset="1" stopColor="#e6b981" /></linearGradient>
          <linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a3d1e" /><stop offset="0.16" stopColor="#e08a52" /><stop offset="0.3" stopColor="#ffc896" /><stop offset="0.46" stopColor="#cc6c38" /><stop offset="0.8" stopColor="#99441f" /><stop offset="1" stopColor="#5e2712" /></linearGradient>
          <radialGradient id="jm" cx="0.42" cy="0.35" r="0.7"><stop offset="0" stopColor="#d42a4c" /><stop offset="0.6" stopColor="#a11336" /><stop offset="1" stopColor="#6d0a26" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0ac6c" /><stop offset="1" stopColor="#a56a34" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ff9b3a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9b3a" stopOpacity="0" /></radialGradient>
          <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d4" stopOpacity="0.5" /><stop offset="1" stopColor="#fff6d4" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 130}, (_, i) => <path key={i} d={`M${r() * W} ${r() * 860}q${14 + r() * 20} ${r() * 8 - 4} ${30 + r() * 40} 0`} stroke={r() > 0.5 ? '#fff3d2' : '#c98f55'} strokeWidth={3} opacity={0.22} strokeLinecap="round" fill="none" />)}
        {/* tingkap kiri */}
        <g transform="translate(60 70)"><rect width={270} height={330} rx={12} fill="#a9683a" /><rect x={18} y={18} width={234} height={294} fill="#bfe3e6" /><path d="M18 230C70 190 120 210 160 200C200 190 230 206 252 196V312H18Z" fill="#8fbf6c" /><circle cx={190} cy={90} r={34} fill="#fff2b8" /><path d="M135 18V312M18 160H252" stroke="#a9683a" strokeWidth={13} /><path d={`M18 18H252C${244 + wave(t, 1) * 5} 60 ${250} 90 238 120C214 74 170 60 135 58C100 60 56 74 32 120C20 90 ${26 + wave(t, 1) * 5} 60 18 18Z`} fill="#d9534a" /><path d="M32 112C56 68 100 54 135 52C170 54 214 68 238 112" stroke="#f9e6c6" strokeWidth={6} fill="none" strokeDasharray="4 14" strokeLinecap="round" /></g>
        <path d="M60 400L330 400L900 1080H260Z" fill="url(#rg)" opacity={0.5} />
        {/* rak balang */}
        <rect x={1150} y={730} width={700} height={24} rx={5} fill="#b87540" /><rect x={1150} y={748} width={700} height={8} fill="#7f4a24" />{[1210, 1770].map((x) => <path key={x} d={`M${x} 756v50q0 -26 34 -50Z`} fill="#8f5630" />)}
        <Jar x={1240} y={730} s={1.15} c="#c2233f" c2="#7d1029" lid="#d9534a" /><Jar x={1420} y={730} s={1} c="#f0942c" c2="#c0620f" lid="#5f9a78" /><Jar x={1580} y={730} s={1.22} c="#5a2f78" c2="#351650" lid="#e8b54a" /><Jar x={1752} y={730} s={1.02} c="#d8455f" c2="#94182f" lid="#6b8fb5" />
        {/* dapur */}
        <rect y={930} width={W} height={150} fill="#7a4a34" /><rect y={926} width={W} height={26} fill="#a7694a" /><rect y={926} width={W} height={7} fill="#d6956c" />{[260, 700, 1140, 1580].map((x) => <rect key={x} x={x - 190} y={976} width={380} height={120} rx={14} fill="none" stroke="#54301f" strokeWidth={6} />)}
        <ellipse cx={CX} cy={920} rx={470} ry={110} fill="url(#gw)" opacity={0.8 + 0.2 * wave(t, 6)} />
        {[-190, -126, -62, 0, 62, 126, 190].map((x, i) => <Flame key={x} x={CX + x} t={t} p={i * 0.31} s={64 - Math.abs(x) * 0.08} />)}
        {[-260, 260].map((x) => <path key={x} d={`M${CX + x - 12} 930L${CX + x * 0.86 - 12} 866h24L${CX + x + 12} 930Z`} fill="#33231f" />)}<rect x={CX - 280} y={862} width={560} height={13} rx={6} fill="#33231f" />
        {/* periuk */}
        {[-1, 1].map((q) => <path key={q} d={`M${CX + q * 324} 620C${CX + q * 440} 600 ${CX + q * 440} 716 ${CX + q * 316} 706`} stroke="#5e2712" strokeWidth={27} fill="none" strokeLinecap="round" />)}{[-1, 1].map((q) => <path key={q} d={`M${CX + q * 324} 618C${CX + q * 434} 602 ${CX + q * 434} 708 ${CX + q * 316} 700`} stroke="#d98350" strokeWidth={13} fill="none" strokeLinecap="round" />)}
        <path d={`M${CX - RX} ${CY}C${CX - RX} 740 ${CX - RX + 24} 862 ${CX - 200} 868H${CX + 200}C${CX + RX - 24} 862 ${CX + RX} 740 ${CX + RX} ${CY}Z`} fill="url(#cp)" />
        {Array.from({length: 40}, (_, i) => <ellipse key={i} cx={CX - 290 + (i % 10) * 64 + (Math.floor(i / 10) % 2) * 32} cy={690 + Math.floor(i / 10) * 46} rx={22} ry={15} fill="#ffd9b0" opacity={0.12} />)}
        <ellipse cx={CX} cy={CY} rx={RX + 10} ry={RY + 8} fill="#f0a873" /><ellipse cx={CX} cy={CY + 3} rx={RX - 4} ry={RY - 3} fill="#5e2712" /><ellipse cx={CX} cy={CY + 10} rx={RX - 14} ry={RY - 11} fill="url(#jm)" />
        {/* pusaran mengikut senduk */}
        {[0, 1, 2].map((i) => { const a = sa - 0.5 - i * 0.35; return <path key={i} d={'M' + Array.from({length: 22}, (_, k) => { const q = a - k * 0.075, m = 150 + i * 46 - k * 1.5; return `${CX + Math.cos(q) * m} ${CY + 10 + Math.sin(q) * m * 0.235}`; }).join('L')} stroke="#ff8fa0" strokeWidth={8 - i * 2} fill="none" strokeLinecap="round" opacity={0.5} />; })}
        {BUB.map((b, i) => { const u = (b.p + t * b.k) % 1, s = u < 0.85 ? b.s * Math.sin((u / 0.85) * Math.PI * 0.5) : 0, pop = u >= 0.85 ? (u - 0.85) / 0.15 : 0; return <g key={i} transform={`translate(${CX + b.x} ${CY + 10 + b.y})`}>{s > 0.5 ? <g><ellipse rx={s} ry={s * 0.36} fill="#6d0a26" opacity={0.6} /><path d={`M${-s} 0A${s} ${s * 0.9} 0 0 1 ${s} 0A${s} ${s * 0.32} 0 0 1 ${-s} 0Z`} fill="#c21c40" /><ellipse cx={-s * 0.34} cy={-s * 0.44} rx={s * 0.24} ry={s * 0.15} fill="#ffd3d8" /></g> : <ellipse rx={b.s * (1 + pop * 0.6)} ry={b.s * 0.36 * (1 + pop * 0.6)} fill="none" stroke="#ff9fae" strokeWidth={3 * (1 - pop)} />}</g>; })}
        {[[-190, 14, 0.9], [130, -34, 0.8], [210, 24, 1], [-60, 44, 0.9], [-110, -36, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${CX + x + wave(t, 2, i * 0.2) * 9} ${CY + 6 + y + wave(t, 3, i * 0.3) * 3}) scale(${s})`}>{i % 2 ? <g><path d="M-26 0C-28 -22 -10 -28 0 -22C12 -28 28 -20 26 0C16 8 -16 8 -26 0Z" fill="#e8334a" /><path d="M-10 -8l2 3M4 -14l2 3M12 -5l2 3" stroke="#ffd58a" strokeWidth={3} strokeLinecap="round" /></g> : <g><path d="M-20 2A20 19 0 0 1 20 2A20 7 0 0 1 -20 2Z" fill="#3a2a6e" /><ellipse cx={-6} cy={-9} rx={5} ry={3} fill="#c9c3f0" /></g>}</g>)}
        {/* senduk */}
        <path d={`M${sx} ${sy + 8}L${hx} ${hy}`} stroke="#7d4a22" strokeWidth={31} strokeLinecap="round" /><path d={`M${sx} ${sy + 8}L${hx} ${hy}`} stroke="url(#wd)" strokeWidth={23} strokeLinecap="round" /><path d={`M${sx - 5} ${sy}L${hx - 5} ${hy}`} stroke="#f6d3a0" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={sx} cy={sy + 16} rx={44} ry={15} fill="#a11336" /><path d={`M${sx - 42} ${sy + 14}A44 14 0 0 0 ${sx + 42} ${sy + 14}`} stroke="#ff8fa0" strokeWidth={5} fill="none" opacity={front ? 0.9 : 0.5} />
        <path d={`M${CX - RX - 10} ${CY}A${RX + 10} ${RY + 8} 0 0 0 ${CX + RX + 10} ${CY}L${CX + RX - 6} ${CY + 3}A${RX - 6} ${RY - 4} 0 0 1 ${CX - RX + 6} ${CY + 3}Z`} fill="#f4b383" />
        {steam(CX - 130, 0, 1, 40)}{steam(CX + 40, 0.37, 1, 48)}{steam(CX + 190, 0.7, 1, 36)}
        {/* beri di meja */}
        {[[1190, 916, '#d8334a'], [1240, 922, '#3a2a6e'], [1284, 914, '#d8334a'], [1330, 922, '#3a2a6e'], [130, 920, '#d8334a'], [180, 916, '#3a2a6e']].map(([x, y, c], i) => <g key={i}><ellipse cx={(x as number) + 4} cy={(y as number) + 22} rx={28} ry={6} fill="#4b2516" opacity={0.4} /><circle cx={x as number} cy={y as number} r={23} fill={c as string} /><ellipse cx={(x as number) - 8} cy={(y as number) - 9} rx={7} ry={4} fill="#fff" opacity={0.6} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
