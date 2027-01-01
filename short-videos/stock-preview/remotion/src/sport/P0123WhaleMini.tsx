import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Paus vinil mengibas ekor, pancutan air mengangkat bola yang berputar di puncak; lopak beriak. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };

export const P0123WhaleMini: React.FC = () => {
  const t = useT();
  const j = 0.5 + 0.5 * wave(t, 2), hgt = 210 + 110 * j, tl = 9 * wave(t, 2, 0.25), bl = pulse(fr(2 * t), 0.5, 0.03), top = 420 - hgt;
  return (
    <AbsoluteFill style={{background: '#ffd65a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.6} cy={0.35} r={0.9} c={['#fff0a8', '#ffd65a', '#f7b52e']} /><RG id="w" cx={0.35} cy={0.25} r={0.9} c={['#8fd6ff', '#3f9ff0', '#1f6fd0', '#12489a']} /><LG id="bl" c={['#ffffff', '#dcecf8', '#a9c6e0']} /><LG id="wt" c={['#ffffff', '#a8e4ff']} /><LG id="g" c={['#5fd08a', '#2f9f62']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(14, (i) => <circle key={i} cx={(i * 311) % W} cy={70 + ((i * 173) % 640)} r={30 + (i % 4) * 22} fill="#fff" opacity={0.16} />)}<path d="M0 840H1920V1080H0Z" fill="url(#g)" /><path d="M0 840H1920V862H0Z" fill="#8fe8ae" />{A(14, (i) => <path key={i} d={`M${i * 150 - 60} 862H${i * 150 + 15}L${i * 150 - 45} 1080H${i * 150 - 130}Z`} fill="#fff" opacity={0.1} />)}
        <ellipse cx={1120} cy={930} rx={520} ry={64} fill="#1f7fc4" /><ellipse cx={1120} cy={922} rx={500} ry={54} fill="#5fc4f4" />{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={1120} cy={922} rx={330 + 170 * u} ry={34 + 20 * u} fill="none" stroke="#fff" strokeWidth={8 * (1 - u)} opacity={Math.sin(Math.PI * u) * 0.9} />; })}
        <g transform={`rotate(${tl} 1420 760)`}><path d="M1380 800Q1560 780 1590 640L1560 560Q1480 560 1450 500Q1560 470 1606 540Q1650 460 1760 490Q1740 560 1650 566L1640 660Q1620 860 1400 900Z" fill="url(#w)" /><path d="M1470 512Q1540 500 1590 556" stroke="#c9ecff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} /></g>
        <path d="M640 740Q640 430 1010 420Q1400 420 1500 740Q1510 900 1360 920H800Q640 900 640 740Z" fill="url(#w)" /><path d="M652 800Q900 870 1230 812Q1420 780 1494 780Q1496 900 1360 920H800Q680 908 652 800Z" fill="url(#bl)" />{A(6, (i) => <path key={i} d={`M${740 + i * 90} ${846 + 10 * Math.sin(i)}Q${760 + i * 100} 890 ${800 + i * 96} 912`} stroke="#9fbcd8" strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M740 560Q830 460 980 450" stroke="#d9f2ff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.85} /><circle cx={700} cy={650} r={16} fill="#d9f2ff" opacity={0.85} />
        <g><ellipse cx={850} cy={690} rx={34} ry={Math.max(4, 40 * (1 - bl))} fill="#12264a" /><circle cx={862} cy={674} r={12 * (1 - bl)} fill="#fff" /><circle cx={776} cy={760} r={30} fill="#ff8fa8" opacity={0.7} /><path d="M680 776Q760 840 870 790" stroke="#12264a" strokeWidth={11} fill="none" strokeLinecap="round" /></g><path d={`M1090 800Q${1060 + tl * 2} 930 ${1180 + tl * 3} 950Q1230 880 1200 790Z`} fill="url(#w)" stroke="#12489a" strokeWidth={5} /><ellipse cx={1030} cy={424} rx={46} ry={12} fill="#12489a" />
        <path d={`M1006 424Q1016 ${420 - hgt * 0.5} 984 ${top + 36}Q1030 ${top + 4} 1076 ${top + 36}Q1044 ${420 - hgt * 0.5} 1054 424Z`} fill="url(#wt)" />{[-1, 1].map((s) => A(4, (i) => { const r = 60 + i * 34; return <path key={`${s}${i}`} d={`M${1030 + s * 10} ${top + 34}q${s * r * 0.5} ${-44 + i * 7} ${s * r} ${60 + i * 46}`} stroke={i % 2 ? '#a8e4ff' : '#fff'} strokeWidth={17 - i * 3} fill="none" strokeLinecap="round" />; }))}{A(22, (i) => { const u = fr(t * 4 + i * 0.137), s = i % 2 ? 1 : -1, v = 90 + (i % 5) * 34; return <circle key={i} cx={1030 + s * v * u * 1.3} cy={top + 30 - 130 * u + 620 * u * u} r={11 - (i % 3) * 3} fill={i % 3 ? '#fff' : '#8fdcff'} opacity={1 - u * 0.5} />; })}
        <Ball x={1030 + 7 * wave(t, 4)} y={top - 30} r={62} a={t * TAU * 4} />{[[300, 880, '#ff6b5a'], [420, 940, '#8f6bff']].map(([x, y, c], i) => <g key={i}><ellipse cx={+x + 12} cy={+y + 36} rx={44} ry={9} fill="#1f6a42" opacity={0.4} /><circle cx={+x} cy={+y} r={38} fill={String(c)} /><path d={dimples(36, i + t * TAU, 0, 90)} transform={`translate(${x} ${y})`} fill="#fff" opacity={0.3} /></g>)}<rect x={196} y={560} width={11} height={330} fill="#fff" /><path d={flagD(140, 84, t, 2, 13, true)} transform="translate(207 564)" fill="#ff6b5a" /><ellipse cx={201} cy={890} rx={44} ry={12} fill="#154a34" />
      </svg>
    </AbsoluteFill>
  );
};
