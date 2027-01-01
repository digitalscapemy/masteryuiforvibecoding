import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Penguin meluncur perut menolak bola; ais dan gunung ais bergulung, bola masuk lubang ais, penonton penguin melompat. */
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const Pen: React.FC<{x: number; y: number; s: number; f: number; c?: string}> = ({x, y, s, f, c = '#26334f'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 0Q-52 -4 -46 -14H-8V0ZM40 0Q52 -4 46 -14H8V0Z" fill="#ffab3d" /><path d="M-58 -10Q-72 -110 -40 -170Q0 -212 40 -170Q72 -110 58 -10Q0 8 -58 -10Z" fill={c} /><path d="M-38 -12Q-52 -90 -20 -128Q0 -136 20 -128Q52 -90 38 -12Q0 2 -38 -12Z" fill="#fff" /><circle cx={-15} cy={-148} r={6} fill="#fff" /><circle cx={15} cy={-148} r={6} fill="#fff" /><circle cx={-14} cy={-147} r={3} fill="#111" /><circle cx={16} cy={-147} r={3} fill="#111" /><path d="M-10 -138H10L0 -122Z" fill="#ffab3d" />{[-1, 1].map((k) => <path key={k} d="M52 -126Q86 -90 78 -40Q62 -50 54 -84Z" fill={c} transform={`scale(${k} 1) rotate(${-f} 54 -120)`} />)}</g>;

export const P0125PenguinPutt: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), px = lp(-420, 1080, 1 - (1 - cl(u / 0.5)) ** 1.5) + 1300 * ss(0.62, 1, u) ** 1.6, bk = cl((u - 0.34) / 0.3), bx = u < 0.34 ? px + 250 : lp(px < 0 ? 0 : lp(-420, 1080, 1 - (1 - 0.34 / 0.5) ** 1.5) + 250, 1500, 1 - (1 - bk) ** 1.5), dr = ss(0.63, 0.68, u), hp = (i: number) => Math.abs(wave(t, 3, i * 0.17)) * (0.25 + 0.75 * pulse(u, 0.76, 0.12));
  return (
    <AbsoluteFill style={{background: '#bfe8f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#7cc8ec', '#d3f1f6', '#fff1e0']} /><LG id="i" c={['#eaf9fd', '#bfe4f2', '#8fc6e0']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={250} r={84} fill="#fff8dc" /><circle cx={420} cy={250} r={124 + 7 * wave(t, 1)} fill="#fff8dc" opacity={0.35} />
        {[[120, 640, 1.1], [620, 650, 0.8], [1120, 640, 1.3], [1680, 650, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 1, i * 0.25)}) scale(${s})`}><path d="M-210 40L-150 -110L-70 -60L10 -230L110 -90L170 -130L230 40Z" fill="#f4fcff" /><path d="M10 -230L110 -90L170 -130L230 40H60L40 -60Z" fill="#a9d6ea" /><path d="M-150 -110L-70 -60L-90 40H-130Z" fill="#c9e8f4" /></g>)}<path d="M0 670H1920V740H0Z" fill="#3f9fc9" />{A(12, (i) => <path key={i} d={`M${i * 170 + 14 * wave(t, 1, i * 0.2)} ${690 + (i % 3) * 14}h70`} stroke="#c9eef8" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}<path d="M0 730Q480 710 960 728T1920 722V1080H0Z" fill="url(#i)" /><path d="M0 730Q480 710 960 728T1920 722V744Q1440 750 960 750T0 752Z" fill="#fff" />
        {A(9, (i) => <Pen key={i} x={1130 + i * 92} y={768 + (i % 2) * 14 - 60 * hp(i)} s={0.6} f={70 * hp(i)} c={i % 3 === 1 ? '#3a4f78' : '#26334f'} />)}{A(7, (i) => <path key={i} d={`M${i * 300 - 40} ${840 + (i % 3) * 60}q90 -16 180 0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />)}
        <ellipse cx={1510} cy={944} rx={92} ry={25} fill="#8fc6e0" /><ellipse cx={1510} cy={946} rx={76} ry={19} fill="#123a5c" /><rect x={1566} y={610} width={11} height={330} fill="#fff" stroke="#8fb6cc" strokeWidth={2} /><path d={flagD(160, 94, t, 2, 14)} transform="translate(1577 614)" fill="#ff5a4a" />
        {bx > -60 && u < 0.7 && <g opacity={1 - ss(0.67, 0.7, u)}><ellipse cx={bx + 8} cy={936} rx={46} ry={9} fill="#5fa3c4" opacity={0.45 * (1 - dr)} /><Ball x={bx} y={890 + dr * 76} r={46 * (1 - dr * 0.2)} a={bx / 46} /></g>}{A(8, (i) => { const k = (u - 0.68) / 0.2, g = -Math.PI * ((i + 0.5) / 8); return k > 0 && k < 1 && <circle key={i} cx={1510 + Math.cos(g) * 150 * k} cy={940 + Math.sin(g) * 260 * k + 180 * k * k} r={14 * (1 - k * 0.6)} fill="#5fb4de" opacity={1 - k * k} />; })}
        <g transform={`translate(${px} ${916 + 4 * wave(t, 9)})`}><ellipse cx={0} cy={26} rx={250} ry={15} fill="#5fa3c4" opacity={0.4} /><path d="M-250 -10L-300 -46L-290 -6L-310 24L-240 16Z" fill="#ffab3d" /><path d="M-250 -14Q-190 -120 -20 -126Q110 -130 190 -70Q216 -30 186 0Q60 32 -120 24Q-240 20 -250 -14Z" fill="#26334f" /><path d="M-220 2Q-120 -30 20 -36Q140 -40 188 -14Q190 -4 180 4Q60 32 -120 24Q-200 22 -220 2Z" fill="#fff" /><path d="M110 -96Q170 -92 188 -50Q150 -40 116 -56Z" fill="#fff" /><circle cx={150} cy={-70} r={9} fill="#111" /><circle cx={153} cy={-73} r={3} fill="#fff" /><path d="M190 -58L246 -40L192 -26Z" fill="#ffab3d" /><path d={`M-40 -96Q-130 ${-140 - 16 * wave(t, 4)} -190 ${-120 - 24 * wave(t, 4)}Q-150 -80 -50 -60Z`} fill="#3a4f78" /></g>{px > -300 && px < 2300 && A(16, (i) => { const k = fr(t * 8 + i * 0.137); return <circle key={i} cx={px - 210 - k * 190} cy={934 - 90 * Math.sin(Math.PI * k) * (0.3 + (i % 4) * 0.25)} r={12 * (1 - k) + 2} fill="#fff" />; })}
        {A(46, (i) => { const k = fr(i * 0.618 + t * (1 + (i % 2))); return <circle key={i} cx={(i * 173) % W + 40 * wave(t, 1, i * 0.1)} cy={k * 1130 - 25} r={3 + (i % 4) * 2} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
