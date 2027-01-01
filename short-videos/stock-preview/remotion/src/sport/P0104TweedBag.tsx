import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Still life gaya minyak: beg tweed dan kulit, kayu hickory; cahaya tingkap bergerak perlahan, habuk terapung. */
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
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';
/** Kepala driver dari sisi muka, hosel di (0,0). */
const DRIVER = 'M-10 -70L10 -70L13 -14C40 -34 96 -40 140 -20C182 0 190 44 168 70C146 92 70 98 24 86C-14 76 -26 40 -14 6Z';
const TW = (() => { const r = mulberry32(3); return A(620, () => [r() * 260 - 130, r() * 560, r()]); })();
const BR = (() => { const r = mulberry32(9); return A(260, () => [r() * W, r() * 860, 90 + r() * 160, r()]); })();

export const P0104TweedBag: React.FC = () => {
  const t = useT();
  const lx = 60 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#3a2a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="w" x={1} c={['#8a6a44', '#5f452c', '#3a2819']} /><LG id="fl" c={['#7a5230', '#3f2815']} /><LG id="tw" x={1} y={0} c={['#4a5a3a', '#8f9a62', '#a8a86c', '#6b7448', '#333d28']} /><LG id="le" x={1} y={0} c={['#4a2413', '#a8603a', '#c9824e', '#7a4022', '#3a1c0f']} /><LG id="wd" x={1} y={0} c={['#e0b070', '#a86f34', '#6b4018']} /><LG id="ir" x={1} c={['#e6e9e6', '#9aa39e', '#4f5854']} /><LG id="ry" x={1} c={['#ffeab8aa', '#ffdc8a00']} /><clipPath id="bd"><path d="M-130 0Q-140 300 -116 560Q0 590 116 560Q140 300 130 0Q0 34 -130 0Z" /></clipPath></defs><rect width={W} height={H} fill="url(#w)" />{BR.map(([x, y, l, k], i) => <path key={i} d={`M${x} ${y}q${l * 0.5} ${-8 + k * 16} ${l} 0`} stroke={k > 0.5 ? '#a8824f' : '#3a2819'} strokeWidth={9 + k * 10} strokeLinecap="round" fill="none" opacity={0.13} />)}
        <g><path d="M210 90H640V560H210Z" fill="#4a3220" /><path d="M232 112H618V538H232Z" fill="#f4e0a8" /><path d="M232 330Q330 280 430 330T618 320V538H232Z" fill="#a8b070" /><path d="M232 420Q400 370 618 420V538H232Z" fill="#7f9050" /><path d="M425 112V538M232 325H618" stroke="#4a3220" strokeWidth={14} /><path d="M190 556H660V584H190Z" fill="#6b4a2c" /></g>
        <path d={`M${420 + lx} 120L${800 + lx} 180L${1640 + lx} 1000L${780 + lx} 1060Z`} fill="url(#ry)" opacity={0.75} /><path d="M0 850H1920V1080H0Z" fill="url(#fl)" />{A(9, (i) => <path key={i} d={`M0 ${868 + i * i * 3}H1920`} stroke="#2c1a0c" strokeWidth={2 + i * 0.4} opacity={0.4} />)}<path d={`M${700 + lx} 880L${1300 + lx} 870L${1560 + lx} 1040L${760 + lx} 1060Z`} fill="#ffdf9a" opacity={0.22} /><path d="M0 836H1920V856H0Z" fill="#6b4a2c" />
        <ellipse cx={1210} cy={950} rx={290} ry={34} fill="#170c05" opacity={0.6} /><g transform="translate(1190 340) rotate(7)">
          {[[-86, -250, -9, 0], [-44, -290, -4, 1], [4, -230, 2, 2], [48, -280, 7, 1], [88, -215, 12, 0]].map(([x, y, a, k], i) => <g key={i} transform={`translate(${x} 30) rotate(${a})`}><path d={`M-6 0V${y + 20}H6V0Z`} fill="url(#wd)" /><path d={`M-7 ${y + 70}V${y + 16}H7V${y + 70}Z`} fill="#2c1a10" />{A(6, (q) => <path key={q} d={`M-7 ${y + 20 + q * 8}H7`} stroke="#8a6a44" strokeWidth={2} />)}{k === 0 ? <g transform={`translate(0 ${y}) scale(0.7 -0.7)`}><path d={DRIVER} fill="url(#wd)" stroke="#3a1c0f" strokeWidth={4} /><path d="M60 -10L120 -14L128 50L70 56Z" fill="#c9a05c" stroke="#3a1c0f" strokeWidth={3} /></g> : <g transform={`translate(0 ${y}) scale(0.72 -0.72)`}><path d={IRON} fill="url(#ir)" stroke="#3f4744" strokeWidth={4} />{k === 1 ? A(5, (q) => <path key={q} d={`M34 ${14 + q * 9}H${112 - q * 2}`} stroke="#5f6864" strokeWidth={3} />) : A(12, (q) => <circle key={q} cx={42 + (q % 4) * 20} cy={16 + Math.floor(q / 4) * 14} r={3.4} fill="#5f6864" />)}</g>}</g>)}
          <ellipse cy={6} rx={132} ry={34} fill="#1c0f08" /><path d="M-130 0Q-140 300 -116 560Q0 590 116 560Q140 300 130 0Q0 34 -130 0Z" fill="url(#tw)" /><g clipPath="url(#bd)">{TW.map(([x, y, k], i) => <path key={i} d={`M${x} ${y}l9 9`} stroke={k > 0.66 ? '#dfe0a8' : k > 0.33 ? '#39442c' : '#c98a4f'} strokeWidth={2.6} opacity={0.6} />)}{A(5, (i) => <path key={i} d={`M${-104 + i * 52} 0V600M-140 ${70 + i * 110}H140`} stroke="#c9562f" strokeWidth={3} opacity={0.35} />)}</g>
          <path d="M-136 -12Q0 30 136 -12V46Q0 88 -136 46Z" fill="url(#le)" /><path d="M-122 480Q0 512 122 480L116 566Q0 596 -116 566Z" fill="url(#le)" /><path d="M-132 250Q0 282 132 250V292Q0 324 -132 292Z" fill="url(#le)" />{[-1, 1].map((s) => <path key={s} d={`M-130 ${s > 0 ? 40 : -4}Q0 ${s > 0 ? 82 : 38} 130 ${s > 0 ? 40 : -4}`} stroke="#f0c98a" strokeWidth={2.5} strokeDasharray="9 7" fill="none" />)}<path d="M-64 322Q-70 430 -58 470H58Q70 430 64 322Q0 340 -64 322Z" fill="url(#le)" /><path d="M-66 318Q0 344 66 318L60 372Q0 396 -60 372Z" fill="#8a4a28" /><circle cy={376} r={9} fill="#e9c46a" /><path d="M130 30Q250 180 124 470" stroke="#5a2c17" strokeWidth={22} fill="none" /><path d="M130 30Q250 180 124 470" stroke="#a8603a" strokeWidth={13} fill="none" /><rect x={166} y={196} width={34} height={40} rx={6} fill="none" stroke="#e9c46a" strokeWidth={6} transform="rotate(14 183 216)" /></g>
        {[[830, 950, 24], [890, 972, 24], [862, 926, 22]].map(([x, y, r], i) => <g key={i}><ellipse cx={x + 9} cy={y + r - 3} rx={r} ry={6} fill="#170c05" opacity={0.5} /><Ball x={x} y={y} r={r} a={i} id={`v${i}`} c={['#fffbe8', '#efe3c0', '#b9a070', '#5f4a2c']} dk="#6b5430" /></g>)}{A(60, (i) => { const r = mulberry32(i + 6), u = fr(r() + t), x = 500 + r() * 900 + 60 * wave(t, 1, r()), y = 950 - u * 800; return <circle key={i} cx={x} cy={y} r={1.6 + r() * 2.6} fill="#fff3c8" opacity={0.75 * Math.sin(Math.PI * u) * (0.5 + 0.5 * wave(t, 2, r()))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
