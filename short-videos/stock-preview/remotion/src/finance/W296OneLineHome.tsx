import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Satu garisan berterusan menjadi rumah kemudian jatuh sebagai graf merah, mengalir tanpa henti di atas kertas krim. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
type P2 = [number, number];
const rnd = (p: P2[], n: number) => { let q = p; for (let k = 0; k < n; k++) { const o: P2[] = [q[0]]; for (let i = 0; i < q.length - 1; i++) { const [a, b] = [q[i], q[i + 1]]; o.push([a[0] * 0.82 + b[0] * 0.18, a[1] * 0.82 + b[1] * 0.18], [a[0] * 0.18 + b[0] * 0.82, a[1] * 0.18 + b[1] * 0.82]); } o.push(q[q.length - 1]); q = o; } return q; };
const L1 = rnd([[-60, 860], [180, 850], [300, 872], [420, 860], [420, 560], [330, 600], [690, 300], [800, 392], [800, 300], [870, 300], [870, 452], [1050, 604], [960, 560], [960, 860], [760, 860], [760, 660], [640, 660], [640, 858], [540, 858], [470, 780], [470, 660], [580, 660], [580, 760], [470, 760], [525, 756], [525, 664], [470, 710], [580, 710], [800, 880], [1000, 870]] as P2[], 2);
const L2 = rnd([[1000, 870], [1080, 800], [1140, 560], [1210, 470], [1270, 540], [1330, 500], [1400, 640], [1460, 610], [1540, 760], [1600, 730], [1690, 900], [1770, 880], [1980, 900]] as P2[], 1);
const LEN = (p: P2[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0), A1 = LEN(L1), A2 = LEN(L2), TT = A1 + A2;
const D1 = 'M' + L1.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L'), D2 = 'M' + L2.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
const at = (d: number): P2 => { const p = d < A1 ? L1 : L2; let r = d < A1 ? d : d - A1; for (let i = 0; i < p.length - 1; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); if (r <= l) return [p[i][0] + (p[i + 1][0] - p[i][0]) * r / l, p[i][1] + (p[i + 1][1] - p[i][1]) * r / l]; r -= l; } return p[p.length - 1]; };
const FB = many(4, 260, (r) => ({x: r() * W, y: r() * H, l: 8 + r() * 34, a: r() * 360, o: r() * 0.12}));

export const W296OneLineHome: React.FC = () => {
  const t = useT();
  const T = fr(t + 0.52), hd = TT * (ss(0, 1, T / 0.5) * 0.5 + Math.min(1, T / 0.5) * 0.5), tl = TT * Math.pow(ss(0.62, 1, T), 1.1), seg = (a: number, L: number) => { const s = Math.max(0, Math.min(L, tl - a)), e = Math.max(0, Math.min(L, hd - a)); return {strokeDasharray: `${Math.max(0, e - s)} ${L * 2 + 10}`, strokeDashoffset: -s, on: e - s > 0.5}; };
  const s1 = seg(0, A1), s2 = seg(A1, A2), h = at(Math.min(TT - 1, hd)), z = at(Math.min(TT - 1, tl)), dn = T < 0.5;
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('pp', '#fdf8ec', '#f3ead6 .7', '#e0d2b6')}
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{FB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} ${f.l / 4} ${f.l} 0`} stroke={i % 2 ? '#a08a60' : '#fff'} strokeWidth={1.8} fill="none" opacity={f.o * 1.6} />)}
        <circle cx={1210} cy={470} r={170 + 8 * wave(t, 1)} fill="#f2b8a4" opacity={0.42} /><path d="M330 600L690 300L1050 604L960 562V860H420V560Z" fill="#cfe0dc" opacity={0.5} transform={`translate(26 20)`} />
        <path d={D1} stroke="#24211d" strokeWidth={3} fill="none" opacity={0.09} /><path d={D2} stroke="#d63a26" strokeWidth={3} fill="none" opacity={0.12} />
        {s1.on && <path d={D1} stroke="#24211d" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s1.strokeDasharray} strokeDashoffset={s1.strokeDashoffset} />}{s2.on && <path d={D2} stroke="#d63a26" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s2.strokeDasharray} strokeDashoffset={s2.strokeDashoffset} />}
        {dn ? <g transform={`translate(${h[0]} ${h[1]})`}><circle r={26} fill={hd > A1 ? '#d63a26' : '#24211d'} opacity={0.14} /><circle r={11} fill={hd > A1 ? '#d63a26' : '#24211d'} /><g transform={`rotate(${-52 + wave(t, 12) * 3})`}><path d="M6 0L46 -13H300V13H46Z" fill="#24211d" /><path d="M46 -13H300V-3H46Z" fill="#5a534a" /><path d="M6 0L46 -13V13Z" fill="#e8d3ac" /><path d="M6 0L20 -4.5V4.5Z" fill={hd > A1 ? '#d63a26' : '#24211d'} /><rect x={276} y={-13} width={24} height={26} fill="#d63a26" /></g></g> : <circle cx={T > 0.62 ? z[0] : -50} cy={T > 0.62 ? z[1] : -50} r={10} fill={tl > A1 ? '#d63a26' : '#24211d'} />}
      </svg>
    </AbsoluteFill>
  );
};
