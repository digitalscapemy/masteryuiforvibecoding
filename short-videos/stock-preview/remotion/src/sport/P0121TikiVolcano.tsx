import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Dewan blacklight: gunung berapi berdenyut, lava pendar mengalir, bola meletus keluar, topeng tiki ukiran berkelip. */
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
const Tiki: React.FC<{x: number; y: number; s: number; c: string; d: string; k: number}> = ({x, y, s, c, d, k}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><path d="M-80 0L-94 -330Q0 -380 94 -330L80 0Z" fill="#1c0a44" /><path d="M-94 -330L-60 -420L-34 -366L0 -446L34 -366L60 -420L94 -330" fill="#1c0a44" stroke={d} /><path d="M-66 -270Q-36 -300 -12 -262L-20 -226Q-46 -214 -66 -236ZM66 -270Q36 -300 12 -262L20 -226Q46 -214 66 -236Z" fill={d} fillOpacity={0.3 + 0.7 * k} stroke={d} /><path d="M0 -240L-22 -170H22Z" /><path d="M-62 -130H62L50 -66H-50Z" stroke={d} /><path d="M-36 -130V-66M-12 -130V-66M12 -130V-66M36 -130V-66" stroke={d} strokeWidth={6} /><path d="M-74 -36H74M-80 -300H80" strokeDasharray="14 12" /></g>;

export const P0121TikiVolcano: React.FC = () => {
  const t = useT();
  const pl = 0.5 + 0.5 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#12042e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.7} r={0.85} c={['#4a12a0', '#220a5c', '#0c0324']} /><RG id="g" c={['#ff3fd0aa', '#ff3fd000']} /><LG id="v" c={['#5a1fb0', '#2a0c64']} /><LG id="l" c={['#fff36b', '#ff6a2e', '#ff2fa0']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(70, (i) => <circle key={i} cx={(i * 347) % W} cy={(i * 191) % 760} r={3 + (i % 4) * 2} fill={['#3dffb0', '#ff4fd8', '#fff36b', '#4fd0ff'][i % 4]} opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        {[[230, -1], [1690, 1]].map(([x, s], q) => A(7, (i) => { const g = -Math.PI / 2 + (i - 3) * 0.42; return <path key={`${q}${i}`} d={`M${x} 860Q${x + Math.cos(g) * 200} ${860 + Math.sin(g) * 360} ${x + Math.cos(g) * 360 + 9 * wave(t, 1, i * 0.1)} ${900 + Math.sin(g) * 420}Q${x + Math.cos(g) * 160} ${870 + Math.sin(g) * 300} ${x} 860Z`} fill="#0d3f4c" stroke="#3dffb0" strokeWidth={5} opacity={0.85} transform={`rotate(${s * 3} ${x} 860)`} />; }))}
        <circle cx={960} cy={330} r={420} fill="url(#g)" opacity={0.6 + 0.4 * pl} />{A(13, (i) => { const u = fr(t * 2 + i / 13), a = (i * 2.4) % 2.2 - 1.1, x = 960 + a * 480 * u, y = 380 - 620 * u + 1050 * u * u; return u < 0.97 && <g key={i}>{i % 3 === 0 ? <g><circle cx={x} cy={y} r={46} fill="#fff36b" opacity={0.3} /><Ball x={x} y={y} r={30} a={u * 20} id={`t${i}`} n={80} c={['#ffffff', '#f4ffb0', '#b6ff4f', '#3f9a2c']} dk="#3f7a2c" /></g> : <circle cx={x} cy={y} r={15 - 6 * u} fill={i % 2 ? '#ff6a2e' : '#ff2fa0'} />}</g>; })}
        <path d="M420 870L780 380H1140L1500 870Z" fill="url(#v)" stroke="#a04fff" strokeWidth={10} strokeLinejoin="round" />{[[560, 760], [700, 640], [1230, 690], [1330, 800], [620, 830], [1130, 560]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l40 -40l52 30l-16 40`} stroke="#a04fff" strokeWidth={6} fill="none" opacity={0.6} />)}
        <path d={`M780 380Q960 ${440 + 12 * pl} 1140 380L1096 430Q1080 560 1120 640Q1130 700 1096 690Q1066 660 1060 560Q1030 500 1010 600Q1020 760 990 800Q960 830 940 780Q930 640 920 560Q890 500 870 590Q860 700 830 700Q800 690 820 600Q850 500 826 430Z`} fill="url(#l)" stroke="#fff36b" strokeWidth={8} strokeLinejoin="round" />{A(9, (i) => { const u = fr(t * 2 + i / 9), x = [850, 965, 1085][i % 3]; return <ellipse key={i} cx={x + 12 * Math.sin(u * 6)} cy={430 + u * ([240, 350, 230][i % 3])} rx={13} ry={22} fill="#fffbd0" opacity={Math.sin(Math.PI * u) * 0.8} />; })}<ellipse cx={960} cy={384} rx={180} ry={30} fill="#fff36b" opacity={0.75 + 0.25 * pl} />
        <path d="M0 860Q960 830 1920 860V1080H0Z" fill="#0f2f4a" /><path d="M0 860Q960 830 1920 860" stroke="#3dffb0" strokeWidth={8} fill="none" /><path d="M640 870Q960 850 1280 870L1420 1080H500Z" fill="#12604a" stroke="#3dffb0" strokeWidth={8} /><ellipse cx={960} cy={960} rx={64} ry={19} fill="#0c0324" stroke="#fff36b" strokeWidth={7} />{[0, 1].map((i) => { const u = fr(t * 2 + i / 2); return <ellipse key={i} cx={960} cy={960} rx={64 + 120 * u} ry={19 + 36 * u} fill="none" stroke="#fff36b" strokeWidth={6 * (1 - u)} opacity={Math.sin(Math.PI * u)} />; })}
        <Tiki x={290} y={960} s={1.2} c="#ff8a2e" d="#3dffb0" k={Math.max(0, wave(t, 3))} /><Tiki x={1630} y={960} s={1.2} c="#4fd0ff" d="#ff4fd8" k={Math.max(0, wave(t, 3, 0.5))} />
      </svg>
    </AbsoluteFill>
  );
};
