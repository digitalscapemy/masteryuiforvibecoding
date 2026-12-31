import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const CX = 1160, CY = 690, K = 0.42;
const g = (a: number, q: number, z = 0) => [CX + Math.cos(a) * q, CY + Math.sin(a) * q * K - z];
const s = (p: number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const r = mulberry32(17);
const ROCK = Array.from({length: 22}, () => ({x: r() * W, y: 520 + r() * 540, q: 10 + r() * 34})).filter((p) => Math.hypot(p.x - CX, (p.y - CY) / K) > 700).sort((a, b) => a.y - b.y);
/** Kunci gergasi sebagai jarum jam matahari: matahari berpusing, bayang kunci menyapu penanda batu. */
export const Y025KeySundial: React.FC = () => {
  const t = useT(), sa = TAU * t + 0.6, sh = sa + Math.PI, L = 0.95;
  // Kunci berdiri: koordinat (u mendatar, z tegak); bayang = projeksi arah sh
  const PRO: [number, number][] = [[-24, 0], [24, 0], [24, 60], [92, 60], [92, 100], [56, 100], [56, 128], [92, 128], [92, 168], [24, 168], [24, 330], [-24, 330]];
  const ux = Math.cos(0), shp = (u: number, z: number) => [CX + u * ux + Math.cos(sh) * z * L, CY + Math.sin(sh) * z * L * K];
  const ringS = (q: number) => Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return s(shp(Math.cos(a) * q, 430 + Math.sin(a) * q)); }).join('L');
  return (
    <AbsoluteFill style={{background: '#f0b48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb6c9" /><stop offset="0.7" stopColor="#cfe3d8" /><stop offset="1" stopColor="#ffe2bd" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c69a" /><stop offset="0.4" stopColor="#e89a6b" /><stop offset="1" stopColor="#c96f48" /></linearGradient>
          <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b283" /><stop offset="1" stopColor="#e39a6c" /></linearGradient>
          <linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e58f62" /><stop offset="1" stopColor="#d97f55" /></linearGradient>
          <linearGradient id="tp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0d6" /><stop offset="1" stopColor="#f0cfa4" /></linearGradient>
          <linearGradient id="k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f8fa0" /><stop offset="0.45" stopColor="#237888" /><stop offset="1" stopColor="#155766" /></linearGradient>
        </defs>
        <rect width={W} height={520} fill="url(#sk)" />
        {[[260, 150, 1], [760, 90, 0.7], [1640, 200, 0.9]].map(([x, y, q], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${y}) scale(${q})`} d="M-150 20C-150 -8 -110 -14 -92 -6C-80 -42 -22 -46 -4 -16C26 -36 70 -20 70 4C110 -6 150 4 146 20Z" fill="#fff" opacity={0.75} />)}
        <path d="M0 470L180 380L330 440L520 330L700 440L860 390L1010 450L1010 540H0Z" fill="#cf8a72" opacity={0.65} /><path d="M520 330L700 440L640 470L560 420Z" fill="#a9635a" opacity={0.5} /><path d="M1300 470L1480 360L1600 430L1760 350L1920 440V540H1300Z" fill="#cf8a72" opacity={0.6} />
        <path d="M0 500C300 430 620 520 900 480C1200 440 1500 520 1920 460V700H0Z" fill="url(#d1)" /><path d="M0 560C400 490 760 600 1200 540C1500 500 1700 560 1920 530V800H0Z" fill="url(#d2)" />
        <path d="M0 620C500 560 900 640 1300 600C1600 574 1800 610 1920 600V1080H0Z" fill="url(#gd)" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-100 + (i % 3) * 60} ${740 + i * 34}Q${280 + (i % 4) * 60} ${716 + i * 34} ${620 - (i % 2) * 60} ${744 + i * 35}`} stroke="#b9623e" strokeWidth={4} fill="none" opacity={0.28} />)}
        {ROCK.map((p, i) => <g key={i}><ellipse cx={p.x - Math.cos(sa) * p.q * 0.8} cy={p.y - Math.sin(sa) * p.q * 0.3} rx={p.q * 1.3} ry={p.q * 0.4} fill="#8f4326" opacity={0.45} /><path d={`M${p.x - p.q} ${p.y}L${p.x - p.q * 0.5} ${p.y - p.q * 0.9}L${p.x + p.q * 0.4} ${p.y - p.q}L${p.x + p.q} ${p.y}Z`} fill="#c97a55" /><path d={`M${p.x + p.q * 0.4} ${p.y - p.q}L${p.x + p.q} ${p.y}H${p.x + p.q * 0.1}Z`} fill="#9b5238" /></g>)}
        {/* pelantar */}
        {[[610, 0, '#b9623e', '#d98a5f'], [560, 26, '#c98a5c', 'url(#tp)']].map(([q, z, a, b], i) => <g key={i}><path d={`M${CX - (q as number)} ${CY - (z as number)}v26A${q} ${(q as number) * K} 0 0 0 ${CX + (q as number)} ${CY + 26 - (z as number)}v-26Z`} fill={a as string} /><ellipse cx={CX} cy={CY - (z as number)} rx={q as number} ry={(q as number) * K} fill={b as string} /></g>)}
        <g transform="translate(0 -26)">
          <ellipse cx={CX} cy={CY} rx={500} ry={500 * K} fill="none" stroke="#c98a5c" strokeWidth={5} /><ellipse cx={CX} cy={CY} rx={330} ry={330 * K} fill="none" stroke="#c98a5c" strokeWidth={3} strokeDasharray="14 10" />
          {Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU; return i % 4 ? <path key={i} d={`M${s(g(a, 470))}L${s(g(a, 492))}`} stroke="#c98a5c" strokeWidth={4} /> : null; })}
          <path d={'M' + PRO.map(([u, z]) => s(shp(u, z))).join('L') + 'Z'} fill="#7a4a3a" opacity={0.5} /><path d={`M${ringS(112)}ZM${ringS(58)}Z`} fillRule="evenodd" fill="#7a4a3a" opacity={0.5} />
          {/* penanda batu */}
          {Array.from({length: 12}, (_, i) => (i / 12) * TAU).sort((a, b) => Math.sin(a) - Math.sin(b)).filter((a) => Math.sin(a) < 0.05).map((a) => <Stone key={a} a={a} sh={sh} />)}
        </g>
        {/* kunci */}
        <g transform={`translate(${CX} ${CY - 26})`}>
          <ellipse rx={70} ry={26} fill="#5b3428" opacity={0.6} />
          <path d={'M' + PRO.map(([u, z]) => `${u + 16} ${-z - 6}`).join('L') + 'Z'} fill="#0f4552" /><path d="M16 -548A112 112 0 1 1 15.9 -548ZM16 -488A58 58 0 1 0 16.1 -488Z" transform="translate(0 0)" fillRule="evenodd" fill="#0f4552" />
          <path d={'M' + PRO.map(([u, z]) => `${u} ${-z}`).join('L') + 'Z'} fill="url(#k)" /><path d="M0 -542A112 112 0 1 1 -0.1 -542ZM0 -488A58 58 0 1 0 0.1 -488Z" fillRule="evenodd" fill="url(#k)" /><path d="M-15 -320V-14M-96 -430A96 96 0 0 1 -10 -526" stroke="#a7e2e2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
          <rect x={-46} y={-342} width={92} height={26} rx={8} fill="#ffcf6b" /><rect x={-46} y={-342} width={92} height={9} rx={4} fill="#fff0c0" />
        </g>
        <g transform="translate(0 -26)">{Array.from({length: 12}, (_, i) => (i / 12) * TAU).sort((a, b) => Math.sin(a) - Math.sin(b)).filter((a) => Math.sin(a) >= 0.05).map((a) => <Stone key={a} a={a} sh={sh} />)}</g>
        {Array.from({length: 24}, (_, i) => { const u = (i * 0.0719 + t * (1 + (i % 2))) % 1; return <ellipse key={i} cx={-40 + u * 2000} cy={760 + ((i * 83) % 300) + wave(u, 2, i * 0.3) * 14} rx={5} ry={3} fill="#ffe6c6" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
const Stone: React.FC<{a: number; sh: number}> = ({a, sh}) => { const [x, y] = g(a, 430), hit = Math.max(0, Math.cos(a - sh)) ** 40, big = Math.round((a / TAU) * 12) % 3 === 0, h = big ? 74 : 48, w = big ? 26 : 19; return <g><path d={`M${x - w} ${y}L${x + w} ${y}L${x + w + Math.cos(sh) * h} ${y + Math.sin(sh) * h * K}L${x - w + Math.cos(sh) * h} ${y + Math.sin(sh) * h * K}Z`} fill="#7a4a3a" opacity={0.4} /><path d={`M${x - w} ${y}V${y - h}L${x + w * 0.4} ${y - h - 8}V${y}Z`} fill={hit > 0.4 ? '#ffd97a' : '#f7dcb4'} /><path d={`M${x + w * 0.4} ${y}V${y - h - 8}L${x + w} ${y - h + 4}V${y}Z`} fill={hit > 0.4 ? '#e6a63c' : '#c98a62'} /></g>; };
