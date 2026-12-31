import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache dalaman: kabinet ubat bilik air, pintu cermin membuka seperti engsel (lebar menyempit), isi botol berkilau, titis paip dan tumbuhan. */
const r = mulberry32(290);
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const DAB = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, w: 60 + r() * 190, h: 10 + r() * 26, a: -10 + r() * 20, c: r() > 0.5 ? '#ffffff' : '#5fa796', o: 0.04 + r() * 0.07}));
const IT: [number, number, number, number, string, string, number][] = [[60, 250, 78, 150, '#f0893a', '#fff3df', 0], [160, 250, 62, 112, '#ffffff', '#58b09a', 1], [250, 250, 90, 84, '#e8607a', '#ffe3e6', 2], [368, 250, 58, 168, '#8fc7e6', '#ffffff', 3], [64, 500, 104, 92, '#f5c453', '#fff6da', 2], [184, 500, 60, 164, '#7a4a2a', '#fff3df', 0], [276, 500, 80, 122, '#58b09a', '#ffffff', 1], [378, 500, 62, 132, '#ffffff', '#e8607a', 3], [70, 742, 74, 140, '#c58ad8', '#ffffff', 3], [172, 742, 98, 104, '#ffffff', '#f0893a', 1], [288, 742, 66, 150, '#f0893a', '#ffffff', 0], [382, 742, 72, 96, '#58b09a', '#e4f7ef', 2]];
export const D290BathCabinet: React.FC = () => {
  const t = useT(), c = (t + 0.36) % 1, op = sm(0.06, 0.32, c) * (1 - sm(0.7, 0.96, c)), an = op * 2.0, dw = Math.cos(an), X = 1030, Y = 130, CW = 470, CHH = 790;
  const door = 470 * dw, sk = Math.sin(an) * 70, dr = (t * 3 + 0.2) % 1;
  const item = ([x, y, w, h, a, b, k]: (typeof IT)[0], i: number) => {const g = Math.max(0, wave(t, 2, i * 0.13)) ** 6; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-w / 2 + 8} y={-h + 6} width={w} height={h} rx={10} fill="#2f5c52" opacity={0.25} />{k === 0 ? <><rect x={-w / 2} y={-h + 24} width={w} height={h - 24} rx={13} fill={a} /><rect x={-w / 2 - 3} y={-h} width={w + 6} height={32} rx={8} fill={b} /><rect x={-w / 2} y={-h * 0.6} width={w} height={h * 0.34} fill={b} /><path d={`M${-w * 0.28} ${-h * 0.47}H${w * 0.24}M${-w * 0.28} ${-h * 0.36}H${w * 0.08}`} stroke={a} strokeWidth={7} strokeLinecap="round" /></> : k === 1 ? <><rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={a} /><rect x={-w / 2} y={-h} width={w} height={h * 0.28} rx={6} fill={b} /><path d={`M-7 ${-h * 0.56}h14v14h14v14h-14v14h-14v-14h-14v-14h14Z`} fill={b} /></> : k === 2 ? <><rect x={-w / 2} y={-h + 18} width={w} height={h - 18} rx={20} fill={a} /><rect x={-w / 2 + 5} y={-h} width={w - 10} height={28} rx={9} fill={b} /><circle cy={-h * 0.38} r={h * 0.2} fill={b} /></> : <><path d={`M${-w / 2} 0V${-h * 0.66}Q${-w / 2} ${-h * 0.8} ${-w * 0.16} ${-h * 0.82}V${-h * 0.92}H${w * 0.16}V${-h * 0.82}Q${w / 2} ${-h * 0.8} ${w / 2} ${-h * 0.66}V0Z`} fill={a} /><rect x={-w * 0.24} y={-h} width={w * 0.48} height={h * 0.1} rx={4} fill={b} /><rect x={-w / 2} y={-h * 0.5} width={w} height={h * 0.26} fill={b} /></>}<path d={`M${-w / 2 + 11} ${-h * 0.74}V${-18}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><path d="M0 -26C3 -7 7 -3 26 0C7 3 3 7 0 26C-3 7 -7 3 -26 0C-7 -3 -3 -7 0 -26Z" transform={`translate(${w * 0.36} ${-h * 0.86}) scale(${g})`} fill="#fff" /></g>;};
  return (
    <AbsoluteFill style={{background: '#a9dccd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="mi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6f6fa" /><stop offset="0.5" stopColor="#b5dbe6" /><stop offset="1" stopColor="#8fc3d4" /></linearGradient><clipPath id="dc"><path d={`M${X + 16} ${Y + 16}L${X + door - 16 * Math.sign(dw || 1)} ${Y + 16 + sk * 0.4}V${Y + CHH - 16 + sk * 0.6}L${X + 16} ${Y + CHH - 16}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#b3e2d3" />
        {/* jubin */}
        {Array.from({length: 13 * 5}, (_, i) => {const x = (i % 13) * 156 - 40 + (Math.floor(i / 13) % 2) * 78, y = 560 + Math.floor(i / 13) * 92; return <rect key={i} x={x} y={y} width={148} height={84} rx={9} fill={['#8fcfbc', '#9ad6c4', '#86c7b4'][(i * 7) % 3]} />;})}<rect y={540} width={W} height={20} fill="#f7efdd" />
        {DAB.map((d, i) => <rect key={i} x={-d.w / 2} y={-d.h / 2} width={d.w} height={d.h} rx={d.h / 2} fill={d.c} opacity={d.o} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`} />)}
        {/* cahaya tingkap */}
        <g opacity={0.22} fill="#fff6d8"><path d="M120 60H300L420 500H220Z" /><path d="M330 60H510L650 500H450Z" /></g>
        {/* kabinet */}
        <rect x={X - 30 + 26} y={Y - 30 + 34} width={CW + 60} height={CHH + 60} rx={22} fill="#2f5c52" opacity={0.3} /><rect x={X - 30} y={Y - 30} width={CW + 60} height={CHH + 60} rx={22} fill="#fbf4e4" /><rect x={X} y={Y} width={CW} height={CHH} fill="#dfeee0" /><rect x={X} y={Y} width={CW} height={44} fill="#2f5c52" opacity={0.18} /><rect x={X} y={Y} width={26} height={CHH} fill="#2f5c52" opacity={0.14} />
        {[250, 500, 742].map((y) => <g key={y}><rect x={X} y={Y + y} width={CW} height={18} fill="#fbf4e4" /><rect x={X} y={Y + y + 18} width={CW} height={14} fill="#2f5c52" opacity={0.2} /></g>)}
        <g transform={`translate(${X} ${Y})`}>{IT.map(item)}</g>
        {/* pintu */}
        {Math.abs(dw) > 0.015 && <g>
          <path d={`M${X} ${Y}L${X + door} ${Y + sk * 0.4 - Math.sin(an) * 40}V${Y + CHH + sk * 0.6}L${X} ${Y + CHH}Z`} fill={dw > 0 ? '#fff9ec' : '#efe4cb'} stroke="#d9c9a6" strokeWidth={5} strokeLinejoin="round" />
          {dw > 0 ? <><path d={`M${X + 22 * dw} ${Y + 24}L${X + door - 22 * dw} ${Y + 24 + sk * 0.38 - Math.sin(an) * 38}V${Y + CHH - 24 + sk * 0.57}L${X + 22 * dw} ${Y + CHH - 24}Z`} fill="url(#mi)" />{[[0.16, 0.36], [0.44, 0.52]].map(([p, q], i) => {const s = (wave(t, 1) * 0.04); return <path key={i} d={`M${X + door * (p + s + 0.16)} ${Y + 40}L${X + door * (q + s + 0.16)} ${Y + 40}L${X + door * (q + s - 0.1)} ${Y + CHH - 40}L${X + door * (p + s - 0.1)} ${Y + CHH - 40}Z`} fill="#fff" opacity={0.45} />;})}</> : <path d={`M${X + 20 * dw} ${Y + 26}L${X + door - 20 * dw} ${Y + 26 + sk * 0.38 - Math.sin(an) * 38}V${Y + CHH - 26 + sk * 0.57}L${X + 20 * dw} ${Y + CHH - 26}Z`} fill="#e2d3b2" />}
          <circle cx={X + door * 0.93} cy={Y + CHH * 0.5 + sk * 0.5} r={15} fill="#d98a3a" /><circle cx={X + door * 0.93 - 4} cy={Y + CHH * 0.5 + sk * 0.5 - 4} r={6} fill="#ffd9a4" />
        </g>}
        {/* sinki & paip */}
        <path d="M60 860H760Q770 1000 640 1080H180Q50 1000 60 860Z" fill="#fffaf0" /><path d="M60 860H760V884H60Z" fill="#e4dcc8" /><path d="M560 884H760Q770 1000 640 1080H520Q600 1000 560 884Z" fill="#2f5c52" opacity={0.1} />
        <path d="M410 860V690Q410 610 330 610T250 690V716" stroke="#c97c2e" strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M404 850V690Q404 624 334 624T262 690" stroke="#ffd9a4" strokeWidth={11} fill="none" strokeLinecap="round" /><rect x={376} y={820} width={70} height={42} rx={10} fill="#a8611c" /><path d="M452 740H512M512 712V768" stroke="#c97c2e" strokeWidth={22} strokeLinecap="round" />
        <path d="M0 -24C9 -8 17 0 17 10A17 17 0 0 1 -17 10C-17 0 -9 -8 0 -24Z" transform={`translate(250 ${752 + Math.max(0, dr - 0.45) ** 2 * 440}) scale(${Math.min(1, dr / 0.42) * (dr > 0.93 ? (1 - dr) / 0.07 : 1)})`} fill="#5fb4d8" />{dr < 0.3 && <ellipse cx={250} cy={872} rx={20 + dr * 260} ry={3 + dr * 20} fill="none" stroke="#5fb4d8" strokeWidth={5} opacity={1 - dr / 0.3} />}
        {/* gelas berus & tumbuhan */}
        <g transform="translate(650 858)">{[[-14, -170, '#e8607a', -7], [16, -156, '#58b09a', 9]].map(([x, h, c1, a], i) => <g key={i} transform={`rotate(${a})`}><rect x={+x - 7} y={+h} width={14} height={150} rx={7} fill={c1 as string} /><rect x={+x - 12} y={+h - 12} width={24} height={36} rx={5} fill="#fff" /></g>)}<path d="M-46 -96H46L36 0H-36Z" fill="#8fc7e6" opacity={0.85} /><path d="M-32 -84L-26 -12" stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" /></g>
        <g transform="translate(150 858)"><path d="M-50 -74H50L38 0H-38Z" fill="#e2806a" />{[-64, -38, -14, 12, 36, 62].map((a, i) => <path key={a} d="M0 0C-20 -50 -18 -120 0 -170C18 -120 20 -50 0 0Z" transform={`translate(0 -70) rotate(${a + wave(t, 2, i * 0.12) * 4}) scale(${0.82 + (i % 3) * 0.12})`} fill={['#3f8a6a', '#58a87f', '#2f7257'][i % 3]} />)}<path d="M-54 -80H54V-60H-54Z" fill="#c9644e" /></g>
      </svg>
    </AbsoluteFill>
  );
};
