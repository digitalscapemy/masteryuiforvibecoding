import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tikus tanah clay muncul bergilir dari lima lubang memegang bendera; gerak stop-motion 12 fps. */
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
const Mole: React.FC<{x: number; y: number; s: number; k: number; c: string; t: number; j: number}> = ({x, y, s, k, c, t, j}) => { const up = k, w = 4 * wave(t, 6, j * 0.3) * k; return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={156} ry={50} fill="#5f3c24" /><ellipse cx={0} cy={0} rx={146} ry={42} fill="#8a5a38" /><ellipse cy={4} rx={112} ry={30} fill="#2c1a0f" /><clipPath id={`m${j}`}><path d="M-300 -500H300V6Q112 34 0 34T-300 6Z" /></clipPath><g clipPath={`url(#m${j})`}><g transform={`translate(0 ${250 * (1 - up)}) rotate(${w})`}><path d="M118 -40L140 -300" stroke="#f0e2c8" strokeWidth={11} strokeLinecap="round" /><path d={`M140 -300Q190 ${-320 + 9 * wave(t, 6)} 250 -290Q200 -260 136 -236Z`} fill={c} /><path d="M-94 60Q-112 -120 -60 -190Q0 -236 60 -190Q112 -120 94 60Z" fill="url(#mo)" /><path d="M-58 60Q-66 -50 0 -66Q66 -50 58 60Z" fill="#b59a88" opacity={0.8} /><ellipse cx={0} cy={-104} rx={46} ry={32} fill="#d9bca8" /><ellipse cx={0} cy={-122} rx={24} ry={17} fill="#ff8fa0" /><ellipse cx={-7} cy={-128} rx={7} ry={5} fill="#ffd3da" /><circle cx={-36} cy={-150} r={9} fill="#1c1412" /><circle cx={36} cy={-150} r={9} fill="#1c1412" /><circle cx={-33} cy={-153} r={3} fill="#fff" /><circle cx={39} cy={-153} r={3} fill="#fff" /><path d="M-15 -92Q0 -80 15 -92" stroke="#6b4a3c" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-8 -88h16v15h-16Z" fill="#fff" /><path d="M88 -70Q140 -70 136 -36Q128 -14 96 -26ZM-88 -40Q-136 -60 -128 -12Q-110 10 -84 -10Z" fill="#e9b8a4" /><path d="M-60 -178Q-50 -204 -20 -214" stroke="#a89a94" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} /></g></g><path d="M-146 0Q-130 44 0 44T146 0Q150 26 110 46Q0 72 -110 46Q-150 26 -146 0Z" fill="#a8704a" />{A(9, (i) => <circle key={i} cx={-120 + i * 30} cy={34 + 14 * Math.sin((i / 8) * Math.PI)} r={13 + (i % 3) * 4} fill={i % 2 ? '#8a5a38' : '#b98258'} />)}</g>; };

export const P0129MolePopup: React.FC = () => {
  const t = useT();
  const st = Math.floor(fr(t) * 120) / 120, up = (p: number) => { const v = fr(st + p); return ss(0, 0.06, v) * (1 - ss(0.3, 0.37, v)) * (1 + 0.1 * Math.sin(Math.min(1, v / 0.12) * Math.PI)); };
  return (
    <AbsoluteFill style={{background: '#bfe3e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#9fd6e6', '#e6f4ec']} /><RG id="g" cx={0.5} cy={0.2} r={0.9} c={['#a5dc86', '#6bb865', '#458f50']} /><LG id="mo" x={1} y={0.6} c={['#8a7c78', '#5f5350', '#3f3634']} /></defs><rect width={W} height={H} fill="url(#s)" />{[[300, 150, 1], [1000, 110, 0.8], [1620, 190, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(st, 1, i * 0.3)} ${y}) scale(${s})`}>{[[-90, 10, 50], [-30, -20, 66], [44, -12, 60], [104, 14, 44]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#fff" />)}<path d="M-120 34Q0 70 130 36" stroke="#d3e9ee" strokeWidth={17} fill="none" strokeLinecap="round" /></g>)}
        <path d="M0 440Q300 360 640 430Q960 370 1300 430Q1640 360 1920 430V700H0Z" fill="#8fcf9c" />{A(8, (i) => <g key={i} transform={`translate(${120 + i * 250} ${440 + (i % 2) * 20})`}><rect x={-13} y={-10} width={26} height={70} rx={9} fill="#a8704a" /><circle cy={-60} r={66} fill={i % 2 ? '#5fae6b' : '#6fbd78'} /><circle cx={-22} cy={-82} r={26} fill="#a5e0a0" opacity={0.7} /></g>)}<path d="M0 520Q960 450 1920 520V1080H0Z" fill="url(#g)" />{A(50, (i) => <ellipse key={i} cx={(i * 277) % W} cy={560 + ((i * 89) % 500)} rx={34} ry={9} fill={i % 2 ? '#b5e89a' : '#3f8a4b'} opacity={0.22} transform={`rotate(${(i % 5) * 9 + (Math.floor(st * 40 + i) % 2) * 3} ${(i * 277) % W} ${560 + ((i * 89) % 500)})`} />)}
        {[[520, 660, 0.8, 0.6, '#ffc93f'], [1000, 620, 0.72, 0.95, '#ff6b5a'], [1480, 670, 0.8, 0.3, '#5fa8f0'], [760, 890, 1.15, 0.12, '#ff6b5a'], [1330, 910, 1.2, 0.78, '#8f6be0']].map(([x, y, s, p, c], i) => <g key={i} transform={`translate(${Math.floor(st * 60 + i) % 2} 0)`}><Mole x={+x} y={+y} s={+s} k={up(+p)} c={String(c)} t={st} j={i} /></g>)}<g transform={`translate(${260 + 40 * wave(st, 1)} 950)`}><ellipse cx={14} cy={52} rx={60} ry={13} fill="#2f6f3c" opacity={0.5} /><Ball x={0} y={0} r={56} a={(40 * wave(st, 1)) / 56} n={100} c={['#ffffff', '#fbf8f0', '#d9d3c6', '#a39a8c']} dk="#b3a998" /></g>
      </svg>
    </AbsoluteFill>
  );
};
