import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cetakan lino hijau: rumah teres di bukit, asap cerobong berpilin, awan beralur bergerak dan tingkap padam. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const G = '#143d32', C = '#efe8d2', M = '#5f8f74';
const gou = (seed: number, x: number, y: number, w: number, h: number, n: number, l: number) => { const r = mulberry32(seed); let s = ''; for (let i = 0; i < n; i++) { const a = x + r() * w, b = y + r() * h, q = l * (0.5 + r()); s += `M${a.toFixed(0)} ${b.toFixed(0)}l${q.toFixed(0)} ${(-q * 0.22).toFixed(0)}l${(-q * 0.1).toFixed(0)} 5l${(-q * 0.9).toFixed(0)} ${(q * 0.22).toFixed(0)}Z`; } return s; };
const HS = seq(8).map((i) => ({x: -40 + i * 254, y: 860 - i * 40, k: i}));
const GB = [gou(3, 0, 0, 252, 380, 26, 24), gou(5, 0, 0, 252, 380, 22, 30), gou(8, 0, 0, 252, 380, 30, 20)], RF = gou(12, 8, 0, 236, 96, 20, 20), GD = gou(14, 0, 760, 1920, 330, 330, 54);
const CLD = (s: number) => { const r = mulberry32(s); return seq(8).map((i) => { const y = i * 17, w = (1 - Math.abs(i - 4) / 5) * 220 * (0.8 + r() * 0.4), o = (r() - 0.5) * 50; return `M${o - w} ${y}Q${o} ${y - 16} ${o + w} ${y}Q${o} ${y + 7} ${o - w} ${y}Z`; }).join(''); };
const CD = [CLD(3), CLD(7), CLD(11)];

export const W288LinocutTerrace: React.FC = () => {
  const t = useT();
  const off = (i: number) => { const a = 0.1 + i * 0.055, b = 0.6 + i * 0.045; return ss(a, a + 0.015, t) - ss(b, b + 0.03, t); };
  return (
    <AbsoluteFill style={{background: '#efe8d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} />{seq(23).map((i) => <path key={i} d={`M${-40} ${30 + i * 26}Q${480} ${18 + i * 26 + wave(t, 1, i * 0.1) * 5} 960 ${32 + i * 26}T1960 ${26 + i * 26}`} stroke={M} strokeWidth={3 + (i % 3) * 2.4} fill="none" strokeDasharray={`${120 + (i * 47) % 160} ${26 + (i * 13) % 40}`} strokeDashoffset={i * 60} opacity={0.5} />)}
        <circle cx={420} cy={250} r={134} fill={C} /><circle cx={420} cy={250} r={112} fill={G} />{seq(11).map((i) => { const y = -90 + i * 18, w = Math.sqrt(112 * 112 - y * y) - 8; return <path key={i} d={`M${420 - w} ${250 + y}H${420 + w}`} stroke={C} strokeWidth={2 + i * 0.75} />; })}{seq(28).map((i) => <path key={i} transform={`rotate(${i * 360 / 28 + t * 360 / 28 * 2} 420 250)`} d={`M420 ${250 - 148}l5 ${-26 - (i % 2) * 22}h-10z`} fill={G} />)}
        {[[0.1, 130, 1], [0.48, 210, 0.8], [0.8, 70, 1.15]].map(([p, y, s], i) => <g key={i} transform={`translate(${-420 + fr(p + t) * 2760} ${y}) scale(${s})`}><path d="M-230 66Q-250 -10 0 -22Q250 -10 230 66Q250 140 0 140Q-250 140 -230 66Z" fill={C} /><path d={CD[i]} fill={G} /></g>)}
        <path d="M0 640L260 540L560 600L900 460L1240 540L1560 400L1920 470V900H0Z" fill={G} /><path d={gou(21, 0, 470, 1920, 330, 170, 60)} fill={C} opacity={0.9} />
        {HS.map((h, i) => { const o = off(i), hh = 380; return <g key={i} transform={`translate(${h.x} ${h.y - hh})`}>
          {seq(5).map((q) => { const u = fr(t * 2 + q / 5 + i * 0.13), a = 1 - o; return <path key={q} transform={`translate(${196 + u * 70 + wave(u, 1, i * 0.2) * 18} ${-168 - u * 190}) rotate(${u * 200 + q * 60}) scale(${(0.4 + u) * Math.sin(u * Math.PI) * a})`} d="M-26 0A26 26 0 1 1 6 25L2 15A15 15 0 1 0 -15 0A10 10 0 1 0 0 -7" stroke={G} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
          <path d={`M0 0L126 -104L252 0Z`} fill={G} stroke={C} strokeWidth={6} /><g transform="translate(0 -96)"><clipPath id={`t${i}`}><path d="M10 92L126 2L242 92Z" /></clipPath><path d={RF} fill={C} clipPath={`url(#t${i})`} opacity={0.85} /></g><rect x={176} y={-164} width={42} height={116} fill={G} stroke={C} strokeWidth={5} /><path d={`M176 -140h42M176 -118h42M176 -96h42`} stroke={C} strokeWidth={4} /><rect x={168} y={-174} width={58} height={16} fill={G} stroke={C} strokeWidth={4} />
          <rect x={0} y={0} width={252} height={hh + 60} fill={i % 2 ? M : G} stroke={C} strokeWidth={6} /><path d={GB[i % 3]} fill={C} opacity={i % 2 ? 0.85 : 0.7} />
          {[[28, 40], [146, 40], [146, 210]].map(([x, y], q) => <g key={q}><rect x={x - 8} y={y - 8} width={94} height={112} fill={G} stroke={C} strokeWidth={5} /><rect x={x} y={y} width={78} height={96} fill={mix(C, G, o)} /><path d={`M${x + 39} ${y}v96M${x} ${y + 48}h78`} stroke={o > 0.5 ? C : G} strokeWidth={6} />{o > 0.3 && <path d={`M${x + 8} ${y + 40}l24 -30M${x + 48} ${y + 88}l24 -30`} stroke={C} strokeWidth={4} opacity={o} />}<rect x={x - 14} y={y + 104} width={106} height={12} fill={C} /></g>)}
          <path d={`M28 ${hh}V240a42 42 0 0 1 84 0V${hh}Z`} fill={G} stroke={C} strokeWidth={6} /><path d={`M46 ${hh - 8}V264h48V${hh - 8}M70 264V${hh - 8}`} stroke={C} strokeWidth={4} fill="none" /><path d={`M22 ${hh}h98v18h-98zM14 ${hh + 18}h114v18h-114z`} fill={C} stroke={G} strokeWidth={5} /></g>; })}
        <path d="M0 876L1920 588V1080H0Z" fill={G} transform="translate(0 30)" /><path d="M0 900L1920 612V640L0 930Z" fill={C} transform="translate(0 20)" /><clipPath id="gd"><path d="M0 960L1920 670V1080H0Z" /></clipPath><path d={GD} fill={C} clipPath="url(#gd)" opacity={0.85} />
        {[260, 980, 1620].map((x, i) => { const y = 968 - x * 0.15; return <g key={x}><path d={`M${x} ${y + 40}V${y - 250}`} stroke={C} strokeWidth={24} /><path d={`M${x} ${y + 40}V${y - 250}`} stroke={G} strokeWidth={13} /><path d={`M${x - 28} ${y - 252}h56l-10 -58h-36z`} fill={mix(C, '#e8c05a', 0.5 + 0.3 * wave(t, 3, i * 0.3))} stroke={G} strokeWidth={8} /><path d={`M${x - 26} ${y - 310}L${x} ${y - 336}L${x + 26} ${y - 310}Z`} fill={G} stroke={C} strokeWidth={4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
