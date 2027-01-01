import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Palang condong ikut kedudukan bola (fasa fizik betul), cawan hujung naik turun, jarum skala bergerak. */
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

export const P0094SeesawBeam: React.FC = () => {
  const t = useT();
  const a = 9.5 * Math.sin(TAU * 2 * t), x = -430 * Math.cos(TAU * 2 * t - Math.PI / 2 + 0.9) , ra = (a * Math.PI) / 180, PX = 960, PY = 640, lift = -58;
  const at = (s: number, n: number): [number, number] => [PX + s * Math.cos(ra) - n * Math.sin(ra), PY + s * Math.sin(ra) + n * Math.cos(ra)], [bx, by] = at(x, lift - 20);
  return (
    <AbsoluteFill style={{background: '#ffe2a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#fff0c4', '#ffd98a']} /><LG id="f" c={['#f4b94a', '#d9902c']} /><LG id="bm" c={['#8fd0a8', '#3f9a70', '#2a7454']} /><LG id="pv" x={1} y={0} c={['#ff8a6b', '#e0553f', '#a8342c']} /><LG id="cu" x={1} y={0} c={['#ffffff', '#e9efe9', '#b9c7bd']} /><RG id="sp" c={['#fffbe6', '#fffbe600']} /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={960} cy={420} r={760} fill="url(#sp)" /><path d="M0 860H1920V1080H0Z" fill="url(#f)" /><path d="M0 860H1920" stroke="#ffe9b4" strokeWidth={6} />
        <g opacity={0.9}><path d="M700 420A300 300 0 0 1 1220 420" stroke="#e0a548" strokeWidth={10} fill="none" />{A(17, (i) => { const g = ((-120 + i * 15 - 90 + 90) * Math.PI) / 180 - 0, q = -Math.PI / 2 + ((i - 8) * 7.5 * Math.PI) / 180; void g; return <path key={i} d={`M${960 + Math.cos(q) * 318} ${570 + Math.sin(q) * 318}L${960 + Math.cos(q) * (i % 4 ? 340 : 360)} ${570 + Math.sin(q) * (i % 4 ? 340 : 360)}`} stroke="#c98a2c" strokeWidth={i % 4 ? 4 : 9} strokeLinecap="round" />; })}<path d={`M960 570L${960 + Math.sin(ra * 4) * 290} ${570 - Math.cos(ra * 4) * 290}`} stroke="#e0553f" strokeWidth={9} strokeLinecap="round" /></g>
        <ellipse cx={960} cy={884} rx={620} ry={24} fill="#9a5f1c" opacity={0.25} /><path d="M960 640L1100 874H820Z" fill="url(#pv)" /><path d="M960 640L1100 874H1020Z" fill="#8f2a24" opacity={0.35} /><path d="M790 866H1130V892H790Z" fill="#a8342c" />
        <g transform={`rotate(${a} ${PX} ${PY})`}><path d={`M${PX - 640} ${PY - 20}H${PX + 640}Q${PX + 656} ${PY - 20} ${PX + 656} ${PY - 4}V${PY + 4}Q${PX + 656} ${PY + 20} ${PX + 640} ${PY + 20}H${PX - 640}Q${PX - 656} ${PY + 20} ${PX - 656} ${PY + 4}V${PY - 4}Q${PX - 656} ${PY - 20} ${PX - 640} ${PY - 20}Z`} fill="url(#bm)" />{A(21, (i) => <path key={i} d={`M${PX - 600 + i * 60} ${PY - 16}v${i % 5 ? 12 : 24}`} stroke="#e9fff0" strokeWidth={i % 5 ? 3 : 6} />)}{[-1, 1].map((s) => <g key={s} transform={`translate(${PX + s * 580} ${PY - 20})`}><path d="M-56 -74H56L46 0H-46Z" fill="url(#cu)" /><path d="M-60 -84H60V-66H-60Z" fill="#fff" /><path d="M-52 -50H52L50 -34H-50Z" fill={s > 0 ? '#e0553f' : '#3f7fd0'} /><path d={`M${s * 40} -84V-230`} stroke="#fff" strokeWidth={8} /><path d={flagD(s * 92, 54, t, 2, 8, true)} transform={`translate(${s * 42} -228)`} fill={s > 0 ? '#e0553f' : '#3f7fd0'} /></g>)}</g>
        <circle cx={PX} cy={PY} r={28} fill="#fff3d0" stroke="#a8342c" strokeWidth={9} />{A(6, (i) => { const q = -430 * Math.cos(TAU * 2 * (t - (i + 1) * 0.008) - Math.PI / 2 + 0.9), [gx, gy] = at(q, lift - 20); return <circle key={i} cx={gx} cy={gy} r={54 - i * 4} fill="#fff" opacity={0.16 - i * 0.022} />; })}<Ball x={bx} y={by} r={58} a={x / 58} dir={ra} c={['#ffffff', '#fffaf0', '#e0cfae', '#a98a58']} dk="#b9985f" />
      </svg>
    </AbsoluteFill>
  );
};
