import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(5);
const BRUSH = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, l: 180 + r() * 420, w: 8 + r() * 30, c: ['#6d4a33', '#8a6142', '#553723', '#9b7350'][Math.floor(r() * 4)], o: 0.12 + r() * 0.2}));
/** Diari kulit berselak loyang dari atas: kulit terbuka, helaian menyelak, tertutup, selak terkunci. */
export const Y020LeatherDiary: React.FC = () => {
  const t = useT();
  const cov = ss(0.1, 0.3, t) - ss(0.7, 0.9, t), clasp = ss(0.03, 0.1, t) - ss(0.9, 0.97, t), X = 1040, Y = 160, PW = 560, PH = 760;
  const turn = [0, 1, 2, 3].map((i) => ss(0.3 + i * 0.05, 0.43 + i * 0.05, t) - ss(0.52 + (3 - i) * 0.03, 0.66 + (3 - i) * 0.03, t));
  /** muka surat berputar di tulang: k=0 kanan, 1 kiri */
  const flap = (k: number, w: number, h: number, lift: number, inset: number) => { const c = Math.cos(Math.PI * k), s = Math.sin(Math.PI * k); return `M${X} ${Y + inset}L${X + w * c} ${Y + inset - s * lift}Q${X + w * c * 1.01} ${Y + h / 2 - s * lift} ${X + w * c} ${Y + h - inset - s * lift * 0.4}L${X} ${Y + h - inset}Z`; };
  return (
    <AbsoluteFill style={{background: '#6b4730'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f6646" /><stop offset="1" stopColor="#4b2f1f" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b2434a" /><stop offset="0.5" stopColor="#8a2832" /><stop offset="1" stopColor="#5e1822" /></linearGradient>
          <linearGradient id="li" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9b98a" /><stop offset="1" stopColor="#b98f5e" /></linearGradient>
          <linearGradient id="pr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9b48c" /><stop offset="0.14" stopColor="#f2e6c8" /><stop offset="1" stopColor="#fbf3dd" /></linearGradient>
          <linearGradient id="pf" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#c9b48c" /><stop offset="0.14" stopColor="#efe1c0" /><stop offset="1" stopColor="#f8eed4" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeab0" /><stop offset="0.5" stopColor="#d9a441" /><stop offset="1" stopColor="#8c5f1c" /></linearGradient>
          <radialGradient id="lg" cx="0.7" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffdca0" stopOpacity="0.42" /><stop offset="1" stopColor="#1e0f08" stopOpacity="0.38" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {BRUSH.map((b, i) => <path key={i} d={`M${b.x - b.l / 2} ${b.y}q${b.l / 2} ${(i % 5) * 4 - 8} ${b.l} 0`} stroke={b.c} strokeWidth={b.w} opacity={b.o} fill="none" strokeLinecap="round" />)}
        {[250, 560, 870].map((y) => <path key={y} d={`M0 ${y}Q960 ${y + 10} ${W} ${y - 6}`} stroke="#2f1b10" strokeWidth={7} fill="none" opacity={0.65} />)}
        {/* pen dan daun */}
        <g transform="translate(330 800) rotate(-24)"><rect x={-240} y={-2} width={430} height={34} rx={17} fill="#1e0f08" opacity={0.35} transform="translate(12 16)" /><rect x={-240} y={-16} width={300} height={32} rx={16} fill="#1f4a4a" /><rect x={-240} y={-11} width={290} height={8} rx={4} fill="#5fa39a" /><rect x={40} y={-18} width={26} height={36} fill="url(#br)" /><path d="M66 -14H130L190 0L130 14H66Z" fill="url(#br)" /><path d="M120 0H188" stroke="#5e3b0c" strokeWidth={3} /></g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${190 + i * 44} ${250 - i * 14}) rotate(${(i % 2 ? 40 : -140) + wave(t, 1, i * 0.1) * 4})`}><path d="M0 0C22 -26 74 -28 96 0C74 18 22 20 0 0Z" fill={i % 3 ? '#6f8a5a' : '#8fa56a'} /><path d="M4 0H86" stroke="#d9e2b0" strokeWidth={2.5} opacity={0.6} /></g>)}<path d="M150 264Q320 240 500 160" stroke="#54663f" strokeWidth={6} fill="none" />
        {/* bayang buku */}
        <path d={`M${X - (PW + 30) * cov} ${Y + 20}H${X + PW + 50}V${Y + PH + 50}H${X - (PW + 30) * cov}Z`} fill="#1e0f08" opacity={0.4} />
        <rect x={X - 26} y={Y - 16} width={PW + 50} height={PH + 32} rx={20} fill="url(#lt)" /><rect x={X - 26} y={Y - 16} width={50} height={PH + 32} rx={16} fill="#4a121b" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={X} y={Y + 4 + i} width={PW - 2 - i * 4} height={PH - 8} rx={6} fill={i % 2 ? '#e2d2ac' : '#cdb98d'} transform={`translate(${12 - i * 4} ${10 - i * 4})`} />)}
        <rect x={X} y={Y + 6} width={PW - 12} height={PH - 12} rx={6} fill="url(#pr)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${X + 70} ${Y + 96 + i * 48}h${i % 4 === 3 ? 250 : 420}`} stroke="#9c8a63" strokeWidth={5} opacity={0.38} strokeLinecap="round" />)}
        {/* helaian */}
        {[...turn.keys()].sort((a, b) => (turn[a] > 0.5 ? a : 10 - a) - (turn[b] > 0.5 ? b : 10 - b)).map((i) => { const k = turn[i]; return k > 0.001 && k <= 1 && <g key={i}><path d={flap(k, PW - 14, PH, 70, 8)} fill={k < 0.5 ? 'url(#pr)' : 'url(#pf)'} stroke="#b9a678" strokeWidth={2} /><path d={flap(k, PW - 14, PH, 70, 8)} fill="#2f1b10" opacity={0.22 * Math.sin(Math.PI * k)} /></g>; })}
        {/* kulit depan */}
        {(() => { const c = Math.cos(Math.PI * cov), w = PW + 24, L = 90 * Math.sin(Math.PI * cov), p = (u: number, v: number) => `${X + w * c * u} ${Y - 16 + (PH + 32) * v - L * u * (1 - v * 0.6)}`; const front = cov < 0.5;
          return <g style={{}}>{<path d={`M${p(0, 0)}L${p(1, 0)}L${p(1, 1)}L${p(0, 1)}Z`} fill={front ? 'url(#lt)' : 'url(#li)'} stroke={front ? '#4a121b' : '#8a2832'} strokeWidth={front ? 4 : 18} strokeLinejoin="round" />}
            {front && <><path d={`M${p(0.1, 0.06)}L${p(0.93, 0.06)}L${p(0.93, 0.94)}L${p(0.1, 0.94)}Z`} fill="none" stroke="#e0a75a" strokeWidth={5} strokeDasharray="16 11" /><path d={`M${p(0.51, 0.3)}Q${p(0.7, 0.36)} ${p(0.72, 0.5)}Q${p(0.7, 0.64)} ${p(0.51, 0.7)}Q${p(0.32, 0.64)} ${p(0.3, 0.5)}Q${p(0.32, 0.36)} ${p(0.51, 0.3)}Z`} fill="none" stroke="#e0a75a" strokeWidth={6} />{[0, 1, 2, 3].map((q) => <path key={q} d={`M${p(0.51, 0.5)}Q${p(0.51 + (q % 2 ? 0.16 : -0.16), q < 2 ? 0.44 : 0.56)} ${p(0.51 + (q % 2 ? 0.05 : -0.05), q < 2 ? 0.36 : 0.64)}Q${p(0.5, q < 2 ? 0.42 : 0.58)} ${p(0.51, 0.5)}`} fill="#e0a75a" opacity={0.85} />)}</>}
            {!front && <path d={`M${p(0.12, 0.08)}L${p(0.9, 0.08)}L${p(0.9, 0.92)}L${p(0.12, 0.92)}Z`} fill="none" stroke="#8a5f34" strokeWidth={5} opacity={0.6} />}</g>; })()}
        {/* selak */}
        {cov < 0.02 && <g transform={`translate(${X + PW + 22} ${Y + PH / 2})`}><g transform={`translate(${70 * clasp} 0) scale(${1 - 0.3 * clasp} 1)`}><rect x={-150} y={-42} width={168} height={84} rx={14} fill="url(#lt)" stroke="#4a121b" strokeWidth={4} /><rect x={-140} y={-52} width={104} height={104} rx={18} fill="url(#br)" stroke="#6b4512" strokeWidth={4} /><circle cx={-88} cy={-10} r={13} fill="#3a2208" /><path d="M-94 -6L-100 26H-76L-82 -6Z" fill="#3a2208" /><path d="M-128 -36Q-126 -42 -118 -42H-60" stroke="#fff6d5" strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>}
        <rect x={X + PW + 8} y={Y + PH / 2 - 46} width={26} height={92} rx={8} fill="url(#br)" stroke="#6b4512" strokeWidth={3} />
        <rect width={W} height={H} fill="url(#lg)" />
      </svg>
    </AbsoluteFill>
  );
};
