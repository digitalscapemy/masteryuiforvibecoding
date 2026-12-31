import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: titis vaksin merah jambu jatuh atas kiub gula hablur; warna meresap menuruni kiub lalu pudar (kristal bersih semula). */
const r = mulberry32(350), SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const C = 0.866, OX = 1190, OY = 700, S = 300;
const pj = (x: number, y: number, z: number) => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
type G = {x: number; y: number; s: number; f: number; z: number; l: number; a: number; p: number};
const GR: G[] = [];
for (let f = 0; f < 3; f++) for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) { const u = ((i + 0.5 + (r() - 0.5) * 0.7) / 17) * S, v = ((j + 0.5 + (r() - 0.5) * 0.7) / 17) * S, p = f === 0 ? pj(u - S / 2, v - S / 2, S) : f === 1 ? pj(u - S / 2, S / 2, v) : pj(S / 2, u - S / 2, v); GR.push({x: p[0], y: p[1], s: 9 + r() * 7, f, z: f === 0 ? S + 40 - Math.hypot(u - S / 2, v - S / 2) * 0.55 : v - Math.abs(u - S / 2) * 0.35, l: r(), a: r() * 90, p: r()}); }
const CR = Array.from({length: 90}, () => { const a = r() * TAU, d = 250 + r() * r() * 420; return {x: OX + Math.cos(a) * d * 1.2, y: OY + 160 + Math.sin(a) * d * 0.42, s: 4 + r() * 10, a: r() * 90, l: r()}; });
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;

export const D350SugarCube: React.FC = () => {
  const t = useT(), hits = [0.24, 0.42, 0.58], f0 = 0.1;
  const lev = hits.reduce((m, h, i) => m + SM((t - h) / 0.2) * [120, 120, 130][i], 0), clr = 1 - SM((t - 0.8) / 0.18), stain = (z: number) => SM((z - (S + 50 - lev)) / 60) * clr;
  const TX = OX, tipY = 190, topY = OY - S + 4;
  const grow = (h: number) => (t - (h - f0 - 0.12)) / 0.12; // tumbuh di hujung penitis
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.62" cy="0.5" r="0.85"><stop offset="0" stopColor="#ffe9f1" /><stop offset="0.6" stopColor="#f7b5cd" /><stop offset="1" stopColor="#c9739b" /></radialGradient><radialGradient id="pl" cx="0.45" cy="0.35"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.75" stopColor="#ffe3ee" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0.95" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#8f3f66" stopOpacity="0.5" /><stop offset="1" stopColor="#8f3f66" stopOpacity="0" /></radialGradient><radialGradient id="dp" cx="0.35" cy="0.4" r="0.75"><stop offset="0" stopColor="#ffc9dd" /><stop offset="0.45" stopColor="#f0508c" /><stop offset="1" stopColor="#a81a58" /></radialGradient>
        <linearGradient id="gl"><stop offset="0" stopColor="#b98aa3" stopOpacity="0.7" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.6" stopColor="#ffdbe8" stopOpacity="0.5" /><stop offset="1" stopColor="#a87894" stopOpacity="0.8" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />{[[220, 180, 170], [90, 700, 230], [560, 960, 150], [1780, 210, 190]].map(([x, y, s], i) => <circle key={i} cx={x + 14 * wave(t, 1, i * 0.3)} cy={y} r={s} fill="#fff" opacity={0.13} />)}
      <ellipse cx={OX + 30} cy={OY + 200} rx={690} ry={230} fill="url(#sh)" /><ellipse cx={OX} cy={OY + 160} rx={620} ry={222} fill="url(#pl)" /><ellipse cx={OX} cy={OY + 160} rx={620} ry={222} fill="none" stroke="#fff" strokeWidth={8} /><ellipse cx={OX} cy={OY + 156} rx={520} ry={180} fill="none" stroke="#f3b9cf" strokeWidth={5} opacity={0.7} />
      <ellipse cx={OX + 70} cy={OY + 140} rx={330} ry={110} fill="url(#sh)" />
      {CR.map((c, i) => <rect key={i} x={-c.s / 2} y={-c.s / 2} width={c.s} height={c.s} rx={2} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} fill={mix([232, 196, 212], [255, 255, 255], c.l)} />)}
      {/* kiub */}
      {[['M', [-1, 1, 0], [1, 1, 0], [1, 1, 1], [-1, 1, 1], '#efd6e1'], ['M', [1, -1, 0], [1, 1, 0], [1, 1, 1], [1, -1, 1], '#d9b3c5'], ['M', [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], '#fff7fa']].map((q, i) => <path key={i} d={'M' + (q.slice(1, 5) as number[][]).map((p) => pj((p[0] * S) / 2, (p[1] * S) / 2, p[2] * S).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} fill={q[5] as string} stroke={q[5] as string} strokeWidth={14} strokeLinejoin="round" />)}
      {GR.map((g, i) => { const v = stain(g.z), tw = Math.max(0, wave(t, 2, g.p)) ** 8, b = [[232, 214, 222], [214, 178, 196], [184, 138, 162]][g.f], h = [[255, 255, 255], [250, 232, 240], [226, 190, 206]][g.f]; return <rect key={i} x={-g.s / 2} y={-g.s / 2} width={g.s} height={g.s} rx={2} transform={`translate(${g.x} ${g.y}) rotate(${g.a})`} fill={v > 0.02 ? mix(mix(b, h, g.l).match(/\d+/g)!.map(Number), [[255, 96, 152], [226, 58, 120], [176, 30, 90]][g.f].map((c) => c + g.l * 40), v * 0.9) : mix(b, h, g.l + tw)} stroke="#fff" strokeOpacity={0.3 + 0.5 * tw} strokeWidth={1.2} />; })}
      {/* percikan + titisan */}
      {hits.map((h, k) => { const g = grow(h), fa = (t - (h - f0)) / f0, im = (t - h) / 0.12; return <g key={k}>{g > 0 && g < 1 && <path d="M0 -40C14 -10 26 4 26 20A26 26 0 0 1 -26 20C-26 4 -14 -10 0 -40Z" transform={`translate(${TX} ${tipY + 34 * SM(g)}) scale(${SM(g)})`} fill="url(#dp)" />}{fa >= 0 && fa < 1 && <g transform={`translate(${TX} ${tipY + 34 + fa * fa * (topY - tipY - 54)})`}><path d="M0 -46C12 -14 26 4 26 20A26 26 0 0 1 -26 20C-26 4 -12 -14 0 -46Z" fill="url(#dp)" /><ellipse cx={-9} cy={12} rx={6} ry={10} fill="#fff" opacity={0.9} /></g>}{im > 0 && im < 1 && <g><ellipse cx={TX} cy={topY} rx={30 + 150 * im} ry={(30 + 150 * im) * 0.55} fill="none" stroke="#f0508c" strokeWidth={9 * (1 - im)} opacity={1 - im} />{Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU; return <circle key={i} cx={TX + Math.cos(a) * 130 * im} cy={topY + Math.sin(a) * 60 * im - 150 * im * (1 - im) * 1.6} r={9 * (1 - im)} fill="url(#dp)" />; })}</g>}</g>; })}
      {/* penitis */}
      <g transform={`translate(${TX} 0)`}><path d="M-40 -40V70C-40 110 -14 120 -11 150V186H11V150C14 120 40 110 40 70V-40Z" fill="url(#gl)" stroke="#b98aa3" strokeWidth={3} /><path d={`M-34 ${-10 + 40 * t * 0}V68C-34 104 -8 116 -6 150V184H6V150C8 116 34 104 34 68V-10Z`} fill="#f0508c" opacity={0.75} /><path d="M-24 -30V66" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} /></g>
    </svg>
  );
};
