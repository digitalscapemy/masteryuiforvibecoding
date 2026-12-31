import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 3D berlorek: tin tomato meluncur turun gelungsur pilin mengelilingi tiang keluli. */
const CX = 1240, R = 330, PER = 0.3, PITCH = 330, SEG = 40, N = 7; // N tin setiap pusingan
const pos = (th: number, r = R) => ({x: CX + Math.sin(th) * r, y: -260 + (th / TAU) * PITCH + Math.cos(th) * r * PER, z: Math.cos(th)});
const TURNS = 5;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const lite = (z: number, x: number) => Math.max(0, Math.min(1, 0.42 + 0.3 * z - 0.36 * x));
const Can: React.FC<{th: number; spin: number}> = ({th, spin}) => {
  const p = pos(th), s = 1 + p.z * 0.12, w = 58, h = 128, l = lite(p.z, Math.sin(th));
  const ic = [0, 1, 2].map((k) => { const a = spin + (k * TAU) / 3; return {x: Math.sin(a) * w, c: Math.cos(a)}; }).filter((q) => q.c > 0.05);
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
      <ellipse cx={8} cy={2} rx={w + 10} ry={20} fill="#0d1f3a" opacity={0.35} />
      <path d={`M${-w} ${-h}V-2A${w} 17 0 0 0 ${w} -2V${-h}Z`} fill="url(#can)" /><path d={`M${-w} ${-h + 20}A${w} 17 0 0 0 ${w} ${-h + 20}V-20A${w} 17 0 0 1 ${-w} -20Z`} fill="url(#lab)" />
      <path d={`M${-w} ${-h + 34}A${w} 17 0 0 0 ${w} ${-h + 34}M${-w} -34A${w} 17 0 0 0 ${w} -34`} stroke="#ffd98a" strokeWidth={5} fill="none" />
      {ic.map((q, i) => <g key={i} transform={`translate(${q.x} ${-h / 2 + 13 * q.c + 3}) scale(${q.c} 1)`}><circle r={24} fill="#fff4dc" /><circle cy={3} r={16} fill="#e6392b" /><path d="M0 -12L-12 -17L-3 -8M0 -12L12 -17L3 -8M0 -12V-20" stroke="#2f8f4e" strokeWidth={5} strokeLinecap="round" fill="none" /></g>)}
      <ellipse cy={-h} rx={w} ry={17} fill="#f3f7fa" /><ellipse cy={-h + 1} rx={w - 8} ry={13} fill="#b9c7d2" /><ellipse cy={-h + 2.5} rx={w - 18} ry={9} fill="#dfe8ee" /><path d={`M${-w + 16} ${-h + 28}V-26`} stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      <path d={`M${-w} ${-h}V-2A${w} 17 0 0 0 ${w} -2V${-h}A${w} 17 0 0 0 ${-w} ${-h}Z`} fill="#0d2347" opacity={0.5 * (1 - l) * 0.9} />
    </g>
  );
};

export const F470CanHelix: React.FC = () => {
  const t = useT(), step = TAU / N, adv = t * step * 10;
  const seg: {z: number; e: React.ReactNode}[] = [];
  for (let i = 0; i < SEG * TURNS; i++) {
    const a = (i / SEG) * TAU, b = ((i + 1.06) / SEG) * TAU, q = [pos(a, R - 88), pos(b, R - 88), pos(b, R + 88), pos(a, R + 88)], l = lite(q[0].z, Math.sin(a));
    const pt = (o: {x: number; y: number}, d = 0) => `${o.x.toFixed(1)} ${(o.y + d).toFixed(1)}`;
    seg.push({z: Math.cos((a + b) / 2), e: <g key={i}>{true ? null : <path d={`M${pt(q[0], -46)}L${pt(q[1], -46)}L${pt(q[1])}L${pt(q[0])}Z`} fill={mix([30, 62, 110], [150, 196, 226], l * 0.8)} />}
      <path d={`M${q.map((o) => pt(o)).join('L')}Z`} fill={mix([44, 88, 146], [206, 232, 246], l)} />
      <path d={`M${pt(q[3], -34)}L${pt(q[2], -34)}L${pt(q[2], 22)}L${pt(q[3], 22)}Z`} fill={Math.cos(a) > 0 ? mix([196, 92, 40], [255, 190, 92], l) : mix([110, 60, 50], [190, 120, 80], l)} opacity={1} />
      {i % 5 === 0 && Math.cos(a) > 0.05 && <circle cx={q[3].x} cy={q[3].y - 6} r={5} fill="#7a3a1c" />}</g>});
  }
  const cans = Array.from({length: N * TURNS + 1}, (_, i) => i * step + (adv % step)).map((th) => ({th, z: Math.cos(th)}));
  const layer = (f: boolean) => <g>{seg.filter((s) => s.z >= 0 === f).map((s) => s.e)}{cans.filter((c) => c.z >= 0 === f).sort((a, b) => pos(a.th).y - pos(b.th).y).map((c) => <Can key={c.th} th={c.th} spin={c.th * 1 + TAU * t * 0} />)}</g>;
  // lukis ikut pusingan supaya lilitan atas tak menindih yang bawah secara salah
  const order = Array.from({length: TURNS * 2 + 1}, (_, k) => k); // setiap separuh pusingan
  const half = (k: number) => { const a0 = (k - 0.5) * Math.PI, a1 = a0 + Math.PI; const s = seg.filter((_, i) => { const a = ((i + 0.5) / SEG) * TAU; return a >= a0 && a < a1; }), c = cans.filter((q) => q.th >= a0 && q.th < a1); const rail = k % 2 === 0; return <g key={k}>{s.map((q) => q.e)}{c.sort((a, b) => pos(a.th).y - pos(b.th).y).map((q) => <Can key={q.th} th={q.th} spin={q.th} />)}{rail && <g>{Array.from({length: SEG * TURNS}, (_, i) => i).filter((i) => { const a = ((i + 0.5) / SEG) * TAU; return a >= a0 && a < a1; }).map((i) => { const a = (i / SEG) * TAU, b = ((i + 1.06) / SEG) * TAU, p = pos(a, R + 88), q = pos(b, R + 88), l = lite(Math.cos(a), Math.sin(a)); return <path key={i} d={`M${p.x} ${p.y - 34}L${q.x} ${q.y - 34}L${q.x} ${q.y + 22}L${p.x} ${p.y + 22}Z`} fill={mix([196, 92, 40], [255, 190, 92], l)} />; })}</g>}</g>; };
  void layer;
  return (
    <AbsoluteFill style={{background: '#16325c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.4" r="0.85"><stop offset="0" stopColor="#3f77b5" /><stop offset="0.5" stopColor="#1f4680" /><stop offset="1" stopColor="#0c1f42" /></radialGradient>
          <linearGradient id="can"><stop offset="0" stopColor="#7f93a3" /><stop offset="0.25" stopColor="#ffffff" /><stop offset="0.6" stopColor="#b9c7d2" /><stop offset="1" stopColor="#5b6f82" /></linearGradient>
          <linearGradient id="lab"><stop offset="0" stopColor="#a81e1e" /><stop offset="0.28" stopColor="#ff6a4d" /><stop offset="0.6" stopColor="#dc3226" /><stop offset="1" stopColor="#8a1420" /></linearGradient>
          <linearGradient id="pole"><stop offset="0" stopColor="#3a5f8c" /><stop offset="0.3" stopColor="#e6f2fa" /><stop offset="0.55" stopColor="#8fb1cf" /><stop offset="1" stopColor="#1d3a63" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0ff" stopOpacity="0.22" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[200, 430, 660].map((x, i) => <path key={i} d={`M${x} -20L${x - 170} 1100H${x + 210}L${x + 60} -20Z`} fill="url(#bm)" opacity={0.6 + 0.3 * wave(t, 1, i * 0.3)} />)}
        <g opacity={0.35}>{Array.from({length: 5}, (_, i) => <path key={i} d={`M${60 + i * 170} 1080V${780 - i * 30}H${190 + i * 170}V1080`} fill="#0c1f42" />)}<path d="M0 720H820" stroke="#0c1f42" strokeWidth={26} /></g>
        {order.filter((k) => k % 2 === 1).map(half)}
        <rect x={CX - 62} y={-20} width={124} height={H + 40} fill="url(#pole)" />{[120, 450, 780, 1010].map((y) => <g key={y}><rect x={CX - 72} y={y} width={144} height={22} rx={6} fill="url(#pole)" /><rect x={CX - 72} y={y + 17} width={144} height={7} fill="#1d3a63" opacity={0.5} /></g>)}
        {order.filter((k) => k % 2 === 0).map(half)}
      </svg>
    </AbsoluteFill>
  );
};
