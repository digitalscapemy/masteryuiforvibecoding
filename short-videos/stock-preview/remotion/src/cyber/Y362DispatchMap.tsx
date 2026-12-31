import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Peta bandar gaya kartografi: van kecemasan bergerak di jalan, laluan bertukar merah apabila sistem penghantaran diganggu. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const XS = [-40, 170, 350, 600, 790, 1010, 1180, 1420, 1610, 1790, 1960], YS = [-40, 130, 290, 480, 640, 830, 980, 1120];
const river = (y: number) => 700 + 150 * Math.sin(y / 260 + 0.4) + 40 * Math.sin(y / 90);
const BL = (() => { const r = mulberry32(52), o: {x: number; y: number; w: number; h: number; c: string; park: boolean; tr: [number, number, number][]}[] = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) { const x = XS[i] + 17, y = YS[j] + 17, w = XS[i + 1] - XS[i] - 34, h = YS[j + 1] - YS[j] - 34, park = r() < 0.15, sp = r(); if (park) o.push({x, y, w, h, c: '#b9d99a', park, tr: Array.from({length: 9}, () => [x + 14 + r() * (w - 28), y + 14 + r() * (h - 28), 8 + r() * 9] as [number, number, number])}); else { const n = w > h ? 1 + Math.floor(w / 80) : 1, m = h > 100 ? 2 : 1; for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) o.push({x: x + (a * w) / n, y: y + (b * h) / m, w: w / n - 7, h: h / m - 7, c: ['#f3dfc0', '#eccfa6', '#f8ead2', '#e6c69c'][Math.floor(r() * 4)], park: false, tr: []}); } } return o.filter((b) => { const c = b.y + b.h / 2; return Math.abs(b.x + b.w / 2 - river(c)) > b.w / 2 + 70; }); })();
const loop = (p: [number, number][]) => { const L = [0]; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; L.push(L[i] + Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1])); }); const T = L[p.length]; return (u: number): [number, number, number] => { const s = (((u % 1) + 1) % 1) * T; let i = 0; while (L[i + 1] < s) i++; const a = p[i], b = p[(i + 1) % p.length], k = (s - L[i]) / (L[i + 1] - L[i]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; }; };
const Q: {p: [number, number][]; d: number; s: number}[] = [{p: [[1010, 130], [1610, 130], [1610, 480], [1420, 480], [1420, 290], [1010, 290]], d: 1, s: 0}, {p: [[1180, 640], [1790, 640], [1790, 830], [1420, 830], [1420, 980], [1180, 980]], d: -1, s: 0.3}, {p: [[170, 290], [350, 290], [350, 640], [170, 640]], d: 1, s: 0.5}, {p: [[1010, 480], [1180, 480], [1180, 830], [1010, 830]], d: -1, s: 0.1}];
const PTH = Q.map((q) => loop(q.p));

export const Y362DispatchMap: React.FC = () => {
  const t = useT(), bad = ss(0.24, 0.34, t) * (1 - ss(0.74, 0.86, t)), RD = '#e23b36', BU = '#2f7de0';
  const rv = `M${Array.from({length: 30}, (_, i) => `${river(i * 40 - 20).toFixed(1)} ${i * 40 - 20}`).join('L')}`;
  return (
    <AbsoluteFill style={{background: '#fbf3e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fdf7ea" />
        {BL.map((b, i) => <g key={i}><rect x={b.x + 3} y={b.y + 5} width={b.w} height={b.h} rx={7} fill="#b98f5e" opacity={0.28} /><rect x={b.x} y={b.y} width={b.w} height={b.h} rx={7} fill={b.c} />{b.park ? b.tr.map((q, k) => <circle key={k} cx={q[0]} cy={q[1]} r={q[2]} fill={k % 2 ? '#7fb866' : '#94c878'} />) : b.w > 44 && i % 3 === 0 ? <path d={`M${b.x + 10} ${b.y + 10}h${b.w - 20}v${Math.max(6, b.h - 20)}h${-(b.w - 20) / 2}v-${Math.max(3, (b.h - 20) / 2)}h${-(b.w - 20) / 2}Z`} fill="#fff" opacity={0.4} /> : null}</g>)}
        {/* jalan utama berwarna */}
        <path d="M-20 480H1940M1180 -20V1100M-20 830H1940" stroke="#fff" strokeWidth={34} /><path d="M-20 480H1940M1180 -20V1100M-20 830H1940" stroke="#ffd98a" strokeWidth={24} />
        <path d={rv} stroke="#5aa8c9" strokeWidth={104} fill="none" strokeLinejoin="round" /><path d={rv} stroke="#8fd0e6" strokeWidth={90} fill="none" strokeLinejoin="round" />{[-22, 8, 28].map((o, i) => <path key={o} d={rv} stroke="#dff4fb" strokeWidth={5} fill="none" transform={`translate(${o} 0)`} strokeDasharray="46 100" strokeDashoffset={-t * 146 * 4 - i * 50} strokeLinecap="round" />)}
        {[130, 290, 480, 640, 830, 980].map((y) => <g key={y}><path d={`M${river(y) - 72} ${y}H${river(y) + 72}`} stroke="#b98f5e" strokeWidth={42} opacity={0.4} transform="translate(0 6)" /><path d={`M${river(y) - 72} ${y}H${river(y) + 72}`} stroke={y === 480 || y === 830 ? '#ffd98a' : '#fff'} strokeWidth={32} /><path d={`M${river(y) - 72} ${y - 17}h144M${river(y) - 72} ${y + 17}h144`} stroke="#b98f5e" strokeWidth={4} /></g>)}
        {/* laluan */}
        {Q.map((q, i) => { const d = `M${q.p.map((v) => v.join(' ')).join('L')}Z`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={BU} strokeWidth={17} opacity={0.32 * (1 - bad)} /><path d={d} stroke={BU} strokeWidth={9} strokeDasharray="20 16" strokeDashoffset={-q.d * t * 36 * 14} opacity={1 - bad} strokeLinecap="round" /><path d={d} stroke={RD} strokeWidth={17} opacity={0.3 * bad} /><path d={d} stroke={RD} strokeWidth={9} strokeDasharray="6 16" opacity={bad} strokeLinecap="round" /></g>; })}
        {/* destinasi */}
        {[[1610, 290, 0], [1420, 900, 0.4], [350, 460, 0.7], [1010, 640, 0.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 1].map((k) => { const u = (t * 4 + k / 2 + s) % 1; return <circle key={k} r={16 + u * 62} fill="none" stroke={bad > 0.5 ? RD : '#24a37a'} strokeWidth={6 * (1 - u) + 1} opacity={1 - u} />; })}<g transform={`translate(0 ${-7 * Math.abs(wave(t, 4, s))})`}><path d="M0 0C-14 -26 -36 -38 -36 -66A36 36 0 0 1 36 -66C36 -38 14 -26 0 0Z" fill={bad > 0.5 ? RD : '#24a37a'} stroke="#fff" strokeWidth={6} />{bad > 0.5 ? <path d="M0 -82V-62M0 -50v1" stroke="#fff" strokeWidth={9} strokeLinecap="round" /> : <path d="M-15 -66H15M0 -81V-51" stroke="#fff" strokeWidth={10} strokeLinecap="round" />}</g></g>)}
        {/* van kecemasan dari atas */}
        {Q.map((q, i) => PTH[i] && [0, 0.5].map((o) => { const u = q.d * t * 1 + q.s + o, [x, y, a] = PTH[i](u), fl = wave(t, 20, i * 0.3) > 0; return <g key={`${i}${o}`} transform={`translate(${x} ${y}) rotate(${a + (q.d < 0 ? 180 : 0)})`}><rect x={-31} y={-17} width={66} height={36} rx={8} fill="#5b4126" opacity={0.4} transform="translate(3 6)" /><rect x={-33} y={-18} width={66} height={36} rx={9} fill="#fff" stroke="#30506e" strokeWidth={4} /><rect x={12} y={-14} width={13} height={28} rx={4} fill="#5d8fb8" /><path d="M-22 0H-2M-12 -10V10" stroke="#24a37a" strokeWidth={7} /><rect x={1} y={-15} width={8} height={14} rx={3} fill={fl ? '#ff4d4d' : '#ffb3b3'} /><rect x={1} y={1} width={8} height={14} rx={3} fill={fl ? '#a9ccff' : '#2f7de0'} /></g>; }))}
        {/* kompas */}
        <g transform="translate(120 950)"><circle r={74} fill="#fff" stroke="#30506e" strokeWidth={6} /><circle r={60} fill="none" stroke="#c9a877" strokeWidth={4} strokeDasharray="4 11.7" /><g transform={`rotate(${10 * wave(t, 1) + bad * 360 * ss(0.3, 0.7, t)})`}><path d="M0 -52L14 0H-14Z" fill={RD} /><path d="M0 52L14 0H-14Z" fill="#30506e" /></g><circle r={6} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
