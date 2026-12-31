import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta aerial pastel: jalan buntu berlingkar, rumah mengecil dan lenyap satu demi satu, sebuah kereta kecil berlalu pergi. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const RD: number[][] = [[-60, 880], [260, 850], [520, 760], [720, 600], [800, 420], [980, 300], [1190, 330]];
const SM = (p: number[][]) => { let s = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length - 1; i++) { const m = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; s += `Q${p[i][0]} ${p[i][1]} ${m[0]} ${m[1]}`; } return s + `L${p[p.length - 1][0]} ${p[p.length - 1][1]}`; };
const R1 = SM(RD), R2 = 'M720 600Q880 700 960 830T980 1140', R3 = 'M260 850Q240 640 170 520T230 230';
const PTS = (() => { const o: number[][] = []; let q = [RD[0][0], RD[0][1]]; for (let i = 1; i < RD.length - 1; i++) { const m = [(RD[i][0] + RD[i + 1][0]) / 2, (RD[i][1] + RD[i + 1][1]) / 2]; for (let k = 0; k < 20; k++) { const u = k / 20; o.push([(1 - u) ** 2 * q[0] + 2 * u * (1 - u) * RD[i][0] + u * u * m[0], (1 - u) ** 2 * q[1] + 2 * u * (1 - u) * RD[i][1] + u * u * m[1]]); } q = m; } o.push(RD[6]); return o; })();
type HM = {x: number; y: number; a: number; c: string; d: number; s: number};
const HO: HM[] = (() => { const r = mulberry32(7), o: HM[] = [], C = ['#d98a72', '#8fa9c4', '#c9a86a', '#a58fb4', '#b86f62'], add = (x: number, y: number, a: number) => o.push({x, y, a: a + (r() - 0.5) * 8, c: C[Math.floor(r() * 5)], d: r(), s: 0.85 + r() * 0.3}); for (let i = 12; i < PTS.length - 14; i += 13) { const p = PTS[i], q = PTS[i + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]); [-1, 1].forEach((s) => { const x = p[0] - Math.sin(a) * 104 * s, y = p[1] + Math.cos(a) * 104 * s; if (o.every((h) => Math.hypot(h.x - x, h.y - y) > 92) && Math.hypot(x - 860, y - 700) > 70 && Math.hypot(x - 245, y - 740) > 84) add(x, y, a * 57.3); }); } seq(8).forEach((i) => { const a = -2.35 + i * 0.68; add(1190 + Math.cos(a) * 176, 330 + Math.sin(a) * 176, a * 57.3 + 90); }); [[1070, 800, 80], [850, 880, 86], [1090, 940, 90], [870, 1000, 92], [90, 420, 60], [300, 430, 70], [100, 250, 95], [330, 270, 90], [60, 640, 50]].forEach(([x, y, a]) => add(x, y, a)); return o; })();
const CT = [[1600, 300, 330], [1500, 860, 300], [420, 160, 210], [1780, 640, 200]], TR = many(5, 120, (r) => ({x: r() * W, y: r() * H, s: 12 + r() * 17, p: r()})).filter((q) => HO.every((h) => Math.hypot(h.x - q.x, h.y - q.y) > 66) && PTS.every((p) => Math.hypot(p[0] - q.x, p[1] - q.y) > 62) && Math.hypot(q.x - 1190, q.y - 330) > 118 && !(q.y > 590 && q.x > 760 && q.x < 1030) && !(q.x > 140 && q.x < 290 && q.y > 220 && q.y < 850));

export const W297FadingCulDeSac: React.FC = () => {
  const t = useT();
  const gn = (h: HM) => { const k = h.d; return ss(0.08 + k * 0.4, 0.15 + k * 0.4, t) - ss(0.62 + k * 0.26, 0.7 + k * 0.26, t); }, cu = ss(0.12, 0.46, t), ci = Math.min(PTS.length - 2, Math.floor((1 - cu) * (PTS.length - 2))), cf = (1 - cu) * (PTS.length - 2) - ci, cp = [PTS[ci][0] + (PTS[ci + 1][0] - PTS[ci][0]) * cf, PTS[ci][1] + (PTS[ci + 1][1] - PTS[ci][1]) * cf], ca = Math.atan2(PTS[ci][1] - PTS[ci + 1][1], PTS[ci][0] - PTS[ci + 1][0]) * 57.3;
  return (
    <AbsoluteFill style={{background: '#cfdcbc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#dde6cc', '#c4d4b0')}{G('vg', '#4a5a3a .6 0', '#4a5a3a 1 .3')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {CT.map(([x, y, R], k) => seq(8).map((i) => { const q = R * (1 - i / 8.6); return <path key={`${k}-${i}`} d={pth(seq(40).map((j) => { const a = j / 40 * TAU, m = q * (1 + 0.14 * Math.sin(a * 3 + k + i * 0.12) + 0.07 * Math.sin(a * 5 - k * 2 + TAU * t)); return [x + Math.cos(a) * m * 1.15, y + Math.sin(a) * m]; }))} fill="#b4c99c" fillOpacity={0.13} stroke="#8fa878" strokeWidth={i % 4 ? 2 : 4} />; }))}
        <path d={`M1380 -20Q1340 200 1420 420T1360 760T1470 1100`} stroke="#fff" strokeWidth={42} fill="none" opacity={0.5} /><path d={`M1380 -20Q1340 200 1420 420T1360 760T1470 1100`} stroke="#8fc0cf" strokeWidth={32} fill="none" /><path d={`M1380 -20Q1340 200 1420 420T1360 760T1470 1100`} stroke="#dff0f2" strokeWidth={4} fill="none" strokeDasharray="40 60" strokeDashoffset={-t * 400} />
        {[[70, '#fffaf0'], [54, '#a9aba6']].map(([w, c], i) => <g key={i} fill="none" stroke={String(c)} strokeWidth={+w} strokeLinecap="round"><path d={R3} /><path d={R2} /><path d={R1} /><circle cx={1190} cy={330} r={46} fill={String(c)} /></g>)}<g fill="none" stroke="#fff" strokeWidth={3.5} strokeDasharray="17 15" opacity={0.85}><path d={R1} /><path d={R2} /><path d={R3} /></g><circle cx={1190} cy={330} r={30} fill="#a9c48f" stroke="#fffaf0" strokeWidth={5} /><circle cx={1186} cy={326} r={14} fill="#7fa36a" />
        {HO.map((h, i) => { const g = gn(h), v = 1 - g; return <g key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a}) scale(${h.s})`}>
          <rect x={-58} y={-50} width={116} height={100} rx={8} fill={mix('#bcd3a2', '#d6cdb0', g)} stroke="#fffaf0" strokeWidth={3} strokeDasharray={g > 0.5 ? '10 9' : undefined} /><g opacity={g}><rect x={-38} y={-28} width={76} height={56} fill="none" stroke="#a89f80" strokeWidth={4} strokeDasharray="9 7" /><path d="M-38 -28L38 28M38 -28L-38 28" stroke="#a89f80" strokeWidth={3} opacity={0.6} /></g>
          {v > 0.01 && <g transform={`scale(${v}) rotate(${g * 50})`}><rect x={-38} y={-28} width={76} height={56} fill="#3a4a34" opacity={0.28} transform="translate(9 11)" /><rect x={-38} y={-28} width={76} height={28} fill={h.c} /><rect x={-38} y={0} width={76} height={28} fill={mix(h.c, '#2a2a30', 0.24)} /><path d="M-38 0H38" stroke="#fff" strokeWidth={3} opacity={0.7} /><rect x={16} y={-20} width={11} height={11} fill="#fff" /></g>}</g>; })}
        {TR.map((q, i) => <g key={i}><circle cx={q.x + 5} cy={q.y + 7} r={q.s} fill="#3a4a34" opacity={0.22} /><circle cx={q.x} cy={q.y} r={q.s * (1 + 0.03 * wave(t, 2, q.p))} fill={i % 3 ? '#8fb07a' : '#76996a'} /><circle cx={q.x - q.s * 0.25} cy={q.y - q.s * 0.28} r={q.s * 0.5} fill="#b4cf98" /></g>)}
        <g transform={`translate(${cp[0]} ${cp[1]}) rotate(${ca})`} opacity={ss(0.08, 0.12, t) * (1 - ss(0.44, 0.46, t))}><rect x={-26} y={-13} width={52} height={26} rx={8} fill="#2a2a30" opacity={0.3} transform="translate(4 6)" /><rect x={-26} y={-13} width={52} height={26} rx={8} fill="#e2503f" /><rect x={2} y={-10} width={13} height={20} rx={3} fill="#cfe6ee" /><rect x={-19} y={-10} width={9} height={20} rx={3} fill="#cfe6ee" /><rect x={-10} y={-8} width={12} height={16} fill="#b98a5c" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
