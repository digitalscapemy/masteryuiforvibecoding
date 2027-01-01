import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Burung origami mengepak membawa bola dengan tali, melepaskan bola ke cawan, terbang keluar dan kembali. */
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

export const P0095OrigamiBirdie: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), e1 = ss(0, 0.42, u), e2 = ss(0.5, 1, u), x = u < 0.5 ? lp(-360, 1120, e1) : lp(1120, 2320, e2 * e2), y = (u < 0.5 ? lp(210, 330, e1) : lp(330, 80, e2)) + 16 * wave(t, 6), f = wave(t, 8), dr = cl((u - 0.44) / 0.14), by = lp(y + 190, 850, dr * dr), bx = u < 0.44 ? x + 12 : 1132, on = u < 0.6, wy = -170 * f;
  return (
    <AbsoluteFill style={{background: '#8fd0ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#7cc4ea', '#d3eef4']} /></defs><rect width={W} height={H} fill="url(#s)" />{[[0.1, 180, 1], [0.55, 380, 0.7], [0.85, 110, 0.8]].map(([p, yy, s], i) => <g key={i} transform={`translate(${fr(p + t) * 2500 - 290} ${yy}) scale(${s})`}><path d="M-170 40L-120 -30L-40 -10Z" fill="#fff" /><path d="M-120 -30L10 -90L-40 -10Z" fill="#e4f3f8" /><path d="M10 -90L90 -20L-40 -10Z" fill="#fff" /><path d="M90 -20L170 40L-40 -10Z" fill="#cfe6ef" /><path d="M-170 40L-40 -10L170 40Z" fill="#f4fafc" /></g>)}
        {[[-60, 820, 420, 330, '#6fb5a0', '#4f9a88'], [260, 820, 380, 250, '#8fcbb0', '#68ac94'], [1240, 820, 420, 280, '#7fc0a8', '#5aa18c'], [1560, 820, 460, 380, '#6fb5a0', '#4a9382']].map(([a, b, w, h, c1, c2], i) => <g key={i}><path d={`M${a} ${b}L${+a + +w * 0.45} ${+b - +h}L${+a + +w * 0.58} ${b}Z`} fill={String(c1)} /><path d={`M${+a + +w * 0.45} ${+b - +h}L${+a + +w} ${b}H${+a + +w * 0.58}Z`} fill={String(c2)} /></g>)}
        <path d="M0 810L960 790L1920 810V1080H0Z" fill="#9fd67c" /><path d="M0 810L960 790L700 1080H0Z" fill="#b5e28f" /><path d="M960 790L1920 810V930L1300 1080H700Z" fill="#8ac86a" /><path d="M760 870L940 812L1320 806L1520 850L1400 926L1000 944Z" fill="#cdf0a6" /><path d="M760 870L940 812L1100 880L1000 944Z" fill="#dcf7bd" /><path d="M1320 806L1520 850L1100 880Z" fill="#bfe696" /><path d="M1100 850L1132 840L1166 850L1134 862Z" fill="#1f4a38" />
        <path d="M1126 400H1138V850H1126Z" fill="#fff" /><path d="M1132 400H1138V850H1132Z" fill="#cfdde0" />{(() => { const a = 12 * wave(t, 2), b = 14 * wave(t, 2, -0.25); return <g><path d={`M1138 404L1220 ${420 + a}L1138 500Z`} fill="#ff7a5c" /><path d={`M1220 ${420 + a}L1310 ${440 + b}L1138 500Z`} fill="#e0553f" /><path d={`M1138 404L1220 ${420 + a}L1310 ${440 + b}Z`} fill="#ff9a7c" /></g>; })()}
        {on && <g opacity={1 - ss(0.57, 0.6, u)}>{u < 0.44 && <path d={`M${x + 12} ${y + 30}V${by}`} stroke="#5a6a78" strokeWidth={3} />}<Ball x={bx} y={by} r={36} a={dr * 2} c={['#ffffff', '#fbfbf6', '#d3d9dc', '#8c9aa6']} /></g>}{A(9, (i) => { const q = (u - 0.58) / 0.24, g = -Math.PI * (0.08 + 0.84 * (i / 8)); return q > 0 && q < 1 && <path key={i} transform={`translate(${1132 + Math.cos(g) * 250 * q} ${840 + Math.sin(g) * 270 * q + 130 * q * q}) rotate(${q * 360 + i * 40})`} d="M0 -22L18 10L-18 10Z" fill={['#ffd23f', '#ff7a5c', '#fff', '#4aa8e0'][i % 4]} opacity={1 - q} />; })}
        <g transform={`translate(${x} ${y}) rotate(${u < 0.5 ? 2 : -10 * e2})`}><path d={`M-10 -6L-110 ${wy * 0.9 - 20}L60 ${-4}Z`} fill="#d9a51f" /><path d={`M-110 ${wy * 0.9 - 20}L-40 ${wy * 1.15 - 30}L60 -4Z`} fill="#b8860f" /><path d="M-60 10L-210 -70L-120 24Z" fill="#f4c030" /><path d="M-210 -70L-120 24L-150 30Z" fill="#c9951a" /><path d="M-120 20L0 62L110 8L40 -22Z" fill="#ffd84a" /><path d="M-120 20L0 62L-10 -6Z" fill="#f0bf2f" /><path d="M0 62L110 8L-10 -6Z" fill="#ffe06b" /><path d="M70 14L170 -96L120 6Z" fill="#ffe06b" /><path d="M170 -96L120 6L104 16Z" fill="#e0ad22" /><path d="M170 -96L236 -66L160 -78Z" fill="#ff9a3c" /><path d={`M-50 6L${-30} ${wy - 40}L80 10Z`} fill="#ffe98a" /><path d={`M-30 ${wy - 40}L40 ${wy * 1.25 - 60}L80 10Z`} fill="#ffd23f" /><path d={`M-30 ${wy - 40}L80 10`} stroke="#c9951a" strokeWidth={2.5} /></g>
      </svg>
    </AbsoluteFill>
  );
};
