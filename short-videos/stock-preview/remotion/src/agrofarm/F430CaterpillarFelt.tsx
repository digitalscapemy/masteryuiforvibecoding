import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain felt berjahit: ulat bulu merayap atas urat daun kubis, badan berombak, sambil mengunyah. */
const P = 960;
const vy = (x: number) => 790 + 16 * Math.sin((TAU * x) / P);
const r = mulberry32(430);
const fib = (n: number, w: number, h: number) => Array.from({length: n}, () => { const x = r() * w, y = r() * h, a = r() * TAU, l = 8 + r() * 16; return `M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)} ${(Math.cos(a + 0.7) * l * 1.6).toFixed(1)} ${(Math.sin(a + 0.7) * l * 1.6).toFixed(1)}`; }).join('');
const F1 = fib(330, 240, 240), F2 = fib(260, 240, 240);
const N = 9;

const Felt: React.FC<{d: string; c: string; st?: string; tr?: string; sh?: number; ins?: number}> = ({d, c, st = '#fff', tr, sh = 9, ins = 0.9}) => (
  <g transform={tr}><path d={d} fill="#17322a" opacity={0.28} transform={`translate(${sh * 0.7} ${sh})`} /><path d={d} fill={c} /><path d={d} fill="url(#fa)" /><path d={d} fill="url(#fb)" /><path d={d} fill="none" stroke={st} strokeOpacity={0.9} strokeWidth={4} strokeDasharray="15 10" strokeLinecap="round" transform={`scale(${ins})`} /></g>
);
const circ = (R: number, w = 1) => `M${-R * w} 0A${R * w} ${R} 0 1 0 ${R * w} 0A${R * w} ${R} 0 1 0 ${-R * w} 0Z`;

export const F430CaterpillarFelt: React.FC = () => {
  const t = useT(), off = t * P;
  let edge = '', under = ''; for (let x = -40; x <= P * 4; x += 16) { const y = vy(x) + 7 * Math.sin((TAU * x) / 120); edge += `${edge ? 'L' : 'M'}${x} ${y.toFixed(1)}`; under = `L${x} ${(vy(x) + 330).toFixed(1)}` + under; }
  const seg = Array.from({length: N}, (_, i) => { const u = i / (N - 1), x = 560 + i * 98, hump = Math.max(0, wave(t, 6, -u * 1.0 + 0.1)) ** 1.5 * 92, sq = 14 * wave(t, 6, -u + 0.3); return {x: x + sq, y: vy(x + sq + off) - 74 - hump, h: hump, i}; });
  const head = seg[N - 1], chew = wave(t, 20), hx = head.x + 104 + 8 * wave(t, 6, -0.9), hy = vy(hx + off) - 122 - head.h * 0.4 + 10 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="fa" width="240" height="240" patternUnits="userSpaceOnUse"><path d={F1} stroke="#fff" strokeOpacity="0.16" strokeWidth="1.7" fill="none" /></pattern>
          <pattern id="fb" width="240" height="240" patternUnits="userSpaceOnUse" patternTransform="translate(60 90)"><path d={F2} stroke="#0c241c" strokeOpacity="0.13" strokeWidth="1.7" fill="none" /></pattern>
          <radialGradient id="vg" cx="0.5" cy="0.42" r="0.75"><stop offset="0.5" stopColor="#3f2a1a" stopOpacity="0" /><stop offset="1" stopColor="#3f2a1a" stopOpacity="0.3" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#f3e3c2" /><rect width={W} height={H} fill="url(#fa)" /><rect width={W} height={H} fill="url(#fb)" />
        <Felt tr={`translate(270 250) rotate(${8 * wave(t, 1)})`} d={Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU, k = 116 + 22 * Math.cos(12 * a); return `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('') + 'Z'} c="#efb23e" ins={0.8} />
        {[[760, 170, 1, 0], [1590, 230, 1.25, 0.4]].map(([x, y, s, p], i) => <Felt key={i} tr={`translate(${x + 30 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-120 34C-168 30 -160 -34 -106 -30C-94 -82 -20 -88 4 -50C40 -84 100 -60 96 -20C148 -22 148 34 104 34Z" c="#fdfaf0" st="#8fb9c4" ins={0.88} />)}
        <g transform={`translate(${-(off % P)} 0)`}>
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>{[[150, 0.9, '#e2705a'], [470, 0.7, '#5f9fb0'], [760, 1, '#d9569a']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} ${vy(x as number) + 20}) scale(${s}) rotate(${4 * wave(t, 2, i * 0.3)})`}><path d="M0 10C-8 -80 8 -160 0 -236" stroke="#4d8a52" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M0 10C-8 -80 8 -160 0 -236" stroke="#d8efc0" strokeWidth={3.4} strokeDasharray="12 9" fill="none" /><g transform="translate(0 -240)">{Array.from({length: 6}, (_, q) => <Felt key={q} tr={`rotate(${q * 60}) translate(0 -50)`} d={circ(36, 0.8)} c={c as string} sh={5} ins={0.8} />)}<circle r={27} fill="#fdf3d8" /><circle r={27} fill="url(#fb)" />{[[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={4} fill="#7a5a3a" />)}<path d="M-7 -7L7 7M7 -7L-7 7" stroke="#e2705a" strokeWidth={3} /></g></g>)}</g>)}
        </g>
        {/* daun kubis: tepi berkerut, urat jahitan */}
        <g transform={`translate(${-(off % P)} 0)`}>
          <path d={edge + under + 'Z'} fill="#17322a" opacity={0.3} transform="translate(0 -12)" /><path d={edge + under + 'Z'} fill="#7db653" /><path d={edge + under + 'Z'} fill="url(#fa)" /><path d={edge + under + 'Z'} fill="url(#fb)" />
          <path d={edge} stroke="#f2fbd8" strokeWidth={5} strokeDasharray="20 12" strokeLinecap="round" fill="none" transform="translate(0 24)" />
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>{[60, 220, 380, 540, 700, 860].map((x, i) => <path key={x} d={`M${x} ${vy(x) + 54}C${x + 20} ${vy(x) + 130} ${x + 60} ${vy(x) + 190} ${x + 110} 1090`} stroke={i % 2 ? '#c5e69a' : '#4f8a3f'} strokeWidth={i % 2 ? 6 : 5} strokeDasharray={i % 2 ? '18 12' : '10 10'} fill="none" strokeLinecap="round" />)}{[300, 640].map((x, i) => <g key={x} transform={`translate(${x} ${vy(x) + 150})`}><circle r={30 - i * 8} fill="#f3e3c2" /><circle r={30 - i * 8} fill="none" stroke="#3f7434" strokeWidth={5} strokeDasharray="9 7" /></g>)}</g>)}
        </g>
        {/* ulat */}
        {seg.map((s) => { const b = vy(s.x + off); return <g key={`l${s.i}`}>{[-20, 20].map((d) => <path key={d} d={`M${s.x + d} ${s.y + 50}L${s.x + d + 6 * wave(t, 6, -s.i / 8)} ${Math.min(b + 8, s.y + 96)}`} stroke="#d99a2e" strokeWidth={21} strokeLinecap="round" />)}</g>; })}
        {seg.map((s) => <g key={s.i}><Felt tr={`translate(${s.x} ${s.y})`} d={circ(74 - (s.i === 0 ? 16 : s.i === 1 ? 6 : 0))} c={s.i % 2 ? '#a9cf4e' : '#6fae4a'} ins={0.86} /><g transform={`translate(${s.x} ${s.y - 6})`}><circle r={18} fill={s.i % 2 ? '#e2705a' : '#efb23e'} /><circle r={18} fill="url(#fb)" /><path d="M-26 0L-16 0M26 0L16 0M0 -26V-16M0 26V16" stroke="#fff6dc" strokeWidth={4} strokeLinecap="round" /></g><path d={`M${s.x - 12} ${s.y - 72}l-6 -30M${s.x + 12} ${s.y - 72}l6 -30`} stroke="#3f7434" strokeWidth={6} strokeLinecap="round" /></g>)}
        <g transform={`translate(${hx} ${hy}) rotate(${5 * wave(t, 2, 0.2)})`}>
          <path d={`M-22 -88C-34 -140 -60 -150 -${70 + 6 * wave(t, 4)} -168M26 -90C30 -140 56 -152 ${66 + 6 * wave(t, 4, 0.2)} -172`} stroke="#3f7434" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={-70 - 6 * wave(t, 4)} cy={-170} r={17} fill="#e2705a" /><circle cx={66 + 6 * wave(t, 4, 0.2)} cy={-174} r={17} fill="#e2705a" />
          <Felt d={circ(98)} c="#efb23e" ins={0.88} />
          {[-22, 46].map((x) => { const bl = Math.abs(wave(t, 1, 0.13)) < 0.03 ? 0.12 : 1; return <g key={x} transform={`translate(${x} -16) scale(1 ${bl})`}><circle r={21} fill="#fffaf0" /><circle cx={5} cy={2} r={13} fill="#2b2118" /><circle cx={9} cy={-3} r={4.6} fill="#fff" /></g>; })}
          <circle cx={-46} cy={24} r={14} fill="#f19a7c" opacity={0.8} /><circle cx={74} cy={24} r={14} fill="#f19a7c" opacity={0.8} />
          <path d={`M-8 34Q14 ${46 + chew * 3} 38 32Q14 ${60 + chew * 13} -8 34Z`} fill="#7a2f22" />
          <g transform={`translate(${20} ${50 + chew * 4}) rotate(${-14 + chew * 5})`}><Felt d="M0 0C30 -26 84 -20 100 6C84 36 30 34 0 0Z" c="#7db653" sh={5} ins={0.86} st="#e9f7c8" /></g>
        </g>
        {Array.from({length: 7}, (_, i) => { const p = (t * 4 + i / 7) % 1; return <path key={i} transform={`translate(${hx + 50 + 60 * Math.sin(i * 2.3) * p} ${hy + 60 + 130 * p * p - 30 * p}) rotate(${p * 300 + i * 50}) scale(${1 - p})`} d="M-12 -4L4 -10L12 4L-6 9Z" fill="#7db653" stroke="#4f8a3f" strokeWidth={2} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
