import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Putter berayun seperti bandul, mengetuk bola; bola naik tanjakan, berhenti dan bergolek pulang tepat ke ketukan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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

export const P0069PendulumPutter: React.FC = () => {
  const t = useT();
  const PX = 640, PY = 120, sw = 30 * Math.cos(TAU * 2 * t), x0 = 760, u = fr(2 * t - 0.25), v = Math.sin(Math.PI * u), d = 760 * v, rx = x0 + d, rise = (x: number) => 860 - 150 * ss(1080, 1560, x), by = rise(rx) - 52 + 0;
  const a = (sw * Math.PI) / 180, hx = PX + Math.sin(-a) * 700, k = pulse(u, 0, 0.03);
  return (
    <AbsoluteFill style={{background: '#ffd9c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c={['#ffe3d0', '#ffcfb4']} /><LG id="fl" c={['#a8e6d0', '#6fc9ae']} /><LG id="sh" x={1} y={0} c={['#ffffff', '#f2e6df', '#cdb9b0']} /><LG id="hd" c={['#ff9a86', '#f0705f', '#c94a48']} /><RG id="sp" c={['#fff6ec', '#fff6ec00']} /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={560} cy={420} r={620} fill="url(#sp)" opacity={0.9} /><circle cx={1500} cy={330} r={170} fill="#ffb89a" /><circle cx={1500} cy={330} r={170} fill="url(#sp)" opacity={0.4} /><path d="M1180 860V560A110 110 0 0 1 1400 560V860Z" fill="#ffc4a8" opacity={0.7} /><path d="M1210 860V562A80 80 0 0 1 1370 562V860Z" fill="#ffb497" opacity={0.6} />
        <path d={`M0 860H1080${A(13, (i) => `L${1080 + i * 40} ${rise(1080 + i * 40)}`).join('')}H1920V1080H0Z`} fill="#4fa58f" opacity={0.35} transform="translate(0 16)" /><path d={`M0 860H1080${A(13, (i) => `L${1080 + i * 40} ${rise(1080 + i * 40)}`).join('')}H1920V1080H0Z`} fill="url(#fl)" /><path d={`M0 860H1080${A(13, (i) => `L${1080 + i * 40} ${rise(1080 + i * 40)}`).join('')}H1920`} stroke="#c9f5e6" strokeWidth={12} fill="none" />
        {A(7, (i) => <circle key={i} cx={830 + i * 105} cy={rise(830 + i * 105) + 46} r={9 + 5 * pulse(u, 0.5 - Math.acos(cl((70 + i * 105) / 760)) / Math.PI, 0.05)} fill="#fff" opacity={0.75} />)}
        <path d="M1652 712H1748V820Q1700 840 1652 820Z" fill="#3a8a76" /><ellipse cx={1700} cy={712} rx={50} ry={13} fill="#245c50" /><path d="M1696 712V380H1706V712Z" fill="url(#sh)" /><path d={flagD(120, 72, t, 2, 9, true)} transform="translate(1706 384)" fill="#f0705f" />
        <path d="M470 96H810V130H470Z" fill="#f0705f" /><path d="M470 96H810V108H470Z" fill="#ff9a86" /><path d="M500 130V866H528V130ZM752 130V866H780V130Z" fill="url(#sh)" opacity={0} /><ellipse cx={hx} cy={882} rx={120 - Math.abs(sw)} ry={11} fill="#3f8f7b" opacity={0.35} />
        <g transform={`rotate(${sw} ${PX} ${PY})`}><rect x={PX - 9} y={PY} width={18} height={690} rx={9} fill="url(#sh)" /><rect x={PX - 17} y={PY + 30} width={34} height={190} rx={17} fill="#5a4a5c" /><rect x={PX - 17} y={PY + 30} width={13} height={190} rx={7} fill="#7a687c" /><path d={`M${PX - 120} ${PY + 672}Q${PX - 122} ${PY + 656} ${PX - 104} ${PY + 656}H${PX + 62}Q${PX + 78} ${PY + 656} ${PX + 78} ${PY + 672}V${PY + 712}Q${PX + 78} ${PY + 728} ${PX + 62} ${PY + 728}H${PX - 96}Q${PX - 118} ${PY + 726} ${PX - 120} ${PY + 672}Z`} fill="url(#hd)" /><path d={`M${PX - 20} ${PY + 656}v-10h40v10Z`} fill="#c94a48" /><path d={`M${PX - 40} ${PY + 666}h60`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g><circle cx={PX} cy={PY} r={28} fill="#5a4a5c" /><circle cx={PX - 7} cy={PY - 8} r={9} fill="#9a889c" />
        <ellipse cx={rx + 14} cy={rise(rx) + 4} rx={54} ry={10} fill="#3f8f7b" opacity={0.4} /><Ball x={rx} y={by} r={52} a={d / 52} n={120} c={['#ffffff', '#fffaf4', '#ead8cf', '#b99f98']} dk="#c9b2aa" />{k > 0.05 && A(5, (i) => { const g = -0.9 + i * 0.45; return <path key={i} d={`M${712 + Math.cos(g) * 20} ${790 + Math.sin(g) * 70}l${Math.cos(g) * 40} ${Math.sin(g) * 50}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
