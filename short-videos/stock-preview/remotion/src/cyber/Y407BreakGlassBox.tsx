import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Tanah liat: kotak kecemasan pecah-kaca. Tukul berantai mengetuk, retak merebak, kaca pulih semula. */
const CR = (() => { const r = mulberry32(14); return Array.from({length: 11}, (_, i) => { let a = (i / 11) * TAU + r() * 0.3, x = 0, y = 0; const p = [[0, 0]]; for (let k = 0; k < 5; k++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * 46; y += Math.sin(a) * 46; p.push([x, y]); } return 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L'); }); })();
const DENT = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({x: r() * W, y: r() * H, a: r() * 180, s: 20 + r() * 46})); })();
const smooth = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y407BreakGlassBox: React.FC = () => {
  const t = (useT() + 0.46) % 1, HX = 1300, HY = 545;
  // tiga ketukan pada 0.2, 0.32, 0.44; pulih 0.72-0.92
  const hit = Math.max(pulse(t, 0.2, 0.018), pulse(t, 0.32, 0.018), pulse(t, 0.44, 0.02));
  const wind = pulse(t, 0.14, 0.035) + pulse(t, 0.265, 0.032) + pulse(t, 0.385, 0.034);
  const crack = (0.34 * smooth((t - 0.195) / 0.02) + 0.33 * smooth((t - 0.315) / 0.02) + 0.33 * smooth((t - 0.435) / 0.02)) * (1 - smooth((t - 0.72) / 0.2));
  const near = smooth((t - 0.05) / 0.08) * (1 - smooth((t - 0.5) / 0.12)), ang = 24 * (1 - near) + near * (6 + 34 * wind - 20 * hit), hx = 1655 - 200 * near, hy = 700 - 60 * near;
  const glow = smooth((t - 0.44) / 0.05) * (1 - smooth((t - 0.76) / 0.16)), sh = 5 * hit;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#8fd8c4'}}>
      <defs>
        <radialGradient id="wl" cx="0.35" cy="0.25" r="1"><stop offset="0" stopColor="#c4f2e2" /><stop offset="0.6" stopColor="#8fd8c4" /><stop offset="1" stopColor="#5fae9d" /></radialGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#ff7b66" /><stop offset="0.5" stopColor="#ea4438" /><stop offset="1" stopColor="#b52625" /></linearGradient>
        <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5c1a22" /><stop offset="1" stopColor="#8a2a30" /></linearGradient>
        <radialGradient id="yl" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#fff2a8" /><stop offset="0.5" stopColor="#ffcf3f" /><stop offset="1" stopColor="#d9931a" /></radialGradient>
        <radialGradient id="gw"><stop offset="0" stopColor="#fff3a6" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd23f" stopOpacity="0" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#1f5a50" stopOpacity="0.55" /><stop offset="0.7" stopColor="#1f5a50" stopOpacity="0.28" /><stop offset="1" stopColor="#1f5a50" stopOpacity="0" /></radialGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3c995" /><stop offset="0.5" stopColor="#d99b5c" /><stop offset="1" stopColor="#a86c37" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f6fb" /><stop offset="0.5" stopColor="#b9c2d4" /><stop offset="1" stopColor="#7c879e" /></linearGradient>
        <linearGradient id="gls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.3" stopColor="#dff8ff" stopOpacity="0.14" /><stop offset="0.6" stopColor="#dff8ff" stopOpacity="0.26" /><stop offset="1" stopColor="#dff8ff" stopOpacity="0.06" /></linearGradient>
        <clipPath id="win"><rect x={HX - 235} y={HY - 245} width={470} height={490} rx={46} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {DENT.map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`}><ellipse rx={d.s} ry={d.s * 0.3} fill="#5fae9d" opacity={0.18} /><ellipse cy={-4} rx={d.s} ry={d.s * 0.26} fill="#d9fbf0" opacity={0.2} /></g>)}
      <g transform={`translate(${sh * Math.sin(t * 900)} ${sh})`}>
        <rect x={HX - 370} y={HY - 330} width={820} height={820} rx={160} fill="url(#sd)" />
        <path d={`M${HX - 325} ${HY - 260}C${HX - 325} ${HY - 340} ${HX - 270} ${HY - 352} ${HX - 180} ${HY - 350}C${HX - 40} ${HY - 358} ${HX + 120} ${HY - 344} ${HX + 220} ${HY - 350}C${HX + 310} ${HY - 350} ${HX + 330} ${HY - 300} ${HX + 326} ${HY - 220}C${HX + 334} ${HY - 60} ${HX + 320} ${HY + 90} ${HX + 328} ${HY + 240}C${HX + 330} ${HY + 330} ${HX + 280} ${HY + 352} ${HX + 190} ${HY + 346}C${HX + 40} ${HY + 356} ${HX - 100} ${HY + 342} ${HX - 210} ${HY + 350}C${HX - 310} ${HY + 350} ${HX - 330} ${HY + 300} ${HX - 324} ${HY + 200}C${HX - 332} ${HY + 60} ${HX - 318} ${HY - 100} ${HX - 325} ${HY - 260}Z`} fill="url(#rd)" />
        <path d={`M${HX - 290} ${HY - 240}C${HX - 290} ${HY - 312} ${HX - 240} ${HY - 318} ${HX - 160} ${HY - 316}`} stroke="#ffc0b0" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} />
        <rect x={HX - 258} y={HY - 268} width={516} height={536} rx={62} fill="#a3211f" /><rect x={HX - 235} y={HY - 245} width={470} height={490} rx={46} fill="url(#in)" />
        <circle cx={HX} cy={HY + 10} r={290} fill="url(#gw)" opacity={0.15 + 0.85 * glow} clipPath="url(#win)" />
        {/* suis kilat tanah liat */}
        <g transform={`translate(${HX} ${HY + 14}) scale(${1 + 0.07 * glow * (0.5 + 0.5 * wave(t, 12))})`}>
          <circle r={150} cy={14} fill="#3c0d14" opacity={0.6} /><circle r={146} fill="#fff1dc" /><circle r={146} cy={6} fill="none" stroke="#d9b48c" strokeWidth={9} opacity={0.6} /><circle r={116} fill="url(#rd)" /><path d="M20 -92L-56 14H-8L-24 92L58 -20H8Z" fill="url(#yl)" stroke="#c97f12" strokeWidth={5} strokeLinejoin="round" /><path d="M12 -72L-34 0" stroke="#fffbe0" strokeWidth={9} strokeLinecap="round" />
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-7} y={-(196 + 16 * glow)} width={14} height={30} rx={7} fill="#ffcf3f" opacity={glow} transform={`rotate(${i * 30 + 60 * t})`} />)}
        </g>
        <rect x={HX - 235} y={HY - 245} width={470} height={490} rx={46} fill="url(#gls)" />
        <g clipPath="url(#win)"><path d={`M${HX - 260} ${HY + 60}L${HX + 40} ${HY - 260}H${HX + 130}L${HX - 260} ${HY + 160}Z`} fill="#fff" opacity={0.16} />
          <g transform={`translate(${HX + 110} ${HY - 10})`}>{CR.map((d, i) => <g key={i}><path d={d} stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round" strokeDasharray={`${238 * crack} 400`} /><path d={d} stroke="#9fd4e6" strokeWidth={3} fill="none" strokeDasharray={`${238 * crack} 400`} transform="translate(4 4)" /></g>)}
            {[60, 120, 180].map((q, i) => crack > 0.3 * (i + 1) - 0.02 && <circle key={q} r={q} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray={`${q * 0.5} ${q * 0.35}`} opacity={0.8} />)}</g></g>
        {[[-290, -312], [290, -312], [-290, 312], [290, 312]].map(([x, y], i) => <g key={i} transform={`translate(${HX + x} ${HY + y})`}><circle r={19} cy={3} fill="#7d1717" /><circle r={18} fill="url(#yl)" /><path d="M-9 0H9" stroke="#a86a10" strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 40 + 20})`} /></g>)}
      </g>
      {/* rantai */}
      {(() => { const ax = 1690, ay = 330, ex = hx + 42 * Math.sin((ang * Math.PI) / 180) * -1 + 60, ey = hy + 190, n = 12; return <g><circle cx={ax} cy={ay} r={24} fill="url(#yl)" />{Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n, x = ax + (ex - ax) * u + 90 * Math.sin(Math.PI * u), y = ay + (ey - ay) * u + 90 * Math.sin(Math.PI * u); return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 9 : 17} ry={24} fill="none" stroke={i % 2 ? '#8792a8' : '#dde3ee'} strokeWidth={9} transform={`rotate(${-20 + 40 * u} ${x} ${y})`} />; })}</g>; })()}
      {/* tukul */}
      <g transform={`translate(${hx + 70} ${hy + 190}) rotate(${ang})`}>
        <rect x={-18} y={-250} width={60} height={300} rx={30} fill="#1f5a50" opacity={0.25} transform="translate(26 26)" />
        <rect x={-27} y={-260} width={54} height={310} rx={27} fill="url(#wood)" /><path d="M-10 -210V20" stroke="#ffe3bd" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
        <path d="M-120 -302C-126 -254 -110 -240 -80 -242H74C104 -240 110 -256 104 -300C104 -326 92 -338 66 -336H-76C-104 -338 -118 -330 -120 -302Z" fill="url(#st)" /><path d="M-90 -318H60" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} /><path d="M-120 -302C-126 -254 -110 -240 -80 -242V-336C-104 -338 -118 -330 -120 -302Z" fill="#ff7b66" />
      </g>
      {hit > 0.1 && Array.from({length: 8}, (_, i) => <path key={i} d={`M${HX + 110} ${HY - 10}m${Math.cos(i * 0.785) * 60} ${Math.sin(i * 0.785) * 60}l${Math.cos(i * 0.785) * 60 * hit} ${Math.sin(i * 0.785) * 60 * hit}`} stroke="#fff6c8" strokeWidth={13} strokeLinecap="round" opacity={hit} />)}
    </svg>
  );
};
