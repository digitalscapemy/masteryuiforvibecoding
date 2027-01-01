import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** Tanjakan V diangkat hingga bola bergolek keluar dan berhenti di garis sasaran; tiga bola bergilir, bar jarak naik. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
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
const iso = (S: number, ox: number, oy: number) => (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * S * 0.866, oy + (x + y) * S * 0.5 - z * S];
const pg = (P: (x: number, y: number, z?: number) => number[], ...q: number[][]) => 'M' + q.map((v) => { const o = P(v[0], v[1], v[2] ?? 0); return `${o[0].toFixed(1)} ${o[1].toFixed(1)}`; }).join('L') + 'Z';
const Bx: React.FC<{P: (x: number, y: number, z?: number) => number[]; x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({P, x, y, z = 0, w, d, h, c}) => <g><path d={pg(P, [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={pg(P, [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={pg(P, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const P = iso(74, 560, 230);

export const P0113StimpRamp: React.FC = () => {
  const t = useT();
  const u = fr(3 * t + 0.4), n = Math.floor(fr(t + 0.1333) * 3) % 3, tilt = 20 * ss(0.02, 0.2, u) * (1 - ss(0.5, 0.66, u)), go = cl((u - 0.2) / 0.12), rl = 1 - (1 - cl((u - 0.3) / 0.5)) ** 2.2, ra = (tilt * Math.PI) / 180, DS = [7.3, 7.9, 7.6], L = 3.4;
  const y0 = 3.2, tip = [3.4, y0], top = [tip[0] - L * Math.cos(ra), L * Math.sin(ra) + 0.12];
  const on = u < 0.32, s = on ? lp(0.55, L, go * go) : 0, bx = on ? top[0] + s * Math.cos(ra) : tip[0] + DS[n] * rl, bz = on ? top[1] - s * Math.sin(ra) + 0.2 : 0.2, o = Math.min(1, u * 25) * (1 - ss(0.93, 1, u));
  return (
    <AbsoluteFill style={{background: '#c9efd0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#e2f8e0', '#a5e0b4']} /></defs><rect width={W} height={H} fill="url(#b)" /><path d={pg(P, [-1.2, 0, -0.5], [13.6, 0, -0.5], [13.6, 6.4, -0.5], [-1.2, 6.4, -0.5])} fill="#3f8f5c" opacity={0.3} transform="translate(0 36)" /><Bx P={P} x={-1.2} y={0} z={-0.5} w={14.8} d={6.4} h={0.5} c={['#6fcf7f', '#8a5f3c', '#6f4a2c']} />{A(15, (i) => i % 2 === 0 && <path key={i} d={pg(P, [-1.2 + i, 0, 0], [Math.min(13.6, -0.2 + i), 0, 0], [Math.min(13.6, -0.2 + i), 6.4, 0], [-1.2 + i, 6.4, 0])} fill="#86dc90" />)}
        {A(10, (i) => { const x = 3.4 + i, k = bx > x && !on; return <g key={i}><path d={`M${P(x, 1.6).join(' ')}L${P(x, i % 5 ? 4.5 : 5)}`} stroke={k ? '#ffe14a' : '#fff'} strokeWidth={i % 5 ? 5 : 9} strokeDasharray={i % 5 ? '12 10' : undefined} /><path d={pg(P, [x - 0.14, 5.2, 0], [x + 0.14, 5.2, 0], [x + 0.14, 5.5, 0], [x - 0.14, 5.5, 0])} fill={k ? '#ffe14a' : '#2f7a4c'} /></g>; })}<path d={pg(P, [10.4, 1.4, 0.005], [11.6, 1.4, 0.005], [11.6, 5, 0.005], [10.4, 5, 0.005])} fill="#ffe14a" opacity={0.28 + 0.2 * pulse(u, 0.82, 0.1)} />
        {!on && <path d={`M${P(3.4, y0).join(' ')}L${P(bx, y0).join(' ')}`} stroke="#fff" strokeWidth={8} opacity={0.5 * o} strokeLinecap="round" />}
        {(() => { const q = (x: number, y: number, z: number) => P(x, y, z), w = 0.34, a = [top[0], top[1]], b = [tip[0], 0.1]; return <g><path d={pg(P, [a[0], y0 - w, 0], [b[0], y0 - w, 0], [b[0], y0 + w, 0], [a[0], y0 + w, 0])} fill="#1f5a38" opacity={0.25} /><path d={pg(P, [a[0], y0 - w, a[1] + 0.18], [b[0], y0 - w, b[1] + 0.18], [b[0], y0, b[1]], [a[0], y0, a[1]])} fill="#ffb02e" /><path d={pg(P, [a[0], y0 + w, a[1] + 0.18], [b[0], y0 + w, b[1] + 0.18], [b[0], y0, b[1]], [a[0], y0, a[1]])} fill="#ffd05a" /><path d={pg(P, [a[0], y0 + w, a[1] + 0.18], [b[0], y0 + w, b[1] + 0.18], [b[0], y0 + w, b[1] + 0.04], [a[0], y0 + w, a[1] + 0.04])} fill="#d98a14" />{A(11, (i) => { const k = i / 10, v = q(lp(a[0], b[0], k), y0 + w, lp(a[1], b[1], k) + 0.15); return <path key={i} d={`M${v[0]} ${v[1]}v${i % 5 ? 7 : 12}`} stroke="#7a4a08" strokeWidth={3} />; })}{tilt > 1 && (() => { const v = q(a[0], y0 + w, a[1] + 0.1), f = q(a[0], y0 + w, 0); return <g><path d={`M${v[0]} ${v[1]}L${f[0]} ${f[1]}`} stroke="#2f7a4c" strokeWidth={4} strokeDasharray="8 7" /><path d={`M${q(tip[0] - 1.3, y0 + w, 0).join(' ')}Q${q(tip[0] - 1.4, y0 + w, 0.25).join(' ')} ${q(tip[0] - 1.3 * Math.cos(ra), y0 + w, 1.3 * Math.sin(ra) + 0.1).join(' ')}`} stroke="#e0553f" strokeWidth={5} fill="none" /></g>; })()}</g>; })()}
        {(() => { const v = P(bx, y0, bz); return <g opacity={o}><ellipse cx={v[0] + 8} cy={P(bx, y0, on ? bz - 0.2 : 0)[1] + 2} rx={19} ry={8} fill="#1f5a38" opacity={0.35} /><Ball x={v[0]} y={v[1]} r={20} a={(on ? s : 3.4 + DS[n] * rl) * 5} dir={0.52} /></g>; })()}
        {[0, 1].map((i) => { const j = (n + 2 - i) % 3, v = P(3.4 + DS[j], y0 + (i ? 0.9 : -0.9), 0.2); return <g key={i} opacity={0.9}><ellipse cx={v[0] + 8} cy={v[1] + 17} rx={19} ry={8} fill="#1f5a38" opacity={0.3} /><Ball x={v[0]} y={v[1]} r={20} a={i} id={`s${i}`} /></g>; })}
        <g transform="translate(1330 120)"><rect width={400} height={170} rx={22} fill="#fff" opacity={0.9} />{A(3, (i) => { const k = i < n ? 1 : i === n ? (on ? 0 : rl) : 0.06; return <g key={i}><rect x={74} y={32 + i * 42} width={290} height={20} rx={10} fill="#d9eee0" /><rect x={74} y={32 + i * 42} width={Math.max(20, 290 * k * (DS[i] / 8.4))} height={20} rx={10} fill={['#3fae6c', '#ffb02e', '#e0553f'][i]} /><circle cx={42} cy={42 + i * 42} r={13} fill={i === n ? ['#3fae6c', '#ffb02e', '#e0553f'][i] : '#b9d3c4'} /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
