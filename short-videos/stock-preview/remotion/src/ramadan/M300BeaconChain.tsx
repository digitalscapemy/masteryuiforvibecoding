import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rantaian api isyarat hilal: api menyala dari puncak dekat ke puncak jauh merentas banjaran berlapis sapuan dakwat. */
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const FIRE = [{x: 300, s: 1.35, l: 6}, {x: 1590, s: 0.98, l: 5}, {x: 760, s: 0.7, l: 4}, {x: 1290, s: 0.5, l: 3}, {x: 960, s: 0.36, l: 2}, {x: 1130, s: 0.24, l: 1}];
const LAY = [{y: 470, a: 40}, {y: 512, a: 54}, {y: 560, a: 74}, {y: 622, a: 96}, {y: 700, a: 124}, {y: 806, a: 150}, {y: 960, a: 190}];
const PEAK = (l: number) => FIRE.find((f) => f.l === l);
const ridge = (i: number) => { const {y, a} = LAY[i], r = mulberry32(300 + i * 17), h = Array.from({length: 8}, () => [r(), r()]), pk = PEAK(i); const f = (x: number) => { let v = 0; h.forEach(([m, p], k) => { v += (Math.abs(Math.sin((x / W) * Math.PI * (k + 1.4) * (1 + 0.25 * m) + p * TAU)) - 0.5) * a * m * 1.1 / (1 + k * 0.55); }); let o = y - v; if (pk) { const d = (x - pk.x) / (a * 2.1 + 60), g = Math.exp(-d * d), top = y - a * 0.95; o = o * (1 - g) + (top + Math.abs(x - pk.x) * 0.35) * g; } return o; }; const jag = mulberry32(50 + i); let d = ''; for (let x = -10; x <= W + 10; x += 10) d += `${d ? 'L' : 'M'}${x} ${(f(x) + (jag() - 0.5) * (2 + i * 1.3) * (pk && Math.abs(x - pk.x) < 30 * pk.s ? 0.1 : 1)).toFixed(1)}`; return {d, f}; };
const RID = LAY.map((_, i) => ridge(i));
const COL = ['#a9b8c8', '#8fa2b8', '#748aa4', '#5a708e', '#425777', '#2b3d5c', '#16233c'];
const rn = mulberry32(15);
const STAR = Array.from({length: 110}, () => ({x: rn() * W, y: rn() * 400, s: 0.8 + rn() * 2.2, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const BLOT = Array.from({length: 30}, () => ({x: rn() * W, y: rn() * 520, r: 90 + rn() * 230, o: 0.03 + rn() * 0.07, d: rn() > 0.5}));
const DRY = LAY.map((_, i) => { const r = mulberry32(700 + i); return Array.from({length: 24 + i * 5}, () => ({x: r() * W, dy: 14 + r() * (40 + i * 16), l: 40 + r() * 160, w: 1.5 + r() * (2 + i), o: 0.05 + r() * 0.13, s: r() - 0.5})); });

export const M300BeaconChain: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.5) % 1;
  const lit = FIRE.map((_, i) => ss((t - 0.05 - i * 0.075) / 0.06) * (1 - ss((t - 0.8 - (5 - i) * 0.008) / 0.13)));
  const Fire = ({i}: {i: number}) => {
    const f = FIRE[i], e = lit[i], y = RID[f.l].f(f.x), fl = (k: number, p: number) => wave(t0, k, p + i * 0.17);
    const tongue = (w: number, h: number, p: number) => `M${-w} 0C${-w * 1.2} ${-h * 0.35} ${-w * 0.35 + fl(7, p) * w * 0.25} ${-h * 0.6} ${fl(5, p) * w * 0.35} ${-h * (1 + 0.09 * fl(9, p))}C${w * 0.4 + fl(6, p + 0.3) * w * 0.25} ${-h * 0.6} ${w * 1.2} ${-h * 0.35} ${w} 0Z`;
    return <g transform={`translate(${f.x} ${y + 3 * f.s}) scale(${f.s})`}>
      <circle cy={-70} r={330} fill="url(#gw)" opacity={e * (0.8 + 0.08 * fl(5, 0.2))} />
      {/* asap */}
      {Array.from({length: 9}, (_, j) => { const u = (t0 * 2 + j / 9) % 1; return <ellipse key={j} cx={u * u * 170 + 20 * wave(t0, 1, u + j * 0.1)} cy={-120 - u * 330} rx={20 + u * 74} ry={16 + u * 44} fill="#dfe6ee" opacity={0.2 * e * Math.sin(Math.PI * u)} />; })}
      {/* menara batu kecil */}
      <path d="M-46 14L-34 -40H34L46 14Z" fill={COL[Math.min(6, f.l + 1)]} /><path d="M-42 -40H42V-54H-42ZM-42 -54V-66H-28V-54ZM-7 -54V-66H7V-54ZM28 -54V-66H42V-54Z" fill={COL[Math.min(6, f.l + 1)]} />
      <g opacity={Math.min(1, e * 1.6)} transform={`translate(0 -54) scale(${0.3 + 0.7 * e})`}><path d={tongue(36, 132, 0)} fill="#ff6a24" /><path d={tongue(25, 98, 0.2)} fill="#ffa53a" /><path d={tongue(14, 62, 0.45)} fill="#fff0b0" />{Array.from({length: 8}, (_, j) => { const u = (t0 * 3 + j / 8) % 1; return <circle key={j} cx={Math.sin(j * 2.4 + u * 4) * (12 + u * 40)} cy={-60 - u * 190} r={4 * (1 - u)} fill="#ffcf7a" opacity={Math.sin(Math.PI * u)} />; })}</g>
    </g>;
  };
  return (
    <AbsoluteFill style={{background: '#c4cfd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d5273" /><stop offset="0.6" stopColor="#8fa3b8" /><stop offset="1" stopColor="#e9dccb" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffb35a" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ff8a3a" stopOpacity="0.4" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="bl"><stop offset="0" stopColor="#1f3048" /><stop offset="0.8" stopColor="#1f3048" stopOpacity="0.6" /><stop offset="1" stopColor="#1f3048" stopOpacity="0" /></radialGradient><radialGradient id="bw"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          {LAY.map((l, i) => <linearGradient key={i} id={`l${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={l.y - l.a} x2="0" y2={l.y + 190}><stop offset="0" stopColor={COL[i]} /><stop offset="0.45" stopColor={COL[i]} stopOpacity="0.96" /><stop offset="1" stopColor={i < 6 ? '#dfe3e6' : '#0c1526'} /></linearGradient>)}
          <linearGradient id="ms" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2f1ec" stopOpacity="0" /><stop offset="0.5" stopColor="#f2f1ec" stopOpacity="0.75" /><stop offset="1" stopColor="#f2f1ec" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={620} fill="url(#sk)" />{BLOT.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.d ? 'url(#bl)' : 'url(#bw)'} opacity={b.o * 1.4} />)}
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff8e6" opacity={0.5 + 0.35 * wave(t0, s.k, s.p)} />)}
        <g transform="translate(1440 210) rotate(38)"><circle r={86} fill="url(#bw)" opacity={0.22} /><path d="M0 -40A40 40 0 0 1 0 40A46 46 0 0 0 0 -40Z" fill="#fff6dc" /></g>
        {LAY.map((l, i) => { const f = FIRE.findIndex((q) => q.l === i); return <g key={i}>
          {f >= 0 && <Fire i={f} />}
          <path d={`${RID[i].d}V${H + 10}H-10Z`} fill={`url(#l${i})`} />
          {DRY[i].map((s, j) => <path key={j} d={`M${s.x} ${RID[i].f(s.x) + s.dy}q${s.l * 0.4} ${s.l * 0.2 + s.s * 30} ${s.l * 0.7} ${s.l * 0.62}`} stroke={i > 3 ? '#0c1526' : '#33475f'} strokeWidth={s.w} fill="none" opacity={s.o} strokeLinecap="round" />)}
          {f >= 0 && <ellipse cx={FIRE[f].x} cy={RID[i].f(FIRE[f].x) + 34 * FIRE[f].s} rx={190 * FIRE[f].s} ry={60 * FIRE[f].s} fill="url(#gw)" opacity={0.42 * lit[f]} />}
          {i < 6 && [0, 1].map((k) => { const u = (t0 + k * 0.5 + i * 0.13) % 1, w = 760 + i * 60; return <ellipse key={k} cx={-w / 2 + u * (W + w)} cy={l.y + 66 + i * 9} rx={w / 2} ry={15 + i * 4} fill="url(#ms)" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
        </g>; })}
        {/* pain di hadapan */}
        {[[60, 1.2], [150, 0.9], [560, 0.8], [640, 1.05], [1330, 0.9], [1420, 1.15], [1780, 1.3], [1870, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${RID[6].f(x) + 26}) scale(${s}) rotate(${wave(t0, 1, i * 0.17) * 1.2})`} fill="#0c1526"><path d="M-5 10V-190H5V10Z" />{Array.from({length: 7}, (_, j) => <path key={j} d={`M0 ${-196 + j * 24}C${14 + j * 6} ${-176 + j * 24} ${26 + j * 8} ${-168 + j * 25} ${34 + j * 9} ${-160 + j * 26}C${16 + j * 3} ${-164 + j * 25} ${-16 - j * 3} ${-164 + j * 25} ${-34 - j * 9} ${-158 + j * 26}C${-24 - j * 8} ${-170 + j * 25} ${-12 - j * 6} ${-178 + j * 24} 0 ${-196 + j * 24}Z`} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
