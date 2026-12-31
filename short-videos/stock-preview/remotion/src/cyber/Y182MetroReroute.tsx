import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Peta transit: laluan biru dilencong melalui stesen merah yang mencurigakan (BGP hijack). */
type P = [number, number];
const BL: P[] = [[-60, 420], [420, 420], [640, 640], [1180, 640], [1340, 480], [1980, 480]], DET: P[] = [[640, 640], [780, 780], [780, 890], [860, 970], [1040, 970], [1120, 890], [1120, 700], [1180, 640]];
const GR: P[] = [[260, -60], [260, 300], [500, 540], [500, 820], [700, 1020], [700, 1140]], OR: P[] = [[-60, 180], [700, 180], [900, 380], [900, 640], [1100, 840], [1980, 840]], PU: P[] = [[1500, -60], [1500, 320], [1340, 480], [1340, 760], [1480, 900], [1480, 1140]];
const round = (p: P[], r = 46) => 'M' + p[0].join(' ') + p.slice(1, -1).map((q, i) => { const a = p[i], b = p[i + 2], u = (m: P): P => { const l = Math.hypot(m[0] - q[0], m[1] - q[1]), k = Math.min(r, l / 2) / l; return [q[0] + (m[0] - q[0]) * k, q[1] + (m[1] - q[1]) * k]; }, s = u(a), e = u(b); return `L${s.join(' ')}Q${q.join(' ')} ${e.join(' ')}`; }).join('') + 'L' + p[p.length - 1].join(' ');
const len = (p: P[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const at = (p: P[], d: number): [number, number, number] => { let i = 0; for (; i < p.length - 2; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); if (d <= l) break; d -= l; } const a = p[i], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), f = Math.min(1, d / l); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; };
const FULL: P[] = [...BL.slice(0, 3), ...DET.slice(1, -1), ...BL.slice(3)];
const ST: [number, number, string][] = [[180, 420, 'b'], [360, 420, 'b'], [940, 640, 'x'], [1500, 480, 'b'], [1720, 480, 'b'], [260, 120, 'g'], [260, 240, 'g'], [500, 700, 'g'], [120, 180, 'o'], [480, 180, 'o'], [900, 480, 'o'], [1240, 840, 'o'], [1660, 840, 'o'], [1820, 840, 'o'], [1500, 120, 'p'], [1500, 260, 'p'], [1480, 980, 'p']];
const X: P[] = [[260, 180], [640, 640], [1180, 640], [1340, 480], [900, 640], [1360, 840], [430, 430]];
const C: Record<string, string> = {b: '#1f6fe0', g: '#22a866', o: '#f59a1b', p: '#8a4fd0', x: '#1f6fe0'};

export const Y182MetroReroute: React.FC = () => {
  const t = useT();
  const Train: React.FC<{p: P[]; d: number; c: string; off?: string}> = ({p, d, c}) => <g>{[0, 1, 2].map((k) => { const q = d - k * 40; if (q < 0 || q > len(p)) return null; const [x, y, a] = at(p, q); return <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-18} y={-13} width={36} height={26} rx={k ? 6 : 11} fill="#fff" stroke={c} strokeWidth={6} />{k === 0 && <circle cx={6} r={4} fill={c} />}</g>; })}</g>;
  const run = (p: P[], n: number, k: number, c: string, key: string) => { const L = len(p); return Array.from({length: n}, (_, i) => <Train key={key + i} p={p} d={(((i / n + t * k / n * 1) % 1) + 1) % 1 * (L + 160)} c={c} />); };
  const line = (p: P[], c: string, w = 26) => <path d={round(p)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <AbsoluteFill style={{background: '#fbfaf5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fbfaf5" />
        <path d="M-40 760C240 700 360 900 640 870C980 830 1060 1010 1400 980C1640 960 1780 1010 1980 960V1120H-40Z" fill="#cfe6f3" /><path d="M1000 -40C1080 80 1240 120 1200 260C1160 380 1300 420 1280 300C1260 160 1360 60 1320 -40Z" fill="#dcedd2" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-20 + (i % 2) * 90} ${960 + (i % 3) * 38}q40 -12 80 0t80 0`} stroke="#fff" strokeWidth={5} fill="none" transform={`translate(${i * 250 + wave(t, 1, i * 0.2) * 14} 0)`} opacity={0.8} strokeLinecap="round" />)}
        {line(GR, C.g)}{line(OR, C.o)}{line(PU, C.p)}{line(BL, C.b)}
        {/* bahagian biru yang dipintas jadi putus-putus */}
        <path d="M640 640H1180" stroke="#fbfaf5" strokeWidth={17} strokeDasharray="25 22" /><path d="M640 640H1180" stroke="#fbfaf5" strokeWidth={30} opacity={0.35} />
        <path d={round(DET)} fill="none" stroke="#e5312b" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" /><path d={round(DET)} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="15 25" strokeDashoffset={-t * 480} strokeLinecap="round" />
        {ST.map(([x, y, k], i) => <g key={i} opacity={k === 'x' ? 0.4 : 1}><circle cx={x} cy={y} r={17} fill="#fff" stroke="#20242c" strokeWidth={7} /><rect x={x + 24} y={y - 46 + (i % 2) * 74} width={70 + ((i * 37) % 50)} height={11} rx={5} fill="#20242c" opacity={0.75} /></g>)}
        {X.slice(0, 6).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={29} fill="#fff" stroke="#20242c" strokeWidth={9} /><circle cx={x} cy={y} r={11} fill="#20242c" /></g>)}
        {/* stesen perompak */}
        <g transform="translate(950 970)">{[0, 1, 2].map((k) => { const u = (t * 3 + k / 3) % 1; return <circle key={k} r={50 + u * 90} fill="none" stroke="#e5312b" strokeWidth={11 * (1 - u)} opacity={1 - u} />; })}<circle r={52} fill="#e5312b" stroke="#fff" strokeWidth={8} /><path d="M-30 0C-14 -24 14 -24 30 0C14 24 -14 24 -30 0Z" fill="#fff" /><circle r={11} cx={wave(t, 1) * 6} fill="#20242c" /></g>
        {run(GR, 3, 1, C.g, 'g')}{run(OR, 4, 2, C.o, 'o')}{run(PU, 3, 2, C.p, 'p')}
        {Array.from({length: 5}, (_, i) => { const L = len(FULL), d = ((i / 5 + t * 0.4 * 1) % 1) * (L + 160); return <Train key={i} p={FULL} d={d} c={d > 1010 && d < 2050 ? '#e5312b' : C.b} />; })}
        {/* legenda ikon */}
        <g transform="translate(1610 610)"><rect x={-20} y={-20} width={270} height={176} rx={16} fill="#fff" stroke="#20242c" strokeWidth={5} />{[C.b, C.g, C.o, '#e5312b'].map((c, i) => <g key={i} transform={`translate(10 ${14 + i * 36})`}><path d="M0 0H62" stroke={c} strokeWidth={14} strokeLinecap="round" />{i === 3 && <path d="M0 0H62" stroke="#fff" strokeWidth={4} strokeDasharray="8 9" />}<rect x={92} y={-6} width={[110, 84, 124, 96][i]} height={11} rx={5} fill="#20242c" opacity={0.7} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
