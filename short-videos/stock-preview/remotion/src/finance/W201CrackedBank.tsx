import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Fasad bank neoklasik waktu senja: retak bercahaya menjalar dari tangga ke pedimen, serpihan gugur, kemudian pudar. */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const jag = (seed: number, pts: [number, number][], n: number, amp: number) => {
  const r = mulberry32(seed), o: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) {
    const u = k / n, [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    o.push(`${(x0 + (x1 - x0) * u + (r() - 0.5) * amp).toFixed(1)} ${(y0 + (y1 - y0) * u + (r() - 0.5) * amp * 0.5).toFixed(1)}`);
  }
  o.push(pts[pts.length - 1].join(' '));
  return 'M' + o.join('L');
};
const CR = [
  {d: jag(3, [[1330, 905], [1290, 760], [1345, 600], [1310, 470], [1370, 330], [1352, 222]], 6, 34), w: 11, a: 0, b: 0.5},
  {d: jag(7, [[1300, 730], [1180, 640], [1120, 520], [1085, 420]], 6, 30), w: 7, a: 0.16, b: 0.5},
  {d: jag(9, [[1340, 610], [1450, 540], [1520, 420], [1610, 372]], 6, 30), w: 7, a: 0.22, b: 0.55},
  {d: jag(12, [[1366, 340], [1450, 300], [1530, 296]], 5, 22), w: 5, a: 0.36, b: 0.58},
  {d: jag(15, [[1314, 470], [1230, 400], [1200, 340]], 5, 22), w: 5, a: 0.32, b: 0.56},
];
const DEB = (() => { const r = mulberry32(40); return Array.from({length: 26}, () => ({x: 1100 + r() * 480, y: 330 + r() * 260, s: 5 + r() * 15, p: 0.3 + r() * 0.42, rot: r() * 360, k: r() > 0.5 ? 1 : -1, vx: (r() - 0.5) * 120})); })();
const CITY = (() => { const r = mulberry32(8); return Array.from({length: 34}, (_, i) => ({x: i * 60 - 30, w: 44 + r() * 40, h: 90 + r() * 210, l: Array.from({length: 7}, () => [r(), r(), r()])})); })();

export const W201CrackedBank: React.FC = () => {
  const t = useT(), fade = 1 - ss(0.84, 0.985, t), heat = fade * (0.8 + 0.2 * wave(t, 6));
  const shake = ss(0.05, 0.2, t) * (1 - ss(0.5, 0.65, t)), sx = wave(t, 30) * 2.4 * shake;
  return (
    <AbsoluteFill style={{background: '#1b2340'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141d3d" /><stop offset="0.5" stopColor="#4a4a78" /><stop offset="0.82" stopColor="#d3796a" /><stop offset="1" stopColor="#f3b27a" /></linearGradient>
          <linearGradient id="col" x1="0" x2="1"><stop offset="0" stopColor="#6a6480" /><stop offset="0.3" stopColor="#d9c8bd" /><stop offset="0.62" stopColor="#b09fa3" /><stop offset="1" stopColor="#4b4767" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbc9bd" /><stop offset="1" stopColor="#8f829a" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1732" /><stop offset="1" stopColor="#3a2c48" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f5a70" /><stop offset="1" stopColor="#1f1d38" /></linearGradient>
          <radialGradient id="hot"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.6" /><stop offset="1" stopColor="#ff6a2c" stopOpacity="0" /></radialGradient>
          <radialGradient id="dust"><stop offset="0" stopColor="#e7c0a4" stopOpacity="0.5" /><stop offset="1" stopColor="#e7c0a4" stopOpacity="0" /></radialGradient>
          <radialGradient id="vig" r="0.8"><stop offset="0.55" stopColor="#0b0f24" stopOpacity="0" /><stop offset="1" stopColor="#0b0f24" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={900} fill="url(#sky)" />
        {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${wave(t, 1, i * 0.27) * 26} 0)`} d={`M${-100 + i * 420} ${250 + i * 90}q160 -46 330 -8t420 -14q-90 52 -300 46t-450 -24Z`} fill="#f7b08c" opacity={0.14 + i * 0.05} />)}
        <g>{CITY.map((b, i) => <g key={i}><rect x={b.x} y={900 - b.h} width={b.w} height={b.h} fill={i % 2 ? '#3c3860' : '#46406a'} />{b.l.map((l, k) => <rect key={k} x={b.x + 6 + l[0] * (b.w - 18)} y={900 - b.h + 12 + l[1] * (b.h - 40)} width={5} height={8} fill="#ffd08a" opacity={0.35 + 0.35 * wave(t, 1, l[2])} />)}</g>)}</g>
        <path d="M0 880H1920V1080H0Z" fill="url(#gr)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${1350 + (i - 4) * 150} 960L${1350 + (i - 4) * 520} 1080`} stroke="#17152c" strokeWidth={3} opacity={0.5} />)}
        <path d="M0 985H1920M0 1030H1920" stroke="#17152c" strokeWidth={3} opacity={0.45} />
        <ellipse cx={1350} cy={962} rx={620} ry={34} fill="#120f26" opacity={0.55} />
        <g transform={`translate(${sx} 0)`}>
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={860 - 0 + i * 18} y={940 - i * 17} width={980 - i * 36} height={18} fill={i % 2 ? '#a898a4' : '#bdaaae'} /><rect x={860 + i * 18} y={940 - i * 17} width={980 - i * 36} height={4} fill="#f0dccb" /></g>)}
          <rect x={950} y={430} width={800} height={446} fill="url(#in)" />
          <rect x={1255} y={560} width={190} height={300} fill="#2a2140" stroke="#8c7a86" strokeWidth={9} /><path d="M1350 560V860M1270 610h65v90h-65zM1365 610h65v90h-65zM1270 730h65v110h-65zM1365 730h65v110h-65z" stroke="#6b5a70" strokeWidth={4} fill="none" />
          {[1010, 1140, 1510, 1640].map((x) => <g key={x}><rect x={x - 5} y={530} width={62} height={190} fill="#ffc778" opacity={0.55 + 0.1 * wave(t, 2, x / 777)} /><path d={`M${x + 26} 530v190M${x - 5} 600h62M${x - 5} 660h62`} stroke="#3a2c48" strokeWidth={5} /></g>)}
          {[960, 1092, 1224, 1412, 1544, 1676].map((x) => (
            <g key={x}>
              <path d={`M${x} 836L${x + 5} 462H${x + 57}L${x + 62} 836Z`} fill="url(#col)" />
              {[12, 22, 32, 42, 51].map((k) => <path key={k} d={`M${x + k} 834L${x + 1 + k * 0.96} 466`} stroke="#57506f" strokeWidth={2.4} opacity={0.6} />)}
              <rect x={x - 9} y={834} width={80} height={26} rx={5} fill="url(#st)" /><path d={`M${x - 10} 430H${x + 72}L${x + 62} 464H${x}Z`} fill="url(#st)" /><circle cx={x + 1} cy={446} r={11} fill="#a4949c" /><circle cx={x + 61} cy={446} r={11} fill="#8f8092" />
            </g>
          ))}
          <rect x={922} y={372} width={856} height={60} fill="url(#st)" /><rect x={922} y={372} width={856} height={7} fill="#f7e4d2" /><path d="M922 402H1778" stroke="#8b7d92" strokeWidth={4} />
          {Array.from({length: 30}, (_, i) => <rect key={i} x={934 + i * 28.4} y={410} width={15} height={17} fill="#8b7d92" />)}
          <path d="M900 372L1350 196L1800 372Z" fill="url(#st)" /><path d="M982 356L1350 218L1718 356Z" fill="#8f829a" /><path d="M900 372L1350 196L1800 372" stroke="#fbe8d6" strokeWidth={8} fill="none" />
          <circle cx={1350} cy={304} r={36} fill="#b8a5a9" stroke="#e8d5c6" strokeWidth={6} /><circle cx={1350} cy={304} r={18} fill="#8f829a" />
        </g>
        <ellipse cx={1330} cy={600} rx={430} ry={420} fill="url(#hot)" opacity={ss(0.1, 0.5, t) * heat * 0.8} />
        <g transform={`translate(${sx} 0)`} fill="none" strokeLinejoin="round" opacity={fade}>
          {CR.map((c, i) => { const p = ss(c.a, c.b, t), D = {strokeDasharray: '1 1.01', strokeDashoffset: 1 - p, pathLength: 1}; return p > 0.002 && <g key={i}>
            <path d={c.d} {...D} stroke="#ff6a24" strokeWidth={c.w * 3.4} opacity={0.22 * heat} /><path d={c.d} {...D} stroke="#160d20" strokeWidth={c.w * 1.5} /><path d={c.d} {...D} stroke="#ff8a32" strokeWidth={c.w * 0.75} opacity={heat} /><path d={c.d} {...D} stroke="#fff0bd" strokeWidth={c.w * 0.3} opacity={heat} />
          </g>; })}
        </g>
        {DEB.map((d, i) => { const u = (t - d.p) / 0.17; if (u <= 0 || u >= 1) return null; const y = d.y + u * u * (930 - d.y); return <path key={i} transform={`translate(${d.x + d.vx * u} ${y}) rotate(${d.rot + u * 300 * d.k}) scale(${Math.min(1, u * 8) * Math.min(1, (1 - u) * 10)})`} d={`M${-d.s} ${-d.s * 0.5}L${d.s * 0.4} ${-d.s}L${d.s} ${d.s * 0.4}L${-d.s * 0.3} ${d.s}Z`} fill={i % 2 ? '#d9c8bd' : '#8f829a'} />; })}
        {[1130, 1290, 1440, 1590].map((x, i) => { const u = ((t * 1 + i * 0.13) % 1), o = ss(0.35, 0.6, t) * (1 - ss(0.75, 0.95, t)); return <ellipse key={x} cx={x + wave(t, 1, i * 0.3) * 30} cy={925 - u * 40} rx={190} ry={58} fill="url(#dust)" opacity={o} />; })}
        <rect width={W} height={H} fill="url(#vig)" />
      </svg>
    </AbsoluteFill>
  );
};
