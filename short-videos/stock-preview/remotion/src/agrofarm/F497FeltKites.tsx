import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Felt aplik: layang-layang berbentuk hasil ladang terbang di atas bukit kain, ekor beralun dan jahitan tangan. */
const FZ = (() => { const r = mulberry32(497); return Array.from({length: 240}, () => [r() * 260, r() * 260, r() * TAU, 5 + r() * 12, r()] as const); })();
const Felt: React.FC<{d: string; f: string; st?: string; k?: number; sw?: number; tr?: string}> = ({d, f, st = '#fff8e6', k = 9, sw = 4, tr = 'scale(0.93)'}) => <g><path d={d} fill="#1b2a4a" opacity={0.28} transform={`translate(${k} ${k * 1.5})`} /><path d={d} fill={f} /><path d={d} fill="url(#fz)" /><path d={d} fill="none" stroke={st} strokeWidth={sw} strokeDasharray="15 11" strokeLinecap="round" transform={tr} /></g>;
type KT = {x: number; y: number; s: number; r: number; p: number; ax: number; tail: string[]; n: React.ReactNode; hx: number; hy: number; hem: number};
const eye = null; void eye;
const KITES: KT[] = [
  {x: 1210, y: 330, s: 1.35, r: 14, p: 0, ax: 960, hx: 1010, hy: 905, hem: 128, tail: ['#5fb36a', '#ffcf5a', '#5fb36a', '#ffcf5a', '#5fb36a'], n: <g><Felt d="M-12 -120C-60 -176 -56 -214 -40 -232C-18 -214 -10 -190 -4 -166C-8 -214 4 -244 18 -256C34 -226 28 -192 14 -160C32 -190 52 -202 74 -204C68 -166 42 -132 12 -116Z" f="#4f9f5c" /><Felt d="M-72 -104C-86 -10 -30 90 0 134C30 90 86 -10 72 -104C40 -138 -40 -138 -72 -104Z" f="#ff8a3d" /><path d="M-66 -40q26 12 50 6M14 10q24 6 40 -4M-34 50q18 8 34 4" stroke="#c9561a" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="13 9" /></g>},
  {x: 1610, y: 210, s: 1.0, r: 20, p: 0.35, ax: 1500, hx: 1450, hy: 885, hem: 118, tail: ['#e2583a', '#fff3d6', '#e2583a', '#fff3d6'], n: <g><Felt d="M0 -112C70 -96 96 -20 60 48C44 86 20 104 0 118C-20 104 -44 86 -60 48C-96 -20 -70 -96 0 -112Z" f="#ffd35c" />{[-2, -1, 0, 1, 2].map((i) => [-1, 0, 1].map((j) => <circle key={`${i}${j}`} cx={j * 34} cy={i * 34 - 4} r={13} fill={(i + j) % 2 ? '#f2b134' : '#ffe48f'} stroke="#c98a1c" strokeWidth={2.5} />))}<Felt d="M-6 118C-80 90 -104 10 -88 -50C-54 -10 -20 60 -6 118Z" f="#6fbf5a" k={5} /><Felt d="M6 118C80 90 104 10 88 -50C54 -10 20 60 6 118Z" f="#4f9f5c" k={5} /></g>},
  {x: 720, y: 236, s: 0.94, r: 8, p: 0.6, ax: 640, hx: 640, hy: 900, hem: 108, tail: ['#3f7fc4', '#ffcf5a', '#3f7fc4', '#ffcf5a', '#3f7fc4'], n: <g><Felt d="M0 -88C54 -116 104 -66 92 0C82 66 40 96 0 86C-40 96 -82 66 -92 0C-104 -66 -54 -116 0 -88Z" f="#e2483a" /><Felt d="M4 -88C20 -134 64 -138 92 -122C76 -90 44 -74 4 -88Z" f="#6fbf5a" k={5} /><path d="M0 -84C-2 -104 2 -116 12 -128" stroke="#6b4326" strokeWidth={10} strokeLinecap="round" fill="none" /><path d="M-62 -14C-62 -44 -46 -62 -26 -66" stroke="#ffb3a4" strokeWidth={13} strokeLinecap="round" fill="none" strokeDasharray="16 13" /></g>},
];
const HILL = ['M-40 760C220 640 480 640 760 740C1040 834 1300 700 1560 690C1740 684 1860 720 1980 760V1120H-40Z', 'M-40 860C200 800 460 830 720 880C1020 934 1360 830 1980 850V1120H-40Z', 'M-40 970C300 900 700 950 1000 980C1340 1010 1640 930 1980 960V1120H-40Z'];

export const F497FeltKites: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#8ec9e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="fz" width="260" height="260" patternUnits="userSpaceOnUse">{FZ.map(([x, y, a, l, c], i) => <path key={i} d={`M${x} ${y}q${Math.cos(a) * l * 0.5 + 3} ${Math.sin(a) * l * 0.5 - 3} ${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke={c > 0.5 ? '#fff' : '#12203c'} strokeWidth={1.7} fill="none" opacity={0.17} />)}</pattern></defs>
        <rect width={W} height={H} fill="#8ec9e8" /><rect width={W} height={H} fill="url(#fz)" />
        {[[260, 190, 1.2, 0], [1000, 130, 0.8, 0.4], [1800, 420, 0.9, 0.7], [380, 470, 0.7, 0.2]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 50 * wave(t, 1, p)} ${y + 8 * wave(t, 1, p + 0.25)}) scale(${s})`}><Felt d="M-150 40C-176 -4 -110 -40 -76 -26C-54 -84 40 -84 58 -34C104 -56 164 -18 146 40C100 58 -100 58 -150 40Z" f="#fffaf0" st="#a9cfe4" k={7} /></g>)}
        <g transform={`translate(1770 150)`}><g transform={`rotate(${t * 30})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-15 -84L0 -132L15 -84Z" fill="#ffb347" stroke="#fff8e6" strokeWidth={0} transform={`rotate(${i * 30})`} opacity={0} />)}</g></g>
        <Felt d={HILL[0]} f="#7fbf8a" k={0} tr="translate(0 22)" />
        {/* jaluran ladang tersulam */}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${1040 + i * 96} ${840 - i * 9}C${1080 + i * 88} ${780 - i * 8} ${1130 + i * 80} ${750 - i * 5} ${1190 + i * 70} ${742 - i * 6}`} stroke={i % 2 ? '#ffd35c' : '#f2a03a'} strokeWidth={17} strokeLinecap="round" strokeDasharray="3 24" fill="none" />)}
        <g transform="translate(330 720)"><Felt d="M-84 0V-86H84V0Z" f="#d9503f" k={6} /><Felt d="M-106 -80L-60 -140H60L106 -80Z" f="#3f4f7a" k={6} /><path d="M-24 0V-52H24V0Z" fill="#fff3d6" stroke="#8a2a22" strokeWidth={4} strokeDasharray="9 7" /></g>
        {[[520, 760, 1], [590, 778, 0.76], [150, 760, 0.9], [1330, 726, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 2, i * 0.2)})`}><rect x={-8} y={-30} width={16} height={36} fill="#8a5a3a" /><Felt d="M0 -150C50 -120 62 -50 0 -26C-62 -50 -50 -120 0 -150Z" f={i % 2 ? '#3f8f5c' : '#5aa86a'} k={6} /></g>)}
        <Felt d={HILL[1]} f="#f2b84a" k={0} st="#fff3d6" tr="translate(0 20)" />{Array.from({length: 34}, (_, i) => { const x = i * 60 - 20, y = 900 + ((i * 37) % 40), s = 5 * wave(t, 2, -x / 900); return <path key={i} d={`M${x} ${y + 26}Q${x} ${y} ${x + s} ${y - 20}M${x + 14} ${y + 26}Q${x + 16} ${y + 4} ${x + 22 + s} ${y - 10}M${x - 12} ${y + 26}Q${x - 14} ${y + 6} ${x - 16 + s} ${y - 8}`} stroke="#c9802a" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        {/* layang-layang */}
        {KITES.map((k, i) => {
          const dx = 60 * wave(t, 1, k.p), dy = 34 * wave(t, 2, k.p + 0.1), rot = k.r + 9 * wave(t, 1, k.p + 0.2) + 3 * wave(t, 3, k.p), x = k.x + dx, y = k.y + dy, a = (rot / 360) * TAU, bx = x - Math.sin(a) * k.hem * k.s, by = y + Math.cos(a) * k.hem * k.s;
          const seg = Array.from({length: 27}, (_, j) => { const u = j / 26; return [bx - 70 * u - 40 * u * u + 38 * u * Math.sin(TAU * (t * 2 - u * 1.25 + k.p)), by + 250 * u * k.s]; });
          return (
            <g key={i}>
              <path d={`M${x} ${y}C${x - 60} ${y + 260} ${(x + k.hx) / 2 + 60} ${(y + k.hy) / 2 + 170} ${k.hx} ${k.hy}`} stroke="#fff8e6" strokeWidth={4} fill="none" strokeDasharray="13 9" strokeLinecap="round" />
              <path d={`M${seg.map((p) => p.map((q) => q.toFixed(1)).join(' ')).join('L')}`} stroke="#fff8e6" strokeWidth={6} fill="none" strokeLinecap="round" />
              {k.tail.map((c, j) => { const q = seg[Math.min(26, 5 + j * 5)], q2 = seg[Math.min(26, 4 + j * 5)], an = (Math.atan2(q[1] - q2[1], q[0] - q2[0]) * 360) / TAU; return <g key={j} transform={`translate(${q[0]} ${q[1]}) rotate(${an - 90}) scale(${k.s * 0.86})`}><Felt d="M0 0L-38 -21V21Z" f={c} k={4} sw={3} /><Felt d="M0 0L38 -21V21Z" f={c} k={4} sw={3} /><circle r={8} fill="#fff8e6" /></g>; })}
              <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k.s})`}>{k.n}</g>
              <g transform={`translate(${k.hx} ${k.hy})`}><path d="M0 34V-6" stroke="#6b4326" strokeWidth={12} strokeLinecap="round" /><circle cy={-4} r={11} fill="#e2583a" stroke="#fff8e6" strokeWidth={3} strokeDasharray="6 5" /></g>
            </g>);
        })}
        <Felt d={HILL[2]} f="#4f9f6a" k={0} tr="translate(0 20)" />{Array.from({length: 12}, (_, i) => { const x = 70 + i * 166, y = 1010 + ((i * 31) % 34), c = ['#ff7f6b', '#ffd35c', '#fffaf0', '#b48cf0'][i % 4]; return <g key={i} transform={`translate(${x} ${y}) rotate(${8 * wave(t, 1, i * 0.17)})`}><path d="M0 60V0" stroke="#2f6f4a" strokeWidth={8} strokeLinecap="round" />{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-18} rx={13} ry={17} fill={c} stroke="#1b2a4a" strokeOpacity={0.2} strokeWidth={2} transform={`rotate(${q})`} />)}<circle r={10} fill="#f2a03a" stroke="#fff8e6" strokeWidth={3} strokeDasharray="5 4" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
