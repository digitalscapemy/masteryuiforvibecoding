import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Aerial loji rawatan air: lengan pengaut berputar di atas tangki bulat, satu tangki bertukar merah tercemar. */
const TANKS = [{x: 420, y: 330, r: 245, d: 1, p: 0}, {x: 960, y: 330, r: 245, d: -1, p: 0.3}, {x: 420, y: 860, r: 245, d: -1, p: 0.6}, {x: 960, y: 860, r: 245, d: 1, p: 0.15}];
const BAD = 1;
const GR = (() => { const r = mulberry32(4); return [0, 1].map(() => Array.from({length: 700}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${((r() - 0.5) * 9).toFixed(1)} ${(-5 - r() * 7).toFixed(1)}`).join('')); })();
const TREES = (() => { const r = mulberry32(9); return Array.from({length: 40}, () => ({x: 1560 + r() * 380, y: r() * H, r: 34 + r() * 34, p: r()})).filter((q) => q.x > 1600 + 60 * Math.sin(q.y / 130)); })();
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y354ClarifierTanks: React.FC = () => {
  const t = useT(), bad = ss(0.18, 0.42, t) * (1 - ss(0.7, 0.94, t));
  return (
    <AbsoluteFill style={{background: '#7fb06a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="wa" cx="0.42" cy="0.4" r="0.7"><stop offset="0" stopColor="#6fe0dc" /><stop offset="0.6" stopColor="#2fb0bb" /><stop offset="1" stopColor="#157a90" /></radialGradient><radialGradient id="wr" cx="0.42" cy="0.4" r="0.7"><stop offset="0" stopColor="#ff9a72" /><stop offset="0.6" stopColor="#d8413f" /><stop offset="1" stopColor="#8a1a2c" /></radialGradient><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#93c178" /><stop offset="1" stopColor="#5f9a58" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d2d6" /><stop offset="1" stopColor="#a2aeb4" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#gs)" /><path d={GR[0]} stroke="#4c8548" strokeWidth={3} opacity={0.4} strokeLinecap="round" /><path d={GR[1]} stroke="#c3e39f" strokeWidth={3} opacity={0.4} strokeLinecap="round" />
        {/* laluan konkrit + paip */}
        <path d="M-20 595H1420M690 -20V1100M1390 -20V1100" stroke="#6d8a5a" strokeWidth={104} opacity={0.5} transform="translate(8 10)" /><path d="M-20 595H1420M690 -20V1100M1390 -20V1100" stroke="url(#fl)" strokeWidth={92} /><path d="M-20 595H1420M690 -20V1100M1390 -20V1100" stroke="#c4ced3" strokeWidth={84} /><path d="M-20 595H1340M690 -20V1100" stroke="#fff" strokeWidth={5} strokeDasharray="30 26" opacity={0.7} />
        {/* paip utama ke sungai */}
        {TANKS.map((q, i) => { const d = `M${q.x + q.r * 0.7} ${q.y + (q.y < 600 ? q.r * 0.7 : -q.r * 0.7)}L${q.x + 226} ${q.y < 600 ? 552 : 640}H1390`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke="#3d5a55" strokeWidth={30} opacity={0.4} transform="translate(5 8)" /><path d={d} stroke="#547d88" strokeWidth={28} /><path d={d} stroke="#8fc0c8" strokeWidth={12} /><path d={d} stroke={i === BAD && bad > 0.3 ? '#ff5a4a' : '#e6fbff'} strokeWidth={9} strokeDasharray="22 38" strokeDashoffset={-t * 60 * 10} strokeLinecap="round" /></g>; })}
        {/* tangki */}
        {TANKS.map((q, i) => { const b = i === BAD ? bad : 0, a = q.d * t * 360 * (i % 2 ? 1 : 1) + q.p * 360; return <g key={i} transform={`translate(${q.x} ${q.y})`}>
          <circle r={q.r + 12} cx={14} cy={20} fill="#2f4f3a" opacity={0.45} /><circle r={q.r + 10} fill="#e7ecee" /><circle r={q.r - 8} fill="#8a979d" /><circle r={q.r - 14} fill="#b9d8da" /><circle r={q.r - 34} fill="#d9e2e5" /><circle r={q.r - 40} fill="url(#wa)" /><circle r={q.r - 40} fill="url(#wr)" opacity={b} />
          {Array.from({length: 7}, (_, k) => { const w = 34 + k * 24; return <circle key={k} r={w} fill="none" stroke="#fff" strokeWidth={3.5} strokeDasharray={`${w * 0.7} ${w * 0.9} ${w * 0.3} ${(TAU * w) / 2 - w * 1.9}`} opacity={0.35} transform={`rotate(${q.d * t * 360 * (k % 2 ? 1 : 2) + k * 50})`} strokeLinecap="round" />; })}
          {Array.from({length: 48}, (_, k) => <rect key={k} x={-3} y={-q.r + 16} width={6} height={13} fill="#7a878d" transform={`rotate(${k * 7.5})`} />)}
          {Array.from({length: 12}, (_, k) => { const s = (t * 3 + k / 12 * 5) % 1, an = k * 2.4 + q.p * 6; return <circle key={k} cx={Math.cos(an) * (50 + ((k * 31) % 130))} cy={Math.sin(an) * (50 + ((k * 31) % 130))} r={4 + s * 15} fill="none" stroke={b > 0.4 ? '#ffd9a8' : '#e6fbff'} strokeWidth={3} opacity={(1 - s) * 0.7} />; })}
          {/* lengan pengaut */}
          <g transform={`rotate(${a})`}><path d={`M12 16L${q.r - 6} 16`} stroke="#0d4a58" strokeWidth={26} opacity={0.35} /><rect x={-60} y={-13} width={q.r + 54} height={26} rx={4} fill="#f2c230" /><path d={Array.from({length: 11}, (_, k) => `M${-50 + k * 26} -13l26 26M${-24 + k * 26} -13l-26 26`).join('')} stroke="#a87c10" strokeWidth={3.5} /><rect x={-60} y={-13} width={q.r + 54} height={26} rx={4} fill="none" stroke="#a87c10" strokeWidth={5} /><rect x={q.r - 24} y={-22} width={34} height={44} rx={8} fill="#38474e" />{[60, 100, 140, 180].map((x) => <path key={x} d={`M${x} 13l-14 22`} stroke="#38474e" strokeWidth={7} strokeLinecap="round" />)}</g>
          <circle r={33} fill="#38474e" /><circle r={24} fill="#dfe6e9" /><circle r={11} fill={b > 0.4 ? '#ff4b3e' : '#3fbf86'} />
          {b > 0.05 && [0, 1].map((k) => { const s = (t * 5 + k / 2) % 1; return <circle key={k} r={q.r + 14 + s * 44} fill="none" stroke="#ff4b3e" strokeWidth={9 * (1 - s) + 1} opacity={b * (1 - s)} />; })}</g>; })}
        {/* rumah pam di jalan kanan */}
        <g><rect x={1318} y={510} width={170} height={176} rx={10} fill="#2f4f3a" opacity={0.4} transform="translate(12 16)" /><rect x={1310} y={504} width={170} height={176} rx={10} fill="#5b7f9a" /><path d="M1310 592H1480M1395 504V680" stroke="#3f6079" strokeWidth={5} />{Array.from({length: 6}, (_, i) => <path key={i} d={`M${1322 + i * 26} 512V584M${1322 + i * 26} 600V672`} stroke="#7fa3bd" strokeWidth={5} />)}{[[1352, 548], [1438, 636]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={29} fill="#2c4354" /><g transform={`rotate(${t * 360 * (i ? 8 : -9)})`}>{[0, 90, 180, 270].map((a) => <path key={a} d="M0 0C10 -8 12 -20 4 -26C-6 -22 -6 -8 0 0Z" fill="#dfe6e9" transform={`rotate(${a})`} />)}</g></g>)}</g>
        {/* sungai dan pokok di kanan */}
        <path d="M1700 -20C1640 160 1760 300 1700 480S1640 820 1740 1100H1560C1500 860 1600 680 1540 480S1580 160 1520 -20Z" fill="#c7b98c" transform="translate(0 0)" opacity={0.7} /><path d="M1680 -20C1620 160 1740 300 1680 480S1620 820 1720 1100H1580C1520 860 1620 680 1560 480S1600 160 1540 -20Z" fill="#3fa7b8" />{[0, 1, 2].map((i) => <path key={i} d={`M${1580 + i * 34} -20C${1540 + i * 34} 160 ${1660 + i * 20} 300 ${1600 + i * 30} 480S${1560 + i * 30} 820 ${1620 + i * 36} 1100`} fill="none" stroke="#d6f5f5" strokeWidth={5} strokeDasharray="60 130" strokeDashoffset={-t * 190 * 5 - i * 60} strokeLinecap="round" opacity={0.7} />)}
        {TREES.filter((q) => q.x > 1770).map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${1 + 0.02 * wave(t, 2, q.p)})`}><circle r={q.r} cx={10} cy={13} fill="#2f5a35" opacity={0.45} /><circle r={q.r} fill="#3f8a4a" /><circle r={q.r * 0.66} cx={-q.r * 0.14} cy={-q.r * 0.16} fill="#5aa85a" /><circle r={q.r * 0.3} cx={-q.r * 0.26} cy={-q.r * 0.3} fill="#86c977" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
