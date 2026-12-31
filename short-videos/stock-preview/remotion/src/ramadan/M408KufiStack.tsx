import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kopiah kait plastisin bertimbun; setiap satu melompat dan berpusing bergilir. */
const R = mulberry32(12);
const CAPS = [
  {c: '#2f6f8f', d: '#1d4a63', l: '#6fb0c9', m: '#f6e2b3', k: 0}, {c: '#d9643f', d: '#98391f', l: '#f59a72', m: '#fff0cf', k: 1}, {c: '#efe3cb', d: '#bda988', l: '#fffaf0', m: '#b5533a', k: 2},
  {c: '#e3a62f', d: '#a36a14', l: '#ffd06a', m: '#31576b', k: 0}, {c: '#5d8f62', d: '#35603d', l: '#98c893', m: '#ffe9b8', k: 1},
];
const PRINT = Array.from({length: 60}, () => ({x: R() * W, y: R() * H, s: 20 + R() * 60, a: R() * 360}));
const RX = 232, RY = 54, HT = 122, SY = 118, BASE = 868;
const Cap: React.FC<{i: number; rot: number; sq: number}> = ({i, rot, sq}) => {
  const c = CAPS[i], sx = 1 + sq * 0.5, sy = 1 - sq;
  const N = 12;
  return (
    <g transform={`scale(${sx} ${sy})`}>
      <path d={`M${-RX} 0C${-RX - 4} -46 ${-RX + 4} -92 ${-RX + 16} ${-HT}A${RX - 16} ${RY - 6} 0 0 1 ${RX - 16} ${-HT}C${RX - 4} -92 ${RX + 4} -46 ${RX} 0A${RX} ${RY} 0 0 1 ${-RX} 0Z`} fill={`url(#k${i})`} />
      {/* motif keliling */}
      {Array.from({length: N}, (_, j) => {
        const a = ((((j / N + rot) % 1) + 1) % 1) * TAU, z = Math.cos(a); if (z < 0.05) return null;
        const x = Math.sin(a) * (RX - 5), y = -HT * 0.5 + RY * z * 0.92;
        return (
          <g key={j} transform={`translate(${x} ${y}) scale(${z} 1)`} fill={c.m} opacity={Math.min(1, z * 2.4)}>
            {c.k === 0 && <g><path d="M0 -36L36 0L0 36L-36 0Z" /><path d="M0 -17L17 0L0 17L-17 0Z" fill={c.d} /></g>}
            {c.k === 1 && <g>{[0, 45].map((q) => <rect key={q} x={-22} y={-22} width={44} height={44} rx={6} transform={`rotate(${q})`} />)}<circle r={12} fill={c.d} /></g>}
            {c.k === 2 && <g><path d="M-44 26L-22 -26L0 26L22 -26L44 26" fill="none" stroke={c.m} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /><circle cx={0} cy={-26} r={8} /></g>}
          </g>
        );
      })}
      {/* bibir */}
      <path d={`M${-RX} -8A${RX} ${RY} 0 0 0 ${RX} -8`} stroke={c.d} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${-RX} -13A${RX} ${RY} 0 0 0 ${RX} -13`} stroke={c.l} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="20 9" strokeDashoffset={-rot * 29 * 24} />
      {/* atas */}
      <ellipse cy={-HT} rx={RX - 16} ry={RY - 6} fill={c.l} /><ellipse cy={-HT + 3} rx={RX - 34} ry={RY - 14} fill={c.c} />
      {Array.from({length: 12}, (_, j) => { const a = ((j / 12 + rot) % 1) * TAU; return <ellipse key={j} cx={Math.sin(a) * 122} cy={-HT + 3 + Math.cos(a) * 24} rx={15} ry={7} fill={c.m} />; })}
      <ellipse cy={-HT + 3} rx={52} ry={12} fill={c.m} /><ellipse cy={-HT + 1} rx={22} ry={6} fill={c.d} />
      <path d={`M${-RX + 26} -96C${-RX + 16} -70 ${-RX + 14} -44 ${-RX + 18} -20`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.35} />
    </g>
  );
};
export const M408KufiStack: React.FC = () => {
  const t = useT(), n = CAPS.length;
  // setiap kopiah: lompat dari bawah ke atas; yang atas naik lebih tinggi supaya tak bertembung
  const hop = (i: number) => { const p = (((t - 0.08 - (n - 1 - i) * 0.035) % 1) + 1) % 1, w = 0.42; if (p > w) { const q = (p - w) / 0.12; return {y: 0, sq: q < 1 ? 0.13 * Math.exp(-3 * q) * Math.cos(q * 14) * (1 - q) : 0}; } const u = p / w; return {y: 4 * u * (1 - u) * (26 + i * 62), sq: -0.05 * Math.sin(Math.PI * u) + 0.13 * Math.max(0, u - 0.93) / 0.07}; };
  let acc = 0;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c46a" /><stop offset="1" stopColor="#ee9f4c" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e07f45" /><stop offset="1" stopColor="#b9552c" /></linearGradient>
          <radialGradient id="sp" cx="0.66" cy="0.42" r="0.6"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.75} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></radialGradient>
          <radialGradient id="sd"><stop offset="0" stopColor="#5e200c" stopOpacity={0.6} /><stop offset="1" stopColor="#5e200c" stopOpacity={0} /></radialGradient>
          {CAPS.map((c, i) => <linearGradient key={i} id={`k${i}`}><stop offset="0" stopColor={c.c} /><stop offset="0.25" stopColor={c.l} /><stop offset="0.6" stopColor={c.c} /><stop offset="1" stopColor={c.d} /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#sp)" />
        <g opacity={0.5}>{[[180, 210, 80], [520, 120, 44], [820, 300, 34], [1720, 200, 66], [1640, 520, 30], [330, 520, 30]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, i * 0.17) * 12}) rotate(${wave(t, 1, i * 0.2) * 12})`}><path d={Array.from({length: 16}, (_, k) => { const a = (k * TAU) / 16, q = k % 2 ? r * 0.7 : r; return `${k ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill="#f8d68c" stroke="#e0993c" strokeWidth={5} strokeLinejoin="round" /></g>)}</g>
        <path d={`M0 800C500 780 1300 786 ${W} 806V${H}H0Z`} fill="url(#fl)" /><path d={`M0 803C500 783 1300 789 ${W} 809`} stroke="#ffb273" strokeWidth={8} fill="none" opacity={0.7} />
        {PRINT.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} opacity={0.07}><path d={`M${-p.s} 0Q0 ${-p.s * 0.6} ${p.s} 0M${-p.s * 0.8} 12Q0 ${-p.s * 0.4} ${p.s * 0.8} 12M${-p.s * 0.6} 24Q0 ${-p.s * 0.2} ${p.s * 0.6} 24`} stroke="#7a2c10" strokeWidth={4} fill="none" /></g>)}
        <ellipse cx={1290} cy={BASE + 34} rx={400} ry={62} fill="url(#sd)" />
        <g transform={`translate(1270 ${BASE})`}>
          <path d={`M-290 28A290 66 0 0 0 290 28V6A290 66 0 0 0 -290 6Z`} fill="#7b3a22" /><ellipse cy={6} rx={290} ry={66} fill="#c26a3e" /><ellipse cy={2} rx={262} ry={56} fill="#d98350" />
          {CAPS.map((_, i) => { const h = hop(i); const y = -i * SY - h.y - acc; const gap = i ? h.y - hop(i - 1).y : h.y; acc += 0; return <g key={i} transform={`translate(0 ${y})`}>{gap < 80 && <ellipse cy={6} rx={RX - 16} ry={RY - 8} fill="#3d1508" opacity={0.3 * (1 - gap / 80)} />}<Cap i={i} rot={(i % 2 ? -1 : 1) * t} sq={h.sq} /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
