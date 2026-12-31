import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Chiaroscuro: ayak kayu bergegar, tirai tepung turun atas bukit putih, cahaya sisi dari kanan. */
const CX = 1230, CY = 330, RX = 350, RY = 74, GY = 930;
const PT = (() => { const r = mulberry32(90); return Array.from({length: 4200}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q, z: Math.sin(a) * q, p: r(), k: 2 + Math.floor(r() * 3), s: 0.8 + r() ** 3 * 2.6, d: (r() - 0.5), w: r()}; }); })();
const mound = (x: number) => { const d = (x - CX) / 430; return GY - 236 * Math.exp(-(Math.abs(d) ** 1.9) * 2.1) * (1 + 0.02 * Math.sin(x / 23) + 0.012 * Math.sin(x / 9)); };
const M = (() => { let d = `M620 ${GY}`; for (let x = 620; x <= 1840; x += 8) d += `L${x} ${mound(x).toFixed(1)}`; return d + `Q${CX} ${GY + 120} 620 ${GY}Z`; })();
const Ear: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0L-330 26" stroke="#6b4a1c" strokeWidth={7} strokeLinecap="round" /><path d="M0 -2L-330 23" stroke="#d9a650" strokeWidth={2.4} />{Array.from({length: 9}, (_, i) => [-1, 1].map((d) => <g key={i + '-' + d} transform={`translate(${i * 24} ${d * 5}) rotate(${d * 24})`}><path d="M0 0C8 -14 34 -14 46 0C34 11 8 11 0 0Z" fill={d < 0 ? '#e9b95c' : '#8a5a20'} /><path d="M6 -3C16 -9 30 -8 38 -3" stroke="#fff0bd" strokeWidth={2.4} fill="none" opacity={d < 0 ? 0.9 : 0.3} /><path d="M44 0L120 0" stroke="#c9963f" strokeWidth={1.6} opacity={0.7} /></g>))}</g>;

export const F228FlourSieve: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), sx = Math.sin(TAU * t * 14) * 15, tilt = Math.sin(TAU * t * 14 + 0.7) * 1.4;
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H);
    for (const p of PT) {
      const u = (t * p.k * 1 + p.p) % 1, pw = 0.72 + 0.28 * Math.sin(TAU * (t * 14 - u * 2.4 + p.x * 0.4)), x0 = CX + sx * (1 - u) + p.x * RX * 0.86, top = CY + 40 + p.z * RY * 0.8, x = x0 + p.d * 60 * u * u + Math.sin(TAU * (t * 2 + p.w + u)) * 14 * u, end = Math.min(GY + 40, mound(x) + Math.max(0, p.z) * 50), y = top + (end - top) * (0.35 * u + 0.65 * u * u);
      const lit = 0.35 + 0.65 * Math.max(0, Math.min(1, (x - (CX - RX)) / (RX * 1.7))), a = Math.min(1, u * 9) * Math.min(1, (1 - u) * 7) * pw * lit * (p.z > 0 ? 0.95 : 0.6);
      g.fillStyle = `rgba(255,${(243 - 20 * (1 - lit)) | 0},${(222 - 46 * (1 - lit)) | 0},${a})`; const r = p.s; if (r < 1.9) g.fillRect(x - r, y - r * (1 + u * 2), r * 1.6, r * (2 + u * 4)); else { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    }
    // debu naik dari bukit
    for (let i = 0; i < 160; i++) { const r = mulberry32(i + 5000), u = (t * (1 + (i % 2)) + r()) % 1, x = CX + (r() * 2 - 1) * 460 + (r() - 0.4) * 260 * u, y = 850 - u * (120 + r() * 420), q = 1 + r() * 2.2; g.fillStyle = `rgba(255,236,204,${Math.sin(Math.PI * u) * 0.5 * r()})`; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
  }, [t, sx]);
  return (
    <AbsoluteFill style={{background: '#0a0706'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="bg" cx="0.72" cy="0.36" r="0.72"><stop offset="0" stopColor="#4a3524" /><stop offset="0.5" stopColor="#1f1510" /><stop offset="1" stopColor="#080504" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120c08" /><stop offset="0.65" stopColor="#5a3c22" /><stop offset="1" stopColor="#7a5230" /></linearGradient>
          <linearGradient id="md" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0" stopColor="#3b2c20" /><stop offset="0.4" stopColor="#a08a6c" /><stop offset="0.62" stopColor="#fff6e0" /><stop offset="1" stopColor="#e9d3ac" /></linearGradient>
          <linearGradient id="beam" x1="1" y1="0" x2="0" y2="0.7"><stop offset="0" stopColor="#ffe3b0" stopOpacity="0.3" /><stop offset="1" stopColor="#ffe3b0" stopOpacity="0" /></linearGradient>
          <radialGradient id="fog"><stop offset="0" stopColor="#ffeed0" stopOpacity="0.34" /><stop offset="1" stopColor="#ffeed0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M1940 -40L1940 420L760 1000L560 760Z" fill="url(#beam)" opacity={0.9 + 0.1 * wave(t, 2)} />
        <rect y={860} width={W} height={220} fill="url(#tb)" />{Array.from({length: 18}, (_, i) => { const r = mulberry32(i + 8), y = 868 + i * 12; return <path key={i} d={`M0 ${y}C500 ${y + r() * 14 - 7} 1300 ${y + r() * 14 - 7} 1920 ${y}`} stroke={i % 2 ? '#0c0705' : '#a8763f'} strokeWidth={1 + r() * 2} fill="none" opacity={0.3} />; })}<path d="M0 861H1920" stroke="#d9a868" strokeWidth={2} opacity={0.35} />
        <Ear x={420} y={960} r={6} s={1.05} /><Ear x={470} y={1010} r={-9} s={1} /><Ear x={380} y={1030} r={-2} s={0.9} />
        <path d={`M480 ${GY + 44}C760 ${GY + 10} 1000 ${GY - 60} ${CX} ${GY - 40}C1500 ${GY - 40} 1700 ${GY + 10} 1880 ${GY + 50}C1700 ${GY + 90} 760 ${GY + 96} 480 ${GY + 44}Z`} fill="#c7ad86" opacity={0.6} />
        <path d={M} fill="url(#md)" />{Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 60), x = 860 + r() * 760, y = mound(x) + 16 + r() * 150; return y < GY + 40 ? <path key={i} d={`M${x} ${y}q${10 + r() * 20} ${-5} ${26 + r() * 40} ${4 + r() * 6}`} stroke={x > CX ? '#fffdf2' : '#5b4633'} strokeWidth={3} opacity={0.3} fill="none" strokeLinecap="round" /> : null; })}
        <ellipse cx={CX} cy={690} rx={470} ry={330} fill="url(#fog)" opacity={0.85 + 0.15 * wave(t, 3)} />
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a180c" /><stop offset="0.45" stopColor="#7a4c26" /><stop offset="0.82" stopColor="#f0b870" /><stop offset="1" stopColor="#c88a48" /></linearGradient>
          <pattern id="mesh" width="11" height="6" patternUnits="userSpaceOnUse"><path d="M0 0H11M0 0V6" stroke="#cbb894" strokeWidth={1.1} opacity={0.7} /></pattern>
          <radialGradient id="pile" cx="0.62" cy="0.3" r="0.7"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#e6d3b0" /><stop offset="1" stopColor="#7a6448" /></radialGradient>
        </defs>
        <g transform={`translate(${CX + sx} ${CY}) rotate(${tilt})`}>
          <path d={`M${-RX} -86V24A${RX} ${RY} 0 0 0 ${RX} 24V-86A${RX} ${RY} 0 0 1 ${-RX} -86Z`} fill="none" />
          <ellipse cy={-86} rx={RX} ry={RY} fill="#1c110a" /><path d={`M${-RX} -86A${RX} ${RY} 0 0 1 ${RX} -86V-40A${RX} ${RY} 0 0 0 ${-RX} -40Z`} fill="#4a2e18" />
          <ellipse cy={-40} rx={RX - 12} ry={RY - 6} fill="url(#mesh)" /><path d={`M${-RX * 0.76} -44C${-RX * 0.5} -96 ${-RX * 0.1} -122 40 -118C${RX * 0.4} -112 ${RX * 0.6} -76 ${RX * 0.78} -42C${RX * 0.4} -4 ${-RX * 0.4} -2 ${-RX * 0.76} -44Z`} fill="url(#pile)" />
          <path d={`M${-RX} -86V24A${RX} ${RY} 0 0 0 ${RX} 24V-86A${RX} ${RY} 0 0 1 ${-RX} -86Z`} fill="url(#rim)" /><path d={`M${-RX} -86A${RX} ${RY} 0 0 0 ${RX} -86`} stroke="#ffdca6" strokeWidth={5} fill="none" opacity={0.75} /><path d={`M${-RX} -20A${RX} ${RY} 0 0 0 ${RX} -20M${-RX} 10A${RX} ${RY} 0 0 0 ${RX} 10`} stroke="#2a180c" strokeWidth={3} fill="none" opacity={0.6} />
          {[-0.8, -0.35, 0.15, 0.6, 0.9].map((q, i) => <circle key={i} cx={RX * q} cy={-6 + Math.sqrt(1 - q * q) * RY - 14} r={5} fill="#d9b478" />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
