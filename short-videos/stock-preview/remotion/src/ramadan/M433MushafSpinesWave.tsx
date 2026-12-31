import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Deretan tulang belakang kitab berhias naik turun seperti gelombang di rak. */
const R = mulberry32(114);
const COL = [['#12573f', '#0a3a2a'], ['#8f1d2c', '#5c0f1b'], ['#1d3a78', '#12254f'], ['#d6a23c', '#9a6d1c'], ['#0f6a6b', '#094647'], ['#efe2c2', '#c5b48d'], ['#5a2350', '#381332'], ['#b5532c', '#7a3217']];
const BK = (() => { const o: {x: number; w: number; h: number; c: string[]; m: number; g: string}[] = []; let x = -14, i = 0, last = -1; while (x < W + 20) { const w = 62 + Math.floor(R() * 5) * 13; let c = Math.floor(R() * COL.length); if (c === last) c = (c + 3) % COL.length; last = c; o.push({x, w, h: 500 + Math.floor(R() * 5) * 24, c: COL[c], m: i % 5, g: c === 3 || c === 5 ? '#7c1f2b' : '#f0cf80'}); x += w + 3; i++; } return o; })();
const st = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.sin(q) * r).toFixed(1)} ${(-Math.cos(q) * r).toFixed(1)}`; }).join('') + 'Z';
const Motif: React.FC<{m: number; w: number; h: number; g: string; d: string}> = ({m, w, h, g, d}) => {
  const c = w / 2, r = w * 0.34, L = [];
  if (m === 0) for (let i = 0; i < 5; i++) L.push(<path key={i} d={st(8, r, r * 0.66)} transform={`translate(${c} ${h * (0.26 + i * 0.12)})`} />);
  if (m === 1) L.push(<path key="a" d={`M${c} ${h * 0.24}C${c - r * 1.2} ${h * 0.36} ${c - r * 1.2} ${h * 0.64} ${c} ${h * 0.76}C${c + r * 1.2} ${h * 0.64} ${c + r * 1.2} ${h * 0.36} ${c} ${h * 0.24}Z`} />, <path key="b" d={st(8, r * 0.72, r * 0.45)} fill={d} transform={`translate(${c} ${h * 0.5})`} />, <circle key="c" cx={c} cy={h * 0.38} r={r * 0.22} fill={d} />, <circle key="d" cx={c} cy={h * 0.62} r={r * 0.22} fill={d} />);
  if (m === 2) for (let i = 0; i < 9; i++) L.push(<path key={i} d={`M${c - r} ${h * (0.24 + i * 0.06)}l${r} ${-r * 0.8}l${r} ${r * 0.8}`} fill="none" stroke={g} strokeWidth={6} />);
  if (m === 3) L.push(<path key="a" d={`M${c} ${h * 0.22}V${h * 0.78}`} stroke={g} strokeWidth={5} />, ...[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${c} ${h * (0.3 + i * 0.105)})`}><path d={`M0 0C${-r} ${-r * 0.2} ${-r} ${-r} ${-r * 0.7} ${-r * 1.3}C${-r * 0.1} ${-r} 0 ${-r * 0.5} 0 0Z`} /><path d={`M0 0C${r} ${-r * 0.2} ${r} ${-r} ${r * 0.7} ${-r * 1.3}C${r * 0.1} ${-r} 0 ${-r * 0.5} 0 0Z`} /></g>));
  if (m === 4) for (let i = 0; i < 4; i++) L.push(<g key={i} transform={`translate(${c} ${h * (0.28 + i * 0.15)})`}><circle r={r} fill="none" stroke={g} strokeWidth={5} /><path d={st(6, r * 0.7, r * 0.36)} /></g>);
  return <g fill={g}>{L}</g>;
};
export const M433MushafSpinesWave: React.FC = () => {
  const t = useT(), SH = 940;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ead0" /><stop offset="1" stopColor="#e7cf9f" /></linearGradient>
          <linearGradient id="rd"><stop offset="0" stopColor="#000" stopOpacity={0.42} /><stop offset="0.28" stopColor="#fff" stopOpacity={0.26} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.48} /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4e2a" /><stop offset="1" stopColor="#4d2614" /></linearGradient>
          <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1208" stopOpacity={0} /><stop offset="1" stopColor="#2a1208" stopOpacity={0.55} /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={Array.from({length: 13}, (_, i) => Array.from({length: 4}, (_, j) => { const x = i * 160 + (j % 2) * 80, y = 40 + j * 110; return `M${x} ${y - 44}L${x + 44} ${y}L${x} ${y + 44}L${x - 44} ${y}Z`; }).join('')).join('')} fill="none" stroke="#d9bb84" strokeWidth={3} opacity={0.4} />
        {BK.map((b, i) => {
          const u = (b.x + b.w / 2) / W, k = 0.5 + 0.5 * wave(t, 2, -u * 1.0), k2 = wave(t, 1, u * 1 + 0.2), up = 210 * k ** 1.5 + 18 * k2, y = SH - b.h - up + 60;
          return (
            <g key={i} transform={`translate(${b.x} ${y})`}>
              <rect x={7} y={8} width={b.w} height={b.h + up} fill="#2a1208" opacity={0.25} rx={8} />
              <path d={`M0 14Q0 0 12 0H${b.w - 12}Q${b.w} 0 ${b.w} 14V${b.h + 330}H0Z`} fill={b.c[0]} /><path d={`M4 6Q${b.w / 2} -9 ${b.w - 4} 6`} stroke="#fff4d6" strokeWidth={7} fill="none" />
              {[0.045, 0.075, 0.15, 0.83, 0.905, 0.935].map((v, q) => <rect key={v} y={b.h * v} width={b.w} height={q % 3 === 1 ? 14 : 6} fill={b.g} />)}
              <path d={Array.from({length: Math.floor(b.w / 13)}, (_, q) => `M${7 + q * 13} ${b.h * 0.117}l5 -8l5 8l-5 8ZM${7 + q * 13} ${b.h * 0.872}l5 -8l5 8l-5 8Z`).join('')} fill={b.g} />
              <Motif m={b.m} w={b.w} h={b.h} g={b.g} d={b.c[1]} />
              <rect width={b.w} height={b.h + 330} fill="url(#rd)" rx={8} />
              {k > 0.9 && <rect width={b.w} height={b.h} fill="#fff6d0" opacity={(k - 0.9) * 1.4} rx={8} />}
            </g>
          );
        })}
        <rect y={760} width={W} height={SH - 760} fill="url(#dp)" />
        <rect y={SH} width={W} height={H - SH} fill="url(#wd)" /><rect y={SH - 8} width={W} height={20} fill="#c98350" /><path d={`M0 ${SH - 6}H${W}`} stroke="#ffd9a0" strokeWidth={4} opacity={0.7} />
        <path d={Array.from({length: 25}, (_, i) => `M${i * 80} ${SH + 76}l40 -34l40 34l-40 34Z`).join('')} fill="none" stroke="#e0a45a" strokeWidth={5} /><path d={Array.from({length: 25}, (_, i) => `M${i * 80 + 40} ${SH + 62}l14 14l-14 14l-14 -14Z`).join('')} fill="#f0cf80" />
      </svg>
    </AbsoluteFill>
  );
};
