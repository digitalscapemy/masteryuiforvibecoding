import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster pelancongan: anak panah merah meluncur turun trek luge ais yang berbentuk graf jatuh di banjaran salji. */
const K: number[][] = [[-160, 235], [60, 250], [250, 330], [400, 300], [560, 420], [700, 520], [820, 490], [980, 610], [1120, 740], [1250, 715], [1420, 830], [1600, 960], [1760, 950], [2100, 1080]];
const P = (() => { const o: number[][] = []; for (let i = 0; i < K.length - 1; i++) { const p = [K[Math.max(0, i - 1)], K[i], K[i + 1], K[Math.min(K.length - 1, i + 2)]]; for (let k = 0; k < 24; k++) { const u = k / 24, f = (j: number) => 0.5 * (2 * p[1][j] + (p[2][j] - p[0][j]) * u + (2 * p[0][j] - 5 * p[1][j] + 4 * p[2][j] - p[3][j]) * u * u + (3 * p[1][j] - p[0][j] - 3 * p[2][j] + p[3][j]) * u ** 3); o.push([f(0), f(1)]); } } return o; })();
const S = (() => { const a = [0]; for (let i = 1; i < P.length; i++) a.push(a[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return a; })(), TL = S[S.length - 1];
const at = (s: number) => { let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = Math.max(0, (s - S[i - 1]) / (S[i] - S[i - 1])); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u, Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) * 57.3]; };
const D = 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'), r = mulberry32(35);
const TR = Array.from({length: 46}, () => { const x = r() * W, q = P.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a)); const up = r() > 0.55; return {x, y: up ? q[1] - 60 - r() * 40 : q[1] + 90 + r() * 330, s: up ? 0.45 + r() * 0.2 : 0.7 + r() * 0.8}; }).filter((q) => q.y < 1130).sort((a, b) => a.y - b.y);
const SN = Array.from({length: 90}, () => ({x: r() * W, p: r(), s: 2 + r() * 5, k: 1 + Math.floor(r() * 2), w: r()}));
export const W035SledgeSlope: React.FC = () => {
  const t = useT();
  const Tree: React.FC<{q: any}> = ({q}) => <g transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><rect x={-7} y={-10} width={14} height={26} fill="#5a3a3a" />{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-150 + i * 38}L${34 + i * 13} ${-74 + i * 38}H${-34 - i * 13}Z`} fill={i % 2 ? '#1f5a78' : '#24688a'} /><path d={`M0 ${-150 + i * 38}L${-34 - i * 13} ${-74 + i * 38}L${-12 - i * 3} ${-86 + i * 38}L-6 ${-100 + i * 38}Z`} fill="#eaf6fb" /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f7a96b 0%, #fbd3a0 34%, #fdeed4 60%)'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w35i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff3fb" /><stop offset="1" stopColor="#8cc7e2" /></linearGradient><linearGradient id="w35s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b7dcec" /></linearGradient></defs>
        <circle cx={1370} cy={270} r={128} fill="#fff3d6" />{[0, 1, 2].map((i) => <circle key={i} cx={1370} cy={270} r={160 + i * 38 + 6 * wave(t, 1, i * 0.2)} fill="none" stroke="#fff3d6" strokeWidth={8} opacity={0.5 - i * 0.13} />)}
        <path d="M560 760L820 330L930 450L1090 210L1290 480L1420 400L1700 700L1760 640L1960 800V1080H560Z" fill="#6aa7c8" /><path d="M820 330L930 450L880 470L850 440L800 500L760 430ZM1090 210L1290 480L1210 470L1160 400L1110 460L1060 380L1000 460L960 408ZM1420 400L1530 510L1470 520L1430 480L1370 530L1350 442Z" fill="#fdfaf2" />
        <path d="M900 860L1240 560L1420 700L1600 600L1960 860V1080H900Z" fill="#3f86ab" /><path d="M1240 560L1420 700L1340 690L1290 650L1220 700L1150 640ZM1600 600L1760 716L1680 720L1620 680L1540 720L1500 656Z" fill="#e6f3f8" />
        <path d={`${D}V1400H-200Z`} fill="url(#w35s)" transform="translate(0 -34)" />
        {TR.filter((q) => q.s < 0.66).map((q, i) => <Tree key={i} q={q} />)}
        <path d={D} transform="translate(0 40)" fill="none" stroke="#7fb6d1" strokeWidth={96} opacity={0.5} /><path d={D} fill="none" stroke="#f9feff" strokeWidth={94} strokeLinecap="round" /><path d={D} transform="translate(0 6)" fill="none" stroke="url(#w35i)" strokeWidth={70} /><path d={D} transform="translate(0 16)" fill="none" stroke="#bfe4f3" strokeWidth={42} />
        {[-14, 2, 20].map((o, i) => <path key={o} d={D} transform={`translate(0 ${o})`} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray={`${60 + i * 30} ${140 - i * 30}`} strokeDashoffset={-t * 200 * (6 + i)} opacity={0.8} />)}
        {P.filter((_, i) => i % 13 === 5).map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1] - 52})`}><path d="M0 0V-54" stroke="#7a3f3f" strokeWidth={6} /><path d={`M2 -54q18 ${6 * wave(t, 5, i * 0.17)} 38 6q-16 10 -38 14Z`} fill={i % 2 ? '#d93a32' : '#f2b33d'} /></g>)}
        {[0, 1, 2].map((q) => { const s = ((t + q / 3) % 1) * (TL + 260) - 60, [x, y, a] = at(Math.max(1, Math.min(TL - 1, s))); return s > 4 && s < TL - 4 ? <g key={q} transform={`translate(${x} ${y + 2}) rotate(${a})`}>
          {Array.from({length: 13}, (_, i) => { const u = (t * 24 + i / 13) % 1; return <circle key={i} cx={-60 - u * 190} cy={14 - Math.sin(u * Math.PI) * (24 + (i * 7) % 34)} r={(5 + (i % 4) * 4) * (1 - u) + 1} fill="#fff" opacity={0.95 - u * 0.6} />; })}
          <path d="M-66 22H70q22 -2 26 -22" stroke="#7a3f3f" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-46 22V4M40 22V4" stroke="#7a3f3f" strokeWidth={7} /><path d="M-74 -26H22V-50L88 -10L22 30V6H-74Z" fill="#d92f2c" stroke="#8c1518" strokeWidth={5} strokeLinejoin="round" /><path d="M-68 -20H26V-36L70 -12" stroke="#ff9a86" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g> : null; })}
        {TR.filter((q) => q.s >= 0.66).map((q, i) => <Tree key={i} q={q} />)}
        {SN.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + 34 * Math.sin(TAU * (u + s.w))} cy={-20 + u * 1120} r={s.s} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
