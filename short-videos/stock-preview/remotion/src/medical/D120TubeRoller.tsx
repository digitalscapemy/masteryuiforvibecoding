import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Penggelek tiub sampel darah: tiub berpusing atas batang berputar dan pelantar menjongket, darah mengalir ke kiri kanan. */
const CAP = [['#7b57c9', '#a98bea'], ['#e5517a', '#ff94ae'], ['#2f9fb5', '#7fd6e2'], ['#f0a43a', '#ffd085'], ['#4caf7d', '#94dcb4']];
export const D120TubeRoller: React.FC = () => {
  const t = useT(), tilt = wave(t, 3) * 5.2, tr = (tilt * Math.PI) / 180;
  const tube = (i: number) => {
    const y = -44 - i * 104, s = 1 - i * 0.055, L = 830 * s, h = 80 * s, x0 = -L / 2 + (i % 2) * 34, c = CAP[i], sl = Math.tan(tr) * 1.0, fill = 0.56;
    // permukaan darah kekal mendatar: dalam ruang tiub yang condong, garis permukaan bercondong -tilt
    const w = L - 120, my = h * (0.5 - fill), k = Math.max(-1, Math.min(1, -sl * 3.4 + 0.12 * Math.sin(TAU * (6 * t + i * 0.2)))), xl = x0 + 8, xr = x0 + w;
    const yl = my + k * h * 0.42 * -1, yr = my + k * h * 0.42, surf = Array.from({length: 25}, (_, q) => { const u = q / 24; return `${xl + (xr - xl) * u} ${Math.max(-h / 2, Math.min(h / 2, yl + (yr - yl) * u + 2.6 * Math.sin(u * 14 + TAU * 6 * t + i)))}`; });
    return (
      <g key={i} transform={`translate(0 ${y})`}>
        <clipPath id={`t${i}`}><path d={`M${xr} ${-h / 2 + 6}H${xl + h / 2 - 6}A${h / 2 - 6} ${h / 2 - 6} 0 0 0 ${xl + h / 2 - 6} ${h / 2 - 6}H${xr}Z`} /></clipPath>
        <path d={`M${xr + 8} ${-h / 2}H${xl + h / 2 - 4}A${h / 2} ${h / 2} 0 0 0 ${xl + h / 2 - 4} ${h / 2}H${xr + 8}Z`} fill="#ffffff" fillOpacity={0.75} stroke="#b9b3dc" strokeWidth={4} />
        <g clipPath={`url(#t${i})`}><path d={`M${surf.join('L')}V${h / 2}H${xl}Z`} fill="url(#bd)" /><path d={`M${surf.join('L')}`} stroke="#ff8f93" strokeWidth={6} fill="none" />
          {/* label berputar mengelilingi tiub */}
          {[0, 1].map((q) => { const a = ((t * 6 + i * 0.17 + q * 0.5) % 1) * 2 - 0.5, vis = a > -0.5 && a < 0.5; return vis ? <g key={q}><rect x={x0 + w * 0.36} y={Math.sin(a * Math.PI) * h * 0.5 - h * 0.26 * Math.cos(a * Math.PI)} width={w * 0.44} height={h * 0.52 * Math.cos(a * Math.PI)} fill="#fbfaff" /><rect x={x0 + w * 0.39} y={Math.sin(a * Math.PI) * h * 0.5 - h * 0.05 * Math.cos(a * Math.PI)} width={w * 0.26} height={h * 0.1 * Math.cos(a * Math.PI)} fill={c[1]} /></g> : null; })}
        </g>
        <path d={`M${xl + 30} ${-h * 0.31}H${xr - 16}`} stroke="#fff" strokeWidth={8 * s} strokeLinecap="round" opacity={0.85} />
        <rect x={xr} y={-h * 0.62} width={104 * s} height={h * 1.24} rx={12} fill={c[0]} /><rect x={xr} y={-h * 0.52} width={104 * s} height={h * 0.3} rx={8} fill={c[1]} />
        {[-1, 0, 1].map((q) => { const a = ((t * 6 + i * 0.17 + (q + 1) / 3) % 1) * Math.PI - Math.PI / 2; return <path key={q} d={`M${xr + 8} ${Math.sin(a) * h * 0.58}H${xr + 96 * s}`} stroke="#2c1c55" strokeWidth={3.5} opacity={0.35 * Math.cos(a)} />; })}
      </g>
    );
  };
  const rod = (i: number) => { const y = 8 - i * 104 + (i ? 0 : 0), s = 1 - i * 0.05; return <g key={i} transform={`translate(0 ${y})`}><rect x={-505 * s} y={-20} width={1010 * s} height={40} rx={20} fill="url(#rd)" />{Array.from({length: 3}, (_, q) => { const a = ((-t * 9 + q / 3 + 10) % 1) * Math.PI - Math.PI / 2; return <path key={q} d={`M${-490 * s} ${Math.sin(a) * 18}H${490 * s}`} stroke="#fff" strokeWidth={3} opacity={0.4 * Math.cos(a)} />; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#ebe6fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8f6ff" /><stop offset="0.72" stopColor="#dcd4f6" /><stop offset="0.721" stopColor="#c3b7ea" /><stop offset="1" stopColor="#a797da" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8283f" /><stop offset="1" stopColor="#86102b" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b88a6" /><stop offset="0.3" stopColor="#d9d7ea" /><stop offset="1" stopColor="#4c4968" /></linearGradient>
          <linearGradient id="bx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9c1ea" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4d3f8a" stopOpacity="0.5" /><stop offset="1" stopColor="#4d3f8a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.55}><rect x={120 + i * 300} y={300} width={210} height={14} rx={7} fill="#cfc5f0" />{[0, 1, 2].map((q) => <g key={q}><rect x={140 + i * 300 + q * 62} y={212 + ((i + q) % 2) * 22} width={40} height={88 - ((i + q) % 2) * 22} rx={8} fill={['#e4dcfa', '#d8cdf5', '#efe9ff'][(i + q) % 3]} /></g>)}</g>)}
        <ellipse cx={960} cy={1000} rx={720} ry={50} fill="url(#sh)" />
        <path d="M420 985L460 868H1460L1500 985C1500 1004 1490 1010 1474 1010H446C430 1010 420 1004 420 985Z" fill="url(#bx)" stroke="#9a8cd0" strokeWidth={5} />
        <rect x={500} y={922} width={200} height={42} rx={21} fill="#4a4270" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={518 + i * 24} y={943 - 6 - 6 * wave(t, 6, i * 0.13)} width={12} height={12 + 12 * wave(t, 6, i * 0.13) + 0.1} rx={4} fill="#7fe0c2" />)}
        <circle cx={1330} cy={940} r={27} fill="#4a4270" /><path d="M1330 940V920" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${40} 1330 940)`} /><circle cx={1405} cy={940} r={13} fill="#5fd9a0" opacity={0.55 + 0.45 * wave(t, 6)} />
        <path d="M900 870L960 800L1020 870Z" fill="#6b60a0" /><circle cx={960} cy={806} r={20} fill="#4a4270" />
        <g transform={`translate(960 790) rotate(${tilt})`}>
          <path d="M-560 34H560V-22L500 -500H-500L-560 -22Z" fill="#8d80c4" opacity={0.28} />
          <path d="M-560 -20L-498 -486H-466L-512 -20ZM560 -20L498 -486H466L512 -20Z" fill="#f3f0ff" stroke="#9a8cd0" strokeWidth={4} />
          {[4, 3, 2, 1, 0].map((i) => <React.Fragment key={i}>{rod(i)}{tube(i)}</React.Fragment>)}
          <rect x={-580} y={-14} width={1160} height={54} rx={20} fill="url(#bx)" stroke="#9a8cd0" strokeWidth={5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
