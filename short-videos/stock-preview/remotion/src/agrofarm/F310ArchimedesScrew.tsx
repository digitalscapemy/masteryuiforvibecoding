import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint keratan sisi: skru Archimedes berputar mengangkat poket air dari parit ke saluran atas. */
const A = {x: 560, y: 900}, B = {x: 1500, y: 330}, LEN = Math.hypot(B.x - A.x, B.y - A.y), ANG = (Math.atan2(B.y - A.y, B.x - A.x) * 180) / Math.PI;
const R = 104, N = 8, P = LEN / N;
export const F310ArchimedesScrew: React.FC = () => {
  const t = useT();
  const turn = t * 4; // 4 pusingan
  const ph = turn % 1;
  const helix = (s: number) => { // separuh depan / belakang bilah
    const d: string[] = [];
    for (let i = -1; i <= N; i++) { const p: string[] = []; for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI, x = (i + ph) * P + ((k / 12) * 0.5 + (s > 0 ? 0 : 0.5)) * P, y = Math.cos(a) * R * s; if (x < 0 || x > LEN) continue; p.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } if (p.length > 1) d.push('M' + p.join('L')); }
    return d.join('');
  };
  const line = '#dff1ff', soft = '#7fb4e6';
  const wv = (y: number, x0: number, x1: number, k: number, a: number) => { const n = 24; return Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y + Math.sin(TAU * (x / 190 - k * t)) * a).toFixed(1)}`; }).join(''); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0e4a86'}}>
      <defs>
        <radialGradient id="bg" cx="0.55" cy="0.45" r="0.8"><stop offset="0" stopColor="#1a66b0" /><stop offset="1" stopColor="#0a3869" /></radialGradient>
        <pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#6aa9e0" strokeWidth="1" opacity="0.28" /></pattern>
        <pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#8cc2f0" strokeWidth="2" opacity="0.4" /></pattern>
        <pattern id="hat" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V16" stroke="#9fcdf3" strokeWidth="3" opacity="0.55" /></pattern>
        <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fe0ff" stopOpacity="0.85" /><stop offset="1" stopColor="#3aa0e6" stopOpacity="0.55" /></linearGradient>
        <clipPath id="tube"><rect x={0} y={-R} width={LEN} height={R * 2} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
      <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={line} strokeWidth={3} opacity={0.8} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke={line} strokeWidth={1.4} opacity={0.6} />
      {/* tanah */}
      <path d="M54 850H250L330 1026H54ZM760 1026L900 900L1400 560H1866V1026Z" fill="url(#hat)" /><path d="M54 850H250L330 1026M760 1026L900 900L1400 560H1866" fill="none" stroke={line} strokeWidth={5} strokeLinejoin="round" />
      {/* parit bawah */}
      <path d={wv(860, 254, 940, 2, 5) + 'L760 1026H330Z'} fill="url(#wt)" /><path d={wv(860, 254, 940, 2, 5)} stroke="#fff" strokeWidth={5} fill="none" />
      {[0, 1, 2].map((i) => <path key={i} d={wv(900 + i * 34, 300 + i * 18, 780 - i * 10, 2 + (i % 2), 4)} stroke="#d6f4ff" strokeWidth={2} strokeDasharray="30 22" fill="none" opacity={0.7} />)}
      {/* saluran atas */}
      <path d={`M1560 ${470}H1866V560H1500Z`} fill="url(#wt)" /><path d={wv(470, 1560, 1866, 3, 5)} stroke="#fff" strokeWidth={5} fill="none" /><path d="M1500 560V440M1866 440V560" stroke={line} strokeWidth={6} />
      {Array.from({length: 5}, (_, i) => { const u = (t * 3 + i / 5) % 1; return <path key={i} d={`M${1610 + u * 210} 516h34m-12 -10l12 10l-12 10`} stroke="#fff" strokeWidth={3.5} fill="none" opacity={Math.sin(Math.PI * u)} />; })}
      {/* air tumpah dari hujung skru */}
      <path d={`M${1500} 408C1560 400 1592 420 1600 ${474}H1548C1546 446 1530 436 1500 440Z`} fill="url(#wt)" stroke="#fff" strokeWidth={3} />
      {Array.from({length: 14}, (_, i) => { const u = (t * 6 + i / 14) % 1; return <circle key={i} cx={1512 + u * 66 + (i % 3) * 5} cy={410 + u * u * 62 + (i % 4) * 4} r={4 + (i % 3) * 2} fill="#fff" opacity={Math.sin(Math.PI * u)} />; })}
      {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={1576} cy={472} rx={20 + u * 90} ry={4 + u * 7} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - u} />; })}
      {/* skru */}
      <g transform={`translate(${A.x} ${A.y}) rotate(${ANG})`}>
        <rect x={0} y={-R - 14} width={LEN} height={(R + 14) * 2} fill="#0b3d72" opacity={0.72} />
        <g clipPath="url(#tube)">
          <path d={helix(-1)} stroke={soft} strokeWidth={9} fill="none" strokeLinejoin="round" opacity={0.75} />
          {/* poket air mendatar */}
          {Array.from({length: N + 2}, (_, i) => { const x = (i - 1 + ph) * P + P * 0.52, k = Math.tan((-ANG * Math.PI) / 180); return <path key={i} d={`M${x - P * 0.46} ${R}L${x + P * 0.5} ${R}L${x + P * 0.34} ${R * 0.1}L${x - P * 0.2} ${R * 0.1 + P * 0.54 * k * 0.95}Z`} fill="url(#wt)" stroke="#e8faff" strokeWidth={2.5} />; })}
          <rect x={-20} y={-20} width={LEN + 40} height={40} fill="#12549a" stroke={line} strokeWidth={4} />
          {Array.from({length: 30}, (_, i) => { const u = (((i / 30) * N + ph) % N) * P; return <path key={i} d={`M${u} -18l14 36`} stroke={soft} strokeWidth={2} opacity={0.5} />; })}
          <path d={helix(1)} stroke="#ffffff" strokeWidth={11} fill="none" strokeLinejoin="round" />
        </g>
        <path d={`M0 ${-R - 14}H${LEN}M0 ${R + 14}H${LEN}`} stroke={line} strokeWidth={8} /><path d={`M0 ${-R - 2}H${LEN}M0 ${R + 2}H${LEN}`} stroke={line} strokeWidth={2} />
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={60 + i * 160} y={-R - 24} width={26} height={20} fill="#0e4a86" stroke={line} strokeWidth={3} /><rect x={60 + i * 160} y={R + 5} width={26} height={20} fill="#0e4a86" stroke={line} strokeWidth={3} /></g>)}
        {/* aci + engkol */}
        <path d={`M${LEN} 0H${LEN + 120}`} stroke={line} strokeWidth={22} /><path d={`M${LEN} 0H${LEN + 120}`} stroke="#12549a" strokeWidth={14} /><path d={`M-50 0H0`} stroke={line} strokeWidth={16} />
        <g transform={`translate(${LEN + 128} 0)`}><rect x={-16} y={-96} width={32} height={192} rx={8} fill="#12549a" stroke={line} strokeWidth={5} />{Array.from({length: 12}, (_, i) => { const y = Math.cos(TAU * (i / 12 + turn)) * 90, z = Math.sin(TAU * (i / 12 + turn)); return z > 0 ? <path key={i} d={`M-16 ${y}H16`} stroke={line} strokeWidth={5} opacity={0.4 + z * 0.6} /> : null; })}</g>
      </g>
      <path d="M1380 1026L1560 330M1700 560L1610 330" stroke={line} strokeWidth={0} />
      {/* garis dimensi kosong */}
      <g stroke={soft} strokeWidth={2.4} fill="none"><g transform={`translate(${A.x} ${A.y}) rotate(${ANG})`}><path d={`M0 -190H${LEN}M0 -210V-140M${LEN} -210V-140M0 -190l18 -7v14zM${LEN} -190l-18 -7v14z`} /></g><path d="M1700 470V860M1690 860H1716M1690 470H1716" strokeDasharray="12 8" /><path d="M940 860H1720" strokeDasharray="12 8" /><path d={`M${A.x} ${A.y}m0 -300a300 300 0 0 1 245 127`} strokeDasharray="10 8" /></g>
      {/* keratan rentas berputar di sudut */}
      <g transform="translate(1690 860) scale(0.8)" opacity={0}><circle r={10} /></g>
      <g transform="translate(300 330)"><circle r={132} fill="#0b3d72" stroke={line} strokeWidth={6} /><circle r={120} fill="none" stroke={line} strokeWidth={2} /><clipPath id="cc"><circle r={119} /></clipPath><g clipPath="url(#cc)"><path d={`M-130 ${34 + wave(t, 4) * 7}L130 ${34 - wave(t, 4) * 7}V130H-130Z`} fill="url(#wt)" /></g><g transform={`rotate(${turn * 360})`}><path d="M0 -26A26 26 0 0 1 26 0L118 0A118 118 0 0 0 0 -118Z" fill="#dff1ff" opacity={0.35} stroke={line} strokeWidth={4} /><path d="M0 0V-118" stroke="#fff" strokeWidth={7} /></g><circle r={27} fill="#12549a" stroke={line} strokeWidth={5} /><path d="M-170 0H170M0 -170V170" stroke={soft} strokeWidth={2} strokeDasharray="22 7 5 7" /></g>
    </svg>
  );
};
