import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Acuan bahulu tembaga atas bara: adunan mengembang keemasan bergilir, melompat masuk ke bakul. */
const SQ = 0.56, MX = 1180, MY = 690, BX = 420, BY = 700;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const fl = (R: number, n = 8, b = 0.13) => 'M' + Array.from({length: n * 10}, (_, i) => { const a = (i / (n * 10)) * TAU, r = R * (1 - b + b * Math.abs(Math.cos((a * n) / 2)) * 1.5); return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const F1 = fl(1);
const CAV: [number, number][] = [[0, 0], ...Array.from({length: 7}, (_, i): [number, number] => { const a = (i / 7) * TAU + 0.35; return [Math.cos(a) * 272, Math.sin(a) * 272]; })];
const EMB = (() => { const r = mulberry32(2); return Array.from({length: 90}, () => ({x: MX - 520 + r() * 1040, y: 900 + r() * 150, s: 16 + r() * 34, a: r() * 180, p: r(), k: 1 + Math.floor(r() * 3)})); })();
const SPK = (() => { const r = mulberry32(77); return Array.from({length: 34}, () => ({x: MX - 480 + r() * 960, p: r(), k: 1 + Math.floor(r() * 2), s: 1.6 + r() * 3, q: r()})); })();
const mix = (a: number[], b: number[], q: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * q)).join(' ')})`;
const Cake: React.FC<{r: number; g: number; h: number}> = ({r, g, h}) => { const top = mix([255, 238, 190], [236, 158, 58], g), sd = mix([238, 210, 150], [176, 96, 26], g), hi = mix([255, 250, 224], [255, 212, 120], g); return <g>{[0, 0.25, 0.5, 0.75].map((q) => <path key={q} d={F1} transform={`translate(0 ${-h * q}) scale(${r * (1 - q * 0.05)} ${r * SQ * (1 - q * 0.05)})`} fill={sd} />)}<path d={F1} transform={`translate(0 ${-h}) scale(${r * 0.95} ${r * SQ * 0.95})`} fill={top} /><path d={F1} transform={`translate(${-r * 0.1} ${-h - r * 0.07}) scale(${r * 0.68} ${r * SQ * 0.64})`} fill={hi} opacity={0.65} />{h > r * 0.25 && <path d={`M${-r * 0.36} ${-h - 2}Q${-r * 0.1} ${-h - r * 0.13} ${r * 0.06} ${-h + 1}T${r * 0.4} ${-h - 3}`} stroke={sd} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />}</g>; };

export const M488BahuluMould: React.FC = () => {
  const t = useT(), N = CAV.length;
  const st = CAV.map(([x, y], i) => ({i, x: MX + x, y: MY + y * SQ, u: (((t - i / N) % 1) + 1) % 1})).sort((a, b) => a.y - b.y);
  const J = 0.8;
  const state = (u: number) => ({pour: u < 0.1, lvl: sm(u / 0.1), g: sm((u - 0.24) / 0.46), h: 6 + 52 * sm((u - 0.16) / 0.42)});
  return (
    <AbsoluteFill style={{background: '#170b07'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".6" cy=".78" r=".85"><stop offset="0" stopColor="#8f3d17" /><stop offset=".4" stopColor="#3d1a0e" /><stop offset="1" stopColor="#100706" /></radialGradient>
          <radialGradient id="cu" cx=".34" cy=".24" r=".95"><stop offset="0" stopColor="#ffd2a4" /><stop offset=".35" stopColor="#e08a4c" /><stop offset=".75" stopColor="#97461d" /><stop offset="1" stopColor="#4c1d0b" /></radialGradient>
          <linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6e2f12" /><stop offset=".3" stopColor="#e69a5c" /><stop offset=".6" stopColor="#9a4a20" /><stop offset="1" stopColor="#3f170a" /></linearGradient>
          <radialGradient id="cv" cx=".55" cy=".66" r=".7"><stop offset="0" stopColor="#c9743a" /><stop offset=".7" stopColor="#5a2410" /><stop offset="1" stopColor="#240c05" /></radialGradient>
          <radialGradient id="em"><stop offset="0" stopColor="#fff0b0" /><stop offset=".4" stopColor="#ff9a2e" /><stop offset="1" stopColor="#c22d0c" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff8a2a" stopOpacity=".6" /><stop offset="1" stopColor="#ff5a12" stopOpacity="0" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#ffe9cf" stopOpacity=".5" /><stop offset="1" stopColor="#ffe9cf" stopOpacity="0" /></radialGradient>
          <linearGradient id="rt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a2c" /><stop offset=".6" stopColor="#dba65f" /><stop offset="1" stopColor="#f3cd8c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g stroke="#ffb27a" strokeWidth={2} opacity={0.05}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${40 + i * 60}H${W}`} />)}</g>
        <rect y={860} width={W} height={220} fill="#1b0c08" /><path d="M0 862H1920" stroke="#e08a4c" strokeWidth={3} opacity={0.3} />
        <ellipse cx={MX} cy={950} rx={640} ry={130} fill="url(#gl)" opacity={0.85 + 0.12 * wave(t, 5)} />
        {EMB.map((e, i) => { const o = 0.5 + 0.5 * wave(t, e.k, e.p); return <g key={i} transform={`translate(${e.x} ${e.y}) rotate(${e.a})`}><path d={`M${-e.s} 0L${-e.s * 0.5} ${-e.s * 0.7}L${e.s * 0.6} ${-e.s * 0.6}L${e.s} ${e.s * 0.1}L${e.s * 0.4} ${e.s * 0.7}L${-e.s * 0.6} ${e.s * 0.6}Z`} fill="#24100b" /><path d={`M${-e.s} 0L${-e.s * 0.5} ${-e.s * 0.7}L${e.s * 0.6} ${-e.s * 0.6}L${e.s} ${e.s * 0.1}L${e.s * 0.4} ${e.s * 0.7}L${-e.s * 0.6} ${e.s * 0.6}Z`} fill="url(#em)" opacity={0.35 + 0.6 * o} transform="scale(.86)" /></g>; })}
        {[-430, 430].map((x) => <path key={x} d={`M${MX + x - 16} 760L${MX + x * 1.1 - 16} 1040H${MX + x * 1.1 + 16}L${MX + x + 16} 760Z`} fill="#2a1310" />)}
        {/* bakul belakang */}
        <ellipse cx={BX + 20} cy={940} rx={290} ry={40} fill="#050202" opacity={0.6} /><ellipse cx={BX} cy={BY} rx={250} ry={92} fill="#4e2d13" /><ellipse cx={BX} cy={BY + 8} rx={226} ry={78} fill="#241106" />
        {[[-120, 20], [110, 14], [0, -14], [-60, 46], [66, 50], [-150, 50], [150, 46], [4, 26]].map(([x, y], i) => <g key={i} transform={`translate(${BX + x} ${BY + y + 10}) rotate(${(i * 47) % 30 - 15})`}><Cake r={74} g={0.85 + 0.15 * ((i * 3) % 2)} h={40} /></g>)}
        {/* acuan */}
        <path d={`M${MX - 440} ${MY}V${MY + 46}A440 246 0 0 0 ${MX + 440} ${MY + 46}V${MY}Z`} fill="url(#cs)" /><ellipse cx={MX} cy={MY} rx={440} ry={246} fill="url(#cu)" /><ellipse cx={MX} cy={MY} rx={424} ry={235} fill="none" stroke="#ffd9b0" strokeWidth={4} opacity={0.5} /><path d={`M${MX - 446} ${MY + 6}C${MX - 540} ${MY - 30} ${MX - 540} ${MY + 60} ${MX - 440} ${MY + 44}M${MX + 446} ${MY + 6}C${MX + 540} ${MY - 30} ${MX + 540} ${MY + 60} ${MX + 440} ${MY + 44}`} stroke="#c9743a" strokeWidth={22} fill="none" strokeLinecap="round" />
        {st.map((s) => { const q = state(s.u), here = s.u < J; return <g key={s.i} transform={`translate(${s.x} ${s.y})`}><path d={F1} transform={`scale(106 ${106 * SQ})`} fill="#ffcf9e" /><path d={F1} transform={`translate(0 3) scale(99 ${99 * SQ})`} fill="url(#cv)" />{here && q.lvl > 0.02 && <g transform="translate(0 6)"><Cake r={30 + 60 * q.lvl + 7 * sm((s.u - 0.3) / 0.3)} g={q.g} h={q.h * q.lvl} /></g>}</g>; })}
        {/* adunan dituang */}
        {st.map((s) => s.u < 0.08 || s.u > 0.965 ? (() => { const u = s.u > 0.5 ? s.u - 1 : s.u, on = sm((u + 0.03) / 0.025) * (1 - sm((u - 0.045) / 0.025)), w = 15 * on; return <g key={'p' + s.i}>{on > 0.02 && <path d={`M${s.x - w} ${s.y - 330}Q${s.x - w * 0.5} ${s.y - 150} ${s.x - w * 0.6} ${s.y}H${s.x + w * 0.6}Q${s.x + w * 0.5} ${s.y - 150} ${s.x + w} ${s.y - 330}Z`} fill="#ffe9b4" />}<g transform={`translate(${s.x} ${s.y - 350}) rotate(${-20 * on})`} opacity={sm((u + 0.033) / 0.015) * (1 - sm((u - 0.062) / 0.015))}><path d="M40 -10C120 -30 210 -70 330 -130L342 -108C220 -40 130 0 44 18Z" fill="#8a5028" /><path d="M-62 -26H62C62 30 30 48 0 48C-30 48 -62 30 -62 -26Z" fill="#c98a4c" /><ellipse cy={-26} rx={62} ry={16} fill="#ffe9b4" /></g></g>; })() : null)}
        {/* lompat ke bakul */}
        {st.map((s) => { const q = (s.u - J) / 0.1; if (q < 0 || q >= 1) return null; const x = s.x + (BX + ((s.i * 53) % 120) - 60 - s.x) * q, y = s.y + (BY + 24 - s.y) * q - 1500 * q * (1 - q) * (0.62 + 0.0004 * (s.x - BX)); return <g key={'j' + s.i} transform={`translate(${x} ${y}) rotate(${-360 * q}) scale(${1 - 0.16 * q})`}><Cake r={96} g={1} h={56} /></g>; })}
        <path d={`M${BX - 250} ${BY}A250 92 0 0 0 ${BX + 250} ${BY}L${BX + 196} 920Q${BX} 984 ${BX - 196} 920Z`} fill="url(#rt)" /><g stroke="#6e431c" strokeWidth={5} fill="none" opacity={0.6}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${BX - 246 + i * 10} ${BY + 34 + i * 42}A${246 - i * 10} ${90 - i * 6} 0 0 0 ${BX + 246 - i * 10} ${BY + 34 + i * 42}`} />)}</g><g stroke="#f7dba4" strokeWidth={6} fill="none" opacity={0.55} strokeDasharray="22 22">{[0, 1, 2, 3, 4].map((i) => <path key={i} strokeDashoffset={i * 22} d={`M${BX - 246 + i * 10} ${BY + 18 + i * 42}A${246 - i * 10} ${90 - i * 6} 0 0 0 ${BX + 246 - i * 10} ${BY + 18 + i * 42}`} />)}</g><path d={`M${BX - 252} ${BY}A252 94 0 0 0 ${BX + 252} ${BY}`} stroke="#e9bb74" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${BX - 252} ${BY}A252 94 0 0 0 ${BX + 252} ${BY}`} stroke="#8a5a2c" strokeWidth={5} strokeDasharray="6 16" fill="none" />
        {Array.from({length: 8}, (_, i) => { const u = (t * 2 + i / 8) % 1; return <ellipse key={i} cx={MX - 260 + ((i * 163) % 520) + 46 * Math.sin(u * 6 + i)} cy={MY - 60 - u * 480} rx={50 + u * 110} ry={70 + u * 70} fill="url(#sm)" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
        {SPK.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + 50 * wave(t, 2, s.q)} cy={960 - u * 760} r={s.s * (1 - u)} fill="#ffb347" />; })}
      </svg>
    </AbsoluteFill>
  );
};
