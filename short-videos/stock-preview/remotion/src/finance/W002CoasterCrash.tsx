import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: roller coaster di atas landasan graf pasaran yang jatuh. Dua kereta api, setiap satu melintas sekali sepusingan. */
const K = [[-500, 850], [-200, 830], [60, 700], [250, 610], [400, 420], [560, 270], [700, 330], [800, 520], [900, 640], [1010, 560], [1120, 610], [1240, 800], [1360, 860], [1480, 790], [1600, 850], [1760, 915], [2000, 925], [2500, 930]];
const yAt = (x: number) => {
  let i = 1; while (i < K.length - 2 && K[i + 1][0] < x) i++;
  const [p0, p1, p2, p3] = [K[i - 1], K[i], K[i + 1], K[Math.min(i + 2, K.length - 1)]], h = p2[0] - p1[0], u = Math.max(0, Math.min(1, (x - p1[0]) / h));
  const m1 = ((p2[1] - p0[1]) / (p2[0] - p0[0])) * h, m2 = ((p3[1] - p1[1]) / (p3[0] - p1[0])) * h;
  return (2 * u ** 3 - 3 * u * u + 1) * p1[1] + (u ** 3 - 2 * u * u + u) * m1 + (3 * u * u - 2 * u ** 3) * p2[1] + (u ** 3 - u * u) * m2;
};
// jadual masa: laju ikut ketinggian (tenaga)
const T = (() => {
  const a: {x: number; y: number; s: number; t: number}[] = []; let s = 0, t = 0, py = yAt(-420);
  for (let x = -420; x <= 2360; x += 4) { const y = yAt(x), d = Math.hypot(4, y - py); s += d; t += d / (x < 560 ? 5.5 : 5 + Math.sqrt(Math.max(0, y - 262)) * 0.85); a.push({x, y, s, t}); py = y; }
  return a;
})();
const END = T[T.length - 1];
const find = (k: 's' | 't', v: number) => { let lo = 0, hi = T.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m][k] < v) lo = m; else hi = m; } const a = T[lo], b = T[hi], u = Math.max(0, Math.min(1, (v - a[k]) / (b[k] - a[k] || 1))); return {x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, s: a.s + (b.s - a.s) * u, an: Math.atan2(b.y - a.y, b.x - a.x) * 57.3}; };
const TRACK = 'M' + T.filter((_, i) => i % 4 === 0).map((p) => `${p.x} ${p.y.toFixed(1)}`).join('L');
const POSTS = Array.from({length: 40}, (_, i) => i * 50 - 10);
const Car: React.FC<{p: any; lead: boolean; c: string}> = ({p, lead, c}) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${p.an})`}>
    <circle cx={-20} cy={-7} r={8} fill="#1f2a44" /><circle cx={20} cy={-7} r={8} fill="#1f2a44" />
    <path d={lead ? 'M-33 -14V-46H6C26 -46 40 -30 40 -14Z' : 'M-33 -14V-46H33V-14Z'} fill={c} />
    <path d={lead ? 'M-33 -24H37L40 -14H-33Z' : 'M-33 -24H33V-14H-33Z'} fill="#1f2a44" opacity={0.35} />
    <path d="M-24 -46V-60a6 6 0 0 1 12 0v14ZM4 -46V-60a6 6 0 0 1 12 0v14Z" fill="#f4e3c1" />
    <rect x={-33} y={-36} width={66} height={5} fill="#f7d488" />
  </g>
);
export const W002CoasterCrash: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#20385c 0%, #4d6a86 30%, #e8a66a 62%, #f6dcae 80%)'}}>
      <svg width={W} height={H}>
        {Array.from({length: 18}, (_, i) => { const a = (i * 20 + t * 20) * 0.01745; return <path key={i} d={`M1500 760L${1500 + 1700 * Math.cos(a)} ${760 + 1700 * Math.sin(a)}L${1500 + 1700 * Math.cos(a + 0.17)} ${760 + 1700 * Math.sin(a + 0.17)}Z`} fill="#fff0cf" opacity={0.1} />; })}
        <circle cx={1500} cy={760} r={150} fill="#fbe7bd" /><circle cx={1500} cy={760} r={118} fill="#f8c777" />
        <g transform="translate(1690 640)" stroke="#8b4a4a" fill="none" opacity={0.75}>
          <path d="M0 0L-90 300M0 0L90 300" strokeWidth={12} />
          <g transform={`rotate(${t * 60})`}><circle r={190} strokeWidth={9} /><circle r={150} strokeWidth={4} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 0L${190 * Math.cos(i * TAU / 12)} ${190 * Math.sin(i * TAU / 12)}`} strokeWidth={4} />)}</g>
          {Array.from({length: 12}, (_, i) => { const a = i * TAU / 12 + t * TAU / 6; return <path key={i} transform={`translate(${190 * Math.cos(a)} ${190 * Math.sin(a)})`} d="M-15 8H15L10 28H-10ZM-18 8Q0 -14 18 8Z" fill={i % 2 ? '#c6503f' : '#f4e3c1'} stroke="none" />; })}
        </g>
        <path d="M0 860Q300 760 620 850T1240 840T1920 830V1080H0Z" fill="#b8644b" /><path d="M0 930Q420 850 900 925T1920 900V1080H0Z" fill="#7e3b3b" />
        <g stroke="#f4e3c1" strokeWidth={7}>
          {POSTS.map((x, i) => { const y = yAt(x); return <g key={x}><path d={`M${x} ${y + 8}V1000`} />{Array.from({length: Math.floor((1000 - y) / 90)}, (_, j) => { const a = y + 20 + j * 90, n = yAt(x + 50) + 20; return a + 70 > n - 30 && i < 39 ? <path key={j} strokeWidth={3.5} d={`M${x} ${Math.max(a, y + 10)}L${x + 50} ${Math.max(a + 80, n)}M${x} ${a + 80}L${x + 50} ${Math.max(a, n)}`} /> : null; })}</g>; })}
        </g>
        <path d={TRACK} fill="none" stroke="#1f2a44" strokeWidth={20} strokeLinejoin="round" /><path d={TRACK} fill="none" stroke="#d9402f" strokeWidth={10} strokeLinejoin="round" />
        {[560, 900, 1010, 1360, 1480].map((x) => <circle key={x} cx={x} cy={yAt(x)} r={0} />)}
        {[0, 0.5].map((o) => { const h = find('t', ((t + o) % 1) * END.t); return Array.from({length: 5}, (_, i) => { const s = h.s - i * 76; return s > 0 ? <Car key={o + '-' + i} p={find('s', s)} lead={i === 0} c={i % 2 ? '#e9b44c' : '#d9402f'} /> : null; }); })}
        <path d="M0 1000Q500 960 1000 1000T1920 985V1080H0Z" fill="#1f2a44" />
        {Array.from({length: 26}, (_, i) => <g key={i} transform={`translate(${i * 78 + 10} ${1004 - (i % 3) * 5}) rotate(${wave(t, 1, i * 0.13) * 1.5})`}><path d={`M-26 30Q-30 -20 0 ${-46 - (i % 4) * 12}Q30 -20 26 30Z`} fill={i % 2 ? '#1f2a44' : '#182138'} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
