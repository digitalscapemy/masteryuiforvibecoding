import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Gajah mainan kayu beroda; belalai berengsel mengayun kayu, bola meluncur, blok kayu melompat. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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

export const P0136ElephantDrive: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), a = u < 0.34 ? 78 * ss(0, 0.32, u) : u < 0.41 ? lp(78, -64, (u - 0.34) / 0.07) : -64 * (1 - ss(0.62, 0.92, u)), k = cl((u - 0.383) / 0.36), jp = Math.exp(-Math.max(0, u - 0.385) * 14) * (u > 0.385 ? 1 : 0), rc = -26 * ss(0.38, 0.46, u) * (1 - ss(0.5, 0.8, u)), er = 7 * wave(t, 2);
  const wood = (k0: string) => `url(#${k0})`;
  return (
    <AbsoluteFill style={{background: '#f6e6d4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#fbf0e2', '#f0d9c0']} /><LG id="e" c={['#c3ccd6', '#96a3b2', '#6f7d8e']} /><LG id="e2" c={['#aab5c2', '#7f8d9d', '#5f6d7d']} /><LG id="w" c={['#ecc28c', '#d09a5c', '#a8743c']} /><LG id="r" c={['#f0705a', '#d9483c', '#a8302c']} /><LG id="fl" c={['#dcb488', '#b98a5c']} /><RG id="sp" c={['#fffaf0', '#fffaf000']} /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={720} cy={380} r={640} fill="url(#sp)" />{A(10, (i) => <path key={i} d={`M${i * 210 + 20} 0V780`} stroke="#e6c9a8" strokeWidth={5} opacity={0.5} />)}<path d="M0 770H1920V1080H0Z" fill="url(#fl)" /><path d="M0 756H1920V778H0Z" fill="#fff6ea" />{A(7, (i) => <path key={i} d={`M0 ${800 + i * i * 7}H1920`} stroke="#8f6438" strokeWidth={3} opacity={0.35} />)}
        {[[1480, 690, '#f2b93f'], [1640, 690, '#5fa8d9'], [1560, 548, '#6fbf8a'], [1790, 700, '#e0705a']].map(([x, y, c], i) => { const j = -70 * jp * Math.abs(Math.sin((u - 0.385) * 40 + i)); return <g key={i} transform={`translate(${x} ${+y + j}) rotate(${j * 0.14 * (i % 2 ? 1 : -1)} 65 65)`}><rect width={140} height={140} rx={14} fill={String(c)} /><rect width={140} height={140} rx={14} fill="none" stroke="#00000022" strokeWidth={6} /><path d={['M30 110L70 30L110 110Z', 'M70 28A42 42 0 1 0 70.100 28Z', 'M30 30H110V110H30Z', 'M70 24L84 58L118 60L92 82L102 116L70 96L38 116L48 82L22 60L56 58Z'][i]} fill="#fff" opacity={0.85} /></g>; })}
        <ellipse cx={600} cy={930} rx={400} ry={26} fill="#6b4422" opacity={0.35} /><g transform={`translate(${rc} 0)`}><path d="M300 830H900Q930 830 930 850V870H270V850Q270 830 300 830Z" fill={wood('r')} />{[350, 850].map((x) => <g key={x} transform={`translate(${x} 880) rotate(${(rc / 50) * 57.300})`}><circle r={56} fill={wood('w')} stroke="#8f6232" strokeWidth={6} /><circle r={36} fill="none" stroke="#8f6232" strokeWidth={3} opacity={0.6} /><path d="M-30 0H30M0 -30V30" stroke="#8f6232" strokeWidth={9} /><circle r={12} fill={wood('r')} /></g>)}
          <path d="M270 480Q200 520 206 620" stroke="#6f7d8e" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M410 660H480V834H410ZM700 660H770V834H700Z" fill={wood('e2')} /><path d="M250 560Q260 360 480 340H700Q880 350 890 540V640Q880 720 800 720H340Q250 710 250 560Z" fill={wood('e')} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${290 + i * 12} ${430 + i * 70}Q${480 + i * 20} ${400 + i * 66} ${820 - i * 10} ${440 + i * 62}`} stroke="#5f6d7d" strokeWidth={4} fill="none" opacity={0.35} />)}<path d="M320 660H400V834H320ZM610 660H690V834H610Z" fill={wood('e')} /><path d="M320 810H400V834H320ZM610 810H690V834H610ZM410 810H480V834H410ZM700 810H770V834H700Z" fill="#5f6d7d" /><path d="M400 346H640V470Q520 510 400 470Z" fill={wood('r')} /><path d="M400 440Q520 480 640 440V470Q520 510 400 470Z" fill="#f2b93f" />
          <path d="M720 400Q740 240 900 240Q1040 250 1050 400Q1040 520 920 530Q760 530 720 400Z" fill={wood('e')} /><g transform={`rotate(${er} 790 300)`}><path d="M800 270Q650 250 640 400Q660 540 790 520Q850 440 800 270Z" fill={wood('e2')} stroke="#5f6d7d" strokeWidth={5} /><path d="M770 310Q690 310 690 400Q700 480 770 480Q800 410 770 310Z" fill="#e9b8a8" /></g><circle cx={950} cy={350} r={18} fill="#2b2f38" /><circle cx={956} cy={343} r={6} fill="#fff" /><path d="M960 490Q1010 560 1070 540Q1030 520 1010 470Z" fill="#fff8ec" />
          <g transform={`rotate(${a} 1030 430)`}><g transform="translate(1030 430)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${6 + i * 5} ${i * 54})`}><rect x={-38 + i * 4} y={-10} width={76 - i * 8} height={64} rx={20} fill={wood(i % 2 ? 'e2' : 'e')} stroke="#5f6d7d" strokeWidth={4} /></g>)}<g transform="translate(26 214)"><path d="M-7 -40H7L6 210H-6Z" fill={wood('w')} /><path d="M-10 -46H10L9 40H-9Z" fill={wood('r')} /><path d="M-14 196H76Q104 196 104 222Q104 252 70 252H-4Q-22 250 -20 226Z" fill={wood('r')} /><path d="M6 210H70" stroke="#ffb0a0" strokeWidth={8} strokeLinecap="round" /></g></g></g><circle cx={1030} cy={430} r={17} fill={wood('w')} stroke="#8f6232" strokeWidth={4} /></g>
        <path d="M1114 892H1150L1138 910V930H1126V910Z" fill={wood('w')} />{u < 0.76 ? <g opacity={1 - ss(0.68, 0.75, u)}>{k > 0 && A(6, (i) => { const q = k - i * 0.02; return q > 0 && <circle key={i} cx={1132 + 1000 * q} cy={856 - 980 * q + 360 * q * q} r={36 - i * 5} fill="#fff" opacity={0.5 - i * 0.07} />; })}<Ball x={1132 + 1000 * k} y={856 - 980 * k + 360 * k * k} r={38} a={-k * 20} c={['#ffffff', '#fdf8f0', '#e3d3c0', '#a89078']} /></g> : <g transform={`translate(1132 856) scale(${ss(0.84, 0.94, u)})`}><Ball x={0} y={0} r={38} a={0} c={['#ffffff', '#fdf8f0', '#e3d3c0', '#a89078']} /></g>}{jp > 0.05 && A(9, (i) => <path key={i} d={`M${1132 + Math.cos(i * 0.7) * (50 + 80 * (1 - jp))} ${856 + Math.sin(i * 0.7) * (50 + 80 * (1 - jp))}l${Math.cos(i * 0.7) * 34} ${Math.sin(i * 0.7) * 34}`} stroke="#f2b93f" strokeWidth={11} strokeLinecap="round" opacity={jp} />)}
      </svg>
    </AbsoluteFill>
  );
};
