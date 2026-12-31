import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Katil ICU elektrik: bahagian kepala dan lutut naik turun, aktuator bersambung ikut memanjang. */
export const D071IcuBed: React.FC = () => {
  const t = useT(), h = 0.5 - 0.5 * Math.cos(TAU * t), ah = -52 * h, k = 20 * (0.5 - 0.5 * Math.cos(TAU * (t + 0.12))), lf = -26 * (0.5 - 0.5 * Math.cos(TAU * (t + 0.3)));
  const rad = (d: number) => (d * Math.PI) / 180, hx = 880, hy = 640 + lf, sx = 1090;
  const kn = [sx + 210 * Math.cos(rad(-k)), hy + 210 * Math.sin(rad(-k))], ft = [kn[0] + 250 * Math.cos(rad(k * 0.6)), kn[1] + 250 * Math.sin(rad(k * 0.6))];
  const hd = [hx - 330 * Math.cos(rad(-ah)), hy - 330 * Math.sin(rad(-ah))], mid = [hx - 190 * Math.cos(rad(-ah)), hy - 190 * Math.sin(rad(-ah)) + 26];
  const Sg: React.FC<{a: number[]; b: number[]; w: number; c: string}> = ({a, b, w, c}) => <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const off = (p: number[], q: number[], d: number) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [((q[1] - p[1]) / l) * d, (-(q[0] - p[0]) / l) * d]; return [[p[0] + n[0], p[1] + n[1]], [q[0] + n[0], q[1] + n[1]]]; };
  const [m1a, m1b] = off(hd, [hx, hy], 44), [m3a, m3b] = off([sx, hy], kn, 44), [m4a, m4b] = off(kn, ft, 44), rl = off(hd, [hx, hy], 128);
  return (
    <Sv bg="#dcebf5">
      <defs><G id="wl" v s="0 #eff7fb, 1 #cfe2ee" /><G id="fl" v s="0 #d9b48c, 1 #a87f58" /><G id="sk" v s="0 #9fd0ee, .7 #e6f4fb, 1 #fbf3e0" /><G id="mt" v s="0 #f2f6f8, 1 #a9bac5" /><R id="sh" s="0 #4a3420 .5, 1 #4a3420 0" /><G id="ry" d="0 0 1 1" s="0 #fff8dc .55, 1 #fff8dc 0" /></defs>
      <rect width={W} height={860} fill="url(#wl)" /><rect y={620} width={W} height={240} fill="#bcd6e6" opacity={0.55} /><rect y={612} width={W} height={12} fill="#c79b6e" /><rect y={860} width={W} height={220} fill="url(#fl)" />{N(7).map((i) => <path key={i} d={`M0 ${884 + i * i * 6}H1920`} stroke="#8a6340" strokeWidth={2.500} opacity={0.4} />)}
      <g><rect x={1330} y={100} width={450} height={410} rx={14} fill="#fff" /><rect x={1350} y={120} width={410} height={370} fill="url(#sk)" /><path d="M1350 430Q1440 380 1540 420T1760 400V490H1350Z" fill="#8cc6a0" /><circle cx={1660} cy={200} r={34} fill="#fff6d2" />{[0, 1].map((i) => <ellipse key={i} cx={1350 + mod(i / 2 + t) * 410} cy={210 + i * 70} rx={64 * Math.sin(Math.PI * mod(i / 2 + t))} ry={17} fill="#fff" opacity={0.85} />)}<path d="M1555 120V490M1350 300H1760" stroke="#fff" strokeWidth={13} /><path d="M1330 512H1780V530H1330Z" fill="#c79b6e" /><path d="M1350 490L1760 490L1340 960H620Z" fill="url(#ry)" opacity={0.6} /></g>
      <path d="M1840 0H1920V880Q1880 860 1850 880Q1830 600 1850 300Z" fill="#8fc0d8" /><path d={`M1270 0H1340Q${1330 + 8 * wave(t, 1)} 400 1300 560Q1290 580 1270 570Q${1285 + 6 * wave(t, 1)} 300 1270 0Z`} fill="#8fc0d8" opacity={0.8} />
      <ellipse cx={1010} cy={962} rx={600} ry={38} fill="url(#sh)" />
      <path d="M620 890H1420" stroke="#7b8f9c" strokeWidth={30} strokeLinecap="round" /><path d="M620 882H1420" stroke="#eaf1f4" strokeWidth={9} strokeLinecap="round" />{[650, 1390].map((x) => <g key={x} transform={`translate(${x} 928)`}><path d="M-12 -34H12V4H-12Z" fill="#7b8f9c" /><circle r={30} fill="#2b3a45" /><circle r={13} fill="#c7d3da" /></g>)}
      {[[760, 1010], [1010, 760]].map(([a, b], i) => <path key={i} d={`M${a} 880L${b} ${hy + 46}`} stroke={i ? '#a9bac5' : '#8ba0ad'} strokeWidth={24} strokeLinecap="round" />)}{[[1130, 1340], [1340, 1130]].map(([a, b], i) => <path key={i} d={`M${a} 880L${b} ${hy + 46}`} stroke={i ? '#a9bac5' : '#8ba0ad'} strokeWidth={24} strokeLinecap="round" />)}<circle cx={885} cy={(880 + hy + 46) / 2} r={13} fill="#5b6f7c" /><circle cx={1235} cy={(880 + hy + 46) / 2} r={13} fill="#5b6f7c" />
      <rect x={600} y={hy + 28} width={840} height={36} rx={14} fill="url(#mt)" /><path d={`M900 ${hy + 46}L${mid[0]} ${mid[1]}`} stroke="#5b6f7c" strokeWidth={22} strokeLinecap="round" /><path d={`M${(900 + mid[0]) / 2} ${(hy + 46 + mid[1]) / 2}L${mid[0]} ${mid[1]}`} stroke="#eaf1f4" strokeWidth={11} strokeLinecap="round" />
      <Sg a={hd} b={[hx, hy]} w={24} c="#8ba0ad" /><Sg a={[hx, hy]} b={[sx, hy]} w={24} c="#8ba0ad" /><Sg a={[sx, hy]} b={kn} w={24} c="#8ba0ad" /><Sg a={kn} b={ft} w={24} c="#8ba0ad" />
      <path d={`M${m1a.join(' ')}L${hx} ${hy - 44}L${sx} ${hy - 44}L${m3b.join(' ')}L${m4b.join(' ')}`} stroke="#3f7fb0" strokeWidth={66} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={`M${m1a.join(' ')}L${hx} ${hy - 44}L${sx} ${hy - 44}L${m3b.join(' ')}L${m4b.join(' ')}`} stroke="#fff" strokeWidth={42} strokeLinejoin="round" strokeLinecap="round" fill="none" transform="translate(0 -20)" />
      <path d={`M${sx - 60} ${hy - 92}L${m3b[0]} ${m3b[1] - 48}L${m4b[0] + 6} ${m4b[1] - 44}`} stroke="#6fb6d6" strokeWidth={46} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={`M${sx - 60} ${hy - 106}L${m3b[0]} ${m3b[1] - 62}L${m4b[0] + 6} ${m4b[1] - 58}`} stroke="#a9d8ec" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={`M${sx - 76} ${hy - 114}V${hy - 70}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
      <g transform={`translate(${rl[0][0] + 62 * Math.cos(rad(-ah))} ${rl[0][1] + 62 * Math.sin(rad(-ah))}) rotate(${-ah})`}><path d="M-60 6Q-66 -34 0 -36Q70 -34 64 6Q60 34 0 32Q-58 34 -60 6Z" fill="#fff" stroke="#b9cfdc" strokeWidth={4} /></g>
      <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${-ah})`}><rect x={-34} y={-160} width={34} height={190} rx={15} fill="#c79b6e" /><rect x={-28} y={-150} width={10} height={170} rx={5} fill="#e6c49c" /></g><g transform={`translate(${ft[0]} ${ft[1]}) rotate(${k * 0.6})`}><rect x={4} y={-120} width={32} height={150} rx={15} fill="#c79b6e" /></g>
      <path d={`M960 ${hy - 6}V${hy - 150}H1180V${hy - 6}M1034 ${hy - 150}V${hy - 6}M1108 ${hy - 150}V${hy - 6}`} stroke="#eaf1f4" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M960 ${hy - 6}V${hy - 150}H1180V${hy - 6}`} stroke="#9fb2be" strokeWidth={3} fill="none" transform="translate(7 7)" strokeLinejoin="round" />
      <g><path d="M430 930V240M390 240H474M380 934L430 900L480 934" stroke="#8ba0ad" strokeWidth={12} strokeLinecap="round" fill="none" /><g transform={`translate(400 244) rotate(${2.5 * wave(t, 3)})`}><path d="M-32 6h64v100q-32 36 -64 0z" fill="#bfe8f5" stroke="#fff" strokeWidth={4} /><path d="M-30 50h60v56q-30 32 -60 0z" fill="#7fcbe6" /></g><path d={`M400 384C410 560 540 620 ${hx - 120} ${hy - 60}`} stroke="#7fcbe6" strokeWidth={5} fill="none" /></g>
    </Sv>
  );
};
