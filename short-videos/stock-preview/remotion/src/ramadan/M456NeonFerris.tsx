import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Roda Ferris neon dengan kabin tanglung, lampu berlari, bandar malam dan pantulan lantai basah. */
const CX = 1230, CY = 480, R = 360, GY = 900, N = 12;
const C = ['#ff4fa3', '#35e7ff', '#ffc84a'];
const Neon: React.FC<{d: string; c: string; w?: number; o?: number}> = ({d, c, w = 5, o = 1}) => (
  <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <path d={d} strokeWidth={w * 7} opacity={0.09} /><path d={d} strokeWidth={w * 3.4} opacity={0.22} /><path d={d} strokeWidth={w} /><path d={d} strokeWidth={w * 0.4} stroke="#fff" opacity={0.85} />
  </g>
);
const circ = (r: number) => `M${CX + r} ${CY}A${r} ${r} 0 1 1 ${CX - r} ${CY}A${r} ${r} 0 1 1 ${CX + r} ${CY}`;
const LAN = 'M0 -26V-14M-20 6L-13 -14H13L20 6V44L12 58H-12L-20 44ZM-20 6H20M-20 44H20M0 6V44M0 58V70M-8 64H8';
const star = (n: number, R1: number, r: number, ro = 0) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU + ro, q = i % 2 ? r : R1; return `${(CX + Math.cos(a) * q).toFixed(1)} ${(CY + Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'Z';
const CITY = (() => { const r = mulberry32(31); let x = -20; const o: {x: number; w: number; h: number; win: [number, number, number][]}[] = []; while (x < W) { const w = 60 + r() * 90, h = 70 + r() * 210; o.push({x, w, h, win: Array.from({length: Math.floor((w * h) / 1500)}, () => [x + 10 + r() * (w - 22), GY - h + 14 + r() * (h - 30), r()] as [number, number, number])}); x += w + r() * 14; } return o; })();
const Wheel: React.FC<{t: number}> = ({t}) => {
  const rot = (t / 4) * TAU;
  return (
    <g>
      <Neon d={`M${CX} ${CY}L${CX - 190} ${GY}M${CX} ${CY}L${CX + 190} ${GY}M${CX - 92} 690H${CX + 92}M${CX - 132} 780L${CX + 92} 690M${CX + 132} 780L${CX - 92} 690`} c="#9b6bff" w={8} />
      <Neon d={Array.from({length: N}, (_, i) => { const a = rot + (i / N) * TAU; return `M${CX + Math.cos(a) * 60} ${CY + Math.sin(a) * 60}L${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R}`; }).join('')} c="#7a4dff" w={3} />
      <Neon d={star(12, R - 6, 250, rot)} c="#35e7ff" w={3.5} /><Neon d={star(12, 236, 160, rot + TAU / 24)} c="#ff4fa3" w={3.5} /><Neon d={star(8, 130, 78, -rot)} c="#ffc84a" w={4} />
      <Neon d={circ(R)} c="#ff4fa3" w={6} /><Neon d={circ(R - 26)} c="#ff8ac4" w={2.5} o={0.8} />
      {Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU, on = Math.max(0, wave(t, 6, -i / 12)) ** 3; return <g key={i} transform={`translate(${CX + Math.cos(a) * (R - 13)} ${CY + Math.sin(a) * (R - 13)})`} fill="#fff3b8"><circle r={13} opacity={on * 0.3} /><circle r={4.2} opacity={0.3 + 0.7 * on} /></g>; })}
      {Array.from({length: N}, (_, i) => { const a = rot + (i / N) * TAU, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R, c = C[i % 3]; return <g key={i} transform={`translate(${x} ${y + 24}) rotate(${7 * wave(t, 2, (i % 3) / 3)} 0 -24)`}><path d="M-20 6L-13 -14H13L20 6V44L12 58H-12L-20 44Z" fill={c} opacity={0.35 + 0.12 * wave(t, 3, (i % 3) / 3)} /><ellipse cy={26} rx={9} ry={14} fill="#fff" opacity={0.75} /><Neon d={LAN} c={c} w={4} /></g>; })}
      <circle cx={CX} cy={CY} r={34} fill="#1b0f3d" /><Neon d={circ(34)} c="#ffc84a" w={6} />
      <path transform={`translate(${CX} ${CY})`} d="M8 -20A22 22 0 1 0 20 12A18 18 0 1 1 8 -20Z" fill="#fff0b8" />
    </g>
  );
};

export const M456NeonFerris: React.FC = () => {
  const t = useT(), fl = (k: number) => 0.8 + 0.2 * wave(t, 5, k);
  const dome = `M250 ${GY}V730H610V${GY}M290 730C290 610 400 590 430 520C460 590 570 610 570 730M430 520V474M210 ${GY}V560L228 510L246 560V${GY}M614 ${GY}V560L632 510L650 560V${GY}M210 620H246M614 620H650M210 700H246M614 700H650M390 ${GY}V810C390 780 430 760 430 750C430 760 470 780 470 810V${GY}M300 ${GY}V820Q320 790 340 820V${GY}M520 ${GY}V820Q540 790 560 820V${GY}`;
  const scene = (
    <g>
      {CITY.map((b, i) => <g key={i}><rect x={b.x} y={GY - b.h} width={b.w} height={b.h} fill={i % 2 ? '#1a1145' : '#20144f'} />{b.win.map((w, k) => <rect key={k} x={w[0]} y={w[1]} width={7} height={10} fill={k % 3 ? '#ffb35c' : '#6fd9ff'} opacity={w[2] > 0.35 ? 0.35 + 0.2 * wave(t, 1, w[2] * 9) : 0} />)}</g>)}
      <path d={`M250 ${GY}V730H610V${GY}ZM290 730C290 610 400 590 430 520C460 590 570 610 570 730Z`} fill="#130b36" />
      <Neon d={dome} c="#35e7ff" w={4} o={fl(0.1)} /><Neon d="M438 446A20 20 0 1 0 448 470A16 16 0 1 1 438 446" c="#ffc84a" w={4} />
      <Wheel t={t} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#0d0730'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0628" /><stop offset=".6" stopColor="#2a1163" /><stop offset="1" stopColor="#7a1f7d" /></linearGradient>
          <radialGradient id="ha"><stop offset="0" stopColor="#ff4fa3" stopOpacity=".42" /><stop offset=".6" stopColor="#7a4dff" stopOpacity=".16" /><stop offset="1" stopColor="#7a4dff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0730" stopOpacity=".35" /><stop offset="1" stopColor="#070320" stopOpacity=".95" /></linearGradient>
          <clipPath id="gd"><rect y={GY} width={W} height={H - GY} /></clipPath>
        </defs>
        <rect width={W} height={GY} fill="url(#sk)" /><circle cx={CX} cy={CY} r={640} fill="url(#ha)" />
        {scene}
        <g clipPath="url(#gd)"><rect y={GY} width={W} height={H - GY} fill="#140a3a" /><g transform={`translate(0 ${GY * 1.5}) scale(1 -.5)`} opacity={0.6}><Wheel t={t} /><Neon d={dome} c="#35e7ff" w={5} /></g>
          <rect y={GY} width={W} height={H - GY} fill="url(#fd)" />
          {Array.from({length: 40}, (_, i) => <rect key={i} x={((i * 337) % 1900) + 24 * wave(t, 1, i * 0.27)} y={GY + 8 + (i * 41) % 168} width={60 + (i * 71) % 190} height={2.5} rx={1} fill={C[i % 3]} opacity={0.2 + 0.14 * wave(t, 2, i * 0.13)} />)}</g>
        <path d={`M0 ${GY}H${W}`} stroke="#ff8ac4" strokeWidth={2} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
