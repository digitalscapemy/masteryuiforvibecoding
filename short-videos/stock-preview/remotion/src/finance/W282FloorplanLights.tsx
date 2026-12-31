import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pelan lantai dari atas pada waktu malam: lampu bilik padam satu demi satu mengikut titik gerakan, kemudian menyala semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
type RM = {p: number[][]; c: number[]; d: number; k: string};
const RMS: RM[] = [{p: [[160, 130], [560, 130], [560, 470], [160, 470]], c: [360, 300], d: 0, k: '#ffd36a'}, {p: [[560, 130], [860, 130], [860, 350], [560, 350]], c: [710, 240], d: 5, k: '#8fd6ff'}, {p: [[860, 130], [1220, 130], [1220, 540], [860, 540]], c: [1040, 335], d: 1, k: '#ffb86a'}, {p: [[160, 470], [430, 470], [430, 950], [160, 950]], c: [295, 710], d: 3, k: '#ffd36a'}, {p: [[560, 350], [860, 350], [860, 950], [430, 950], [430, 470], [560, 470]], c: [650, 690], d: 6, k: '#ffe6a0'}, {p: [[860, 540], [1220, 540], [1220, 950], [860, 950]], c: [1040, 745], d: 2, k: '#ffc27a'}];
const WL = 'M160 130H1220V950H160ZM560 130V230M560 320V470M560 350H640M740 350H860M860 130V200M860 300V540M160 470H300M390 470H560M430 470V600M430 700V950M860 540H960M1060 540H1220M860 540V640M860 740V950';
const DRS = [[560, 230, 90, 90, 0], [640, 350, 0, 100, 1], [860, 200, 90, 100, 0], [300, 470, 0, 90, 1], [430, 600, 90, 100, 1], [960, 540, 0, 100, 0], [860, 640, 90, 100, 1]];
const F = 'M190 170H360V300H190ZM190 210H360M205 178H265V204H205ZM285 178H345V204H285ZM200 420H330V452H200ZM600 150H650V200H600ZM700 150H840V210H700ZM770 165a16 16 0 1 0 .1 0M620 280a26 34 0 1 0 .1 0M900 150H1190V200H900ZM930 160h40v30h-40zM1000 160h40v30h-40zM960 330a70 70 0 1 0 .1 0M930 300h60v24h-60zM930 480h60v24h-60zM190 520H250V660H190ZM190 800H400V920H190ZM190 850H400M330 520H410V560H330ZM500 880H800V920H500ZM520 560H600V760H520ZM660 600H760V720H660ZM900 860H1180V920H900ZM1100 580H1190V760H1100ZM960 660a40 40 0 1 0 .1 0';

export const W282FloorplanLights: React.FC = () => {
  const t = useT();
  const lit = (d: number) => { const a = 0.08 + d * 0.065, b = 0.58 + d * 0.05; const v = 1 - ss(a, a + 0.012, t) + ss(b, b + 0.04, t); return Math.max(v, t > a && t < a + 0.03 && Math.sin(t * 900) > 0.2 ? 0.7 : 0); };
  const sum = RMS.reduce((a, r) => a + lit(r.d), 0) / 6;
  return (
    <AbsoluteFill style={{background: '#0b1430'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#1a2a5a', '#0f1a40 .55', '#070d22')}{RMS.map((r, i) => <radialGradient key={i} id={`r${i}`} gradientUnits="userSpaceOnUse" cx={r.c[0]} cy={r.c[1]} r={330}><stop offset="0" stopColor="#fff6d6" /><stop offset=".3" stopColor={r.k} stopOpacity=".85" /><stop offset="1" stopColor={r.k} stopOpacity=".22" /></radialGradient>)}<pattern id="gd" width={48} height={48} patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={2} fill="#6f8fe0" opacity={0.3} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gd)" />
        <rect x={130} y={100} width={1120} height={880} rx={14} fill="#04081a" opacity={0.55} transform="translate(14 22)" /><path d="M160 130H1220V950H160Z" fill="#0c1536" />
        {RMS.map((r, i) => <g key={i}><path d={pth(r.p)} fill="#16224c" /><path d={pth(r.p)} fill={`url(#r${i})`} opacity={lit(r.d) * 0.95} /></g>)}
        <path d={F} fill="#0c1536" fillOpacity={0.16} stroke={mix('#5a72b8', '#7a4a1e', sum)} strokeWidth={4} strokeLinejoin="round" />
        <path d={WL} stroke="#04081a" strokeWidth={24} fill="none" opacity={0.5} transform="translate(5 8)" /><path d={WL} stroke="#dfe8ff" strokeWidth={17} fill="none" strokeLinecap="square" />{[[260, 130, 470, 130], [620, 130, 800, 130], [940, 130, 1140, 130], [160, 560, 160, 820], [1220, 220, 1220, 440], [1220, 640, 1220, 860], [520, 950, 780, 950]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke="#5fb8ff" strokeWidth={8} />)}
        {DRS.map(([x, y, a, l, s], i) => { const o = 62 + 24 * wave(t, 1, i * 0.21), sg = s ? 1 : -1; const e = (a + sg * o) / 57.2958, b = a / 57.2958; return <g key={i}><path d={`M${x + Math.cos(b) * l} ${y + Math.sin(b) * l}A${l} ${l} 0 0 ${s ? 1 : 0} ${x + Math.cos(e) * l} ${y + Math.sin(e) * l}`} stroke="#9fb4ec" strokeWidth={2.6} strokeDasharray="7 7" fill="none" /><path d={`M${x} ${y}L${x + Math.cos(e) * l} ${y + Math.sin(e) * l}`} stroke="#ffd36a" strokeWidth={8} strokeLinecap="round" /></g>; })}
        {RMS.map((r, i) => { const l = lit(r.d); return <g key={i} transform={`translate(${r.c[0]} ${r.c[1]})`}><circle r={17} fill={mix('#33447c', '#ffffff', l)} stroke={mix('#6f8fe0', '#ffe6a0', l)} strokeWidth={5} />{seq(8).map((k) => <path key={k} transform={`rotate(${k * 45 + t * 45})`} d="M28 0H42" stroke="#fff6d6" strokeWidth={5} strokeLinecap="round" opacity={l} />)}</g>; })}
        <g transform="translate(1400 640)">{RMS.map((r, i) => { const l = lit(r.d); return <g key={i} transform={`translate(${i * 72} 0)`}><rect x={0} y={-300} width={44} height={300} rx={10} fill="#16224c" /><rect x={0} y={-300 * (0.08 + l * (0.5 + ((i * 37) % 50) / 100)) } width={44} height={300 * (0.08 + l * (0.5 + ((i * 37) % 50) / 100))} rx={10} fill={mix('#3a4c8a', r.k, l)} /><circle cx={22} cy={34} r={9} fill={mix('#33447c', r.k, l)} /></g>; })}<path d="M-16 0H424" stroke="#6f8fe0" strokeWidth={4} opacity={0.6} /></g>
      </svg>
    </AbsoluteFill>
  );
};
