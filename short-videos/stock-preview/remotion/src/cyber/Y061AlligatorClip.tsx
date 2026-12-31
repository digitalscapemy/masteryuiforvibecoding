import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const teeth = (x0: number, x1: number, y: number, h: number, n: number) => Array.from({length: n}, (_, i) => { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n; return `L${a} ${y}L${(a + b) / 2} ${y + h}L${b} ${y}`; }).join('');
/** Klip buaya menggigit pin cip: rahang ternganga, mengatup, percikan, denyut data dicuri mengalir di wayar merah. */
export const Y061AlligatorClip: React.FC = () => {
  const t = useT(), bite = ss(0.18, 0.26, t) - ss(0.82, 0.94, t), a = 15 * (1 - bite) + 0.6 * wave(t, 6) * (1 - bite), dx = 60 * (1 - ss(0.08, 0.2, t) + ss(0.88, 0.99, t)), hit = pulse(t, 0.26, 0.02), on = bite;
  const PX = 760, PY = 520;
  return (
    <AbsoluteFill style={{background: '#14161a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a4048" /><stop offset="0.6" stopColor="#1b1e23" /><stop offset="1" stopColor="#0c0d10" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6fafc" /><stop offset="0.3" stopColor="#aab6bf" /><stop offset="0.7" stopColor="#59656f" /><stop offset="1" stopColor="#20272d" /></linearGradient>
          <linearGradient id="mb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#d3dde3" /><stop offset="0.35" stopColor="#7d8a94" /><stop offset="1" stopColor="#20272d" /></linearGradient>
          <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a90" /><stop offset="0.25" stopColor="#e2262e" /><stop offset="1" stopColor="#5e060f" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3f14" /><stop offset="0.35" stopColor="#ffd9a0" /><stop offset="1" stopColor="#8a4a18" /></linearGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a525a" /><stop offset="1" stopColor="#12151a" /></linearGradient>
          <linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6b52" /><stop offset="1" stopColor="#08281e" /></linearGradient>
          <radialGradient id="sp"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[220, 220, 120], [420, 380, 60], [1650, 140, 160], [1420, 260, 70], [90, 520, 80]].map(([x, y, q], i) => <circle key={i} cx={x + wave(t, 1, i * 0.21) * 14} cy={y} r={q} fill={i % 2 ? '#ffb36a' : '#ff5a4a'} opacity={0.07} />)}
        {/* papan */}
        <path d="M-40 800H1960V1080H-40Z" fill="url(#pc)" /><path d="M-40 800H1960" stroke="#5fc09a" strokeWidth={6} opacity={0.7} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${60 + i * 220} 860h90l40 60h120`} stroke="#d69a4a" strokeWidth={9} fill="none" opacity={0.55} />)}{Array.from({length: 10}, (_, i) => <circle key={i} cx={60 + i * 210} cy={990 + (i % 2) * 40} r={16} fill="#d69a4a" opacity={0.6} />)}
        {/* cip dengan pin */}
        <ellipse cx={420} cy={806} rx={560} ry={30} fill="url(#sh)" />
        <path d="M-40 430H690Q712 430 712 452V700H-40Z" fill="url(#ch)" /><path d="M-40 436H690" stroke="#9aa7b0" strokeWidth={5} opacity={0.75} />{[0, 1, 2].map((i) => <rect key={i} x={60} y={500 + i * 44} width={300 - i * 60} height={15} rx={7} fill="#59656f" opacity={0.5} />)}
        {[60, 210, 360, 510].map((x) => <path key={x} d={`M${x} 700h54v60q0 30 26 40h-106q26 -10 26 -40Z`} fill="url(#cu)" />)}
        <path d="M700 496H830Q868 496 868 534V760Q868 790 900 802H790Q812 790 812 760V560Q812 548 800 548H700Z" fill="url(#cu)" stroke="#5e2f0c" strokeWidth={3} /><path d="M712 506H826Q856 506 857 538" stroke="#fff3da" strokeWidth={7} fill="none" opacity={0.8} />
        {/* klip */}
        <g transform={`translate(${dx} 0)`}>
          <ellipse cx={1300} cy={826} rx={520} ry={34} fill="url(#sh)" opacity={0.7} />
          {/* wayar */}
          <path d={`M1690 ${PY}C1800 ${PY - 10} 1820 ${PY + 180 + wave(t, 2) * 10} 1990 ${PY + 190}`} stroke="#3a040a" strokeWidth={56} fill="none" /><path d={`M1690 ${PY}C1800 ${PY - 10} 1820 ${PY + 180 + wave(t, 2) * 10} 1990 ${PY + 190}`} stroke="#e2262e" strokeWidth={42} fill="none" /><path d={`M1690 ${PY - 12}C1800 ${PY - 22} 1826 ${PY + 164 + wave(t, 2) * 10} 1990 ${PY + 176}`} stroke="#ff9a90" strokeWidth={8} fill="none" opacity={0.8} />
          <path d={`M1690 ${PY}C1800 ${PY - 10} 1820 ${PY + 180 + wave(t, 2) * 10} 1990 ${PY + 190}`} stroke="#fff0c0" strokeWidth={13} fill="none" strokeDasharray="40 110" strokeDashoffset={-t * 1500} strokeLinecap="round" opacity={on} />
          {/* rahang bawah */}
          <g transform={`rotate(${-a} 1330 ${PY + 20})`}><path d={`M${PX - 34} ${PY + 34}${teeth(PX - 34, PX + 260, PY + 34, -26, 8)}L1180 ${PY + 26}H1400V${PY + 86}H1100C960 ${PY + 86} 820 ${PY + 90} ${PX - 34} ${PY + 56}Z`} fill="url(#mb)" stroke="#12161a" strokeWidth={5} strokeLinejoin="round" /><path d={`M1300 ${PY + 14}L1700 ${PY + 40}Q1724 ${PY + 80} 1690 ${PY + 112}H1370Q1310 ${PY + 100} 1300 ${PY + 14}Z`} fill="url(#rb)" stroke="#2a0307" strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${1420 + i * 44} ${PY + 66}l10 36`} stroke="#5e060f" strokeWidth={9} strokeLinecap="round" />)}</g>
          {/* rahang atas */}
          <g transform={`rotate(${a} 1330 ${PY})`}><path d={`M${PX - 40} ${PY - 16}${teeth(PX - 40, PX + 260, PY - 16, 26, 8)}L1180 ${PY - 6}H1400V${PY - 92}H1120C980 ${PY - 92} 850 ${PY - 84} ${PX - 40} ${PY - 42}Z`} fill="url(#mt)" stroke="#12161a" strokeWidth={5} strokeLinejoin="round" /><path d={`M${PX - 10} ${PY - 42}C880 ${PY - 76} 1000 ${PY - 82} 1180 ${PY - 82}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.75} strokeLinecap="round" /><path d={`M1290 ${PY + 4}Q1290 ${PY - 110} 1370 ${PY - 124}H1690Q1730 ${PY - 96} 1712 ${PY - 40}Z`} fill="url(#rb)" stroke="#2a0307" strokeWidth={5} /><path d={`M1380 ${PY - 108}H1680`} stroke="#ffd0c8" strokeWidth={9} strokeLinecap="round" opacity={0.8} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${1420 + i * 44} ${PY - 84}l10 40`} stroke="#5e060f" strokeWidth={9} strokeLinecap="round" />)}
            <circle cx={1120} cy={PY - 62} r={17} fill="#20272d" /><circle cx={1120} cy={PY - 64} r={11} fill={on > 0.5 ? '#ff4a4a' : '#6b2a2a'} /></g>
          <circle cx={1330} cy={PY + 8} r={48} fill="#20272d" /><circle cx={1328} cy={PY + 4} r={41} fill="url(#mt)" /><circle cx={1328} cy={PY + 4} r={17} fill="#20272d" />
        </g>
        {/* percikan */}
        <circle cx={800} cy={PY} r={330} fill="url(#sp)" opacity={hit + 0.14 * on * (0.5 + 0.5 * wave(t, 14))} />
        {Array.from({length: 26}, (_, i) => { const v = (t - 0.25) / 0.16 - (i % 5) * 0.06, g = -0.3 - (i / 26) * 2.6, d = 330 * (0.5 + ((i * 37) % 10) / 14); return v > 0 && v < 1 && <path key={i} d={`M${800 + Math.cos(g) * d * v} ${PY + Math.sin(g) * d * v + 260 * v * v}l${Math.cos(g) * 26 * (1 - v)} ${(Math.sin(g) * 26 + 30 * v) * (1 - v)}`} stroke={i % 2 ? '#ffe7ae' : '#ffa03a'} strokeWidth={6 * (1 - v)} strokeLinecap="round" />; })}
        {on > 0.5 && [0, 1, 2].map((i) => { const s = (k: number) => Math.sin(k * 12.9 + Math.floor(t * 60) * 0) * 0 + wave(t, 11 + i * 3, k * 0.37) * 15; return <path key={i} d={`M${770 + i * 34} ${PY - 26}L${776 + i * 34 + s(1)} ${PY - 8}L${768 + i * 34 + s(2)} ${PY + 8}L${780 + i * 34 + s(3)} ${PY + 26}`} stroke="#bfe6ff" strokeWidth={4} fill="none" opacity={0.75 * Math.max(0, wave(t, 9, i * 0.31))} />; })}
        <circle r={0} strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
