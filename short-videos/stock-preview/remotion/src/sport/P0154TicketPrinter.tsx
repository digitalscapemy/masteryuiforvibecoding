import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jalur tiket keluar berlangkah; tiket terbawah koyak lalu melayang jatuh; lampu mesin berkelip. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const TH = 190;
const Tk: React.FC<{k: number}> = ({k}) => <g><path d={`M-170 0H170V${TH / 2 - 20}A20 20 0 0 0 170 ${TH / 2 + 20}V${TH}H-170V${TH / 2 + 20}A20 20 0 0 0 -170 ${TH / 2 - 20}Z`} fill={k % 2 ? '#fff8e4' : '#e8f6e0'} /><path d={`M-150 16H150V${TH - 16}H-150Z`} fill="none" stroke="#2f8f5c" strokeWidth={5} /><circle cx={-80} cy={TH / 2} r={46} fill="#2f8f5c" /><circle cx={-80} cy={TH / 2} r={36} fill="#fff" /><path d={dimples(36, 0.3, 0.2, 60)} transform={`translate(-80 ${TH / 2})`} fill="#a9c9b5" /><path d={`M6 ${TH / 2 + 46}V${TH / 2 - 50}L66 ${TH / 2 - 30}L6 ${TH / 2 - 8}`} stroke="#e0503a" strokeWidth={9} fill="#e0503a" strokeLinejoin="round" />{A(3, (i) => <rect key={i} x={84} y={TH / 2 - 30 + i * 26} width={46 - i * 9} height={11} rx={5} fill="#2f8f5c" />)}<path d={`M-166 ${TH}H166`} stroke="#c9b583" strokeWidth={4} strokeDasharray="12 9" /></g>;

export const P0154TicketPrinter: React.FC = () => {
  const t = useT();
  const n = 4, f = fr(t * n + 0.55), idx = Math.floor(t * n + 0.55), m = ss(0, 0.45, f), sx = 1180, sy = 430, bz = m > 0 && m < 1 ? 2 * wave(t, 80) : 0;
  return (
    <AbsoluteFill style={{background: '#ffd34f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="m" c={['#3fa56c', '#1f7448']} /><LG id="p" c={['#ffdf70', '#ffc62e']} /></defs><rect width={W} height={H} fill="url(#p)" />{A(16, (i) => <path key={i} d="M0 0L1700 -130V130Z" transform={`translate(${sx} 420) rotate(${i * 22.5 + t * 22.5})`} fill="#ffe692" opacity={0.6} />)}<path d="M0 960H1920V1080H0Z" fill="#e0762e" /><path d="M0 960H1920V982H0Z" fill="#f79a4a" />
        {[0, 1, 2].map((j) => { const u = (f + j) / 2.4; if (u > 1.05) return null; const y = sy + TH * 2 + 20 + 620 * u * u, x = sx + 190 * Math.sin(u * 4.2 + j * 0) * u, r = 42 * Math.sin(u * 7) * Math.min(1, u * 2); return <g key={j} transform={`translate(${x} ${y}) rotate(${r})`}><Tk k={((idx - j + 1) % 2 + 2) % 2} /></g>; })}
        <clipPath id="c"><rect x={700} y={sy} width={1000} height={700} /></clipPath><g clipPath="url(#c)"><g transform={`translate(${sx} ${sy + TH * (m - 1)})`}><g><Tk k={(idx + 1) % 2} /></g><g transform={`translate(0 ${TH})`}><Tk k={idx % 2} /></g>{m < 1 && f < 0.0 && null}</g></g>
        <g transform={`translate(${bz} 0)`}><path d={`M${sx - 300} 100Q${sx - 300} 60 ${sx - 260} 60H${sx + 260}Q${sx + 300} 60 ${sx + 300} 100V430Q${sx + 300} 460 ${sx + 270} 460H${sx - 270}Q${sx - 300} 460 ${sx - 300} 430Z`} fill="url(#m)" /><path d={`M${sx - 270} 84H${sx + 270}`} stroke="#8fdcae" strokeWidth={11} strokeLinecap="round" /><rect x={sx - 236} y={124} width={250} height={170} rx={20} fill="#123f2a" />{A(5, (i) => <rect key={i} x={sx - 206 + i * 40} y={264 - 30 - 60 * Math.abs(wave(t, 2, i * 0.13))} width={26} height={30 + 60 * Math.abs(wave(t, 2, i * 0.13))} rx={5} fill={i % 2 ? '#ffd34f' : '#7fe0a5'} />)}{A(6, (i) => <circle key={i} cx={sx + 90 + (i % 3) * 66} cy={170 + Math.floor(i / 3) * 76} r={25} fill={i === idx % 6 ? '#ffd34f' : '#e9f8ee'} stroke="#0f4f31" strokeWidth={6} />)}<rect x={sx - 206} y={340} width={412} height={20} rx={10} fill="#123f2a" opacity={0.4} /><path d={`M${sx - 210} 400H${sx + 210}V460H${sx - 210}Z`} fill="#123f2a" /><path d={`M${sx - 210} 400H${sx + 210}V424H${sx - 210}Z`} fill="#e0503a" />{A(15, (i) => <path key={i} d={`M${sx - 196 + i * 28} 460l14 14l14 -14Z`} fill="#123f2a" />)}</g><Ball x={330} y={906} r={56} a={t * TAU} /><path d="M420 960L404 900Q440 884 476 900L460 960Z" fill="#e0503a" />
      </svg>
    </AbsoluteFill>
  );
};
