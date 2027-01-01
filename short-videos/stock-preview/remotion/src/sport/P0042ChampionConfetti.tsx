import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Malam juara: podium kosong atas green akhir, lampu menyapu, confetti emas-hijau jatuh berpusing (kanvas). */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
/** Confetti kanvas: jatuh, hanyut dan berpusing, berkala tepat. */
const confetti = (c: CanvasRenderingContext2D, t: number, n: number, cols: string[], seed = 5, sz = 1, spd = 1) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const x0 = r() * W, p = r(), k = spd + Math.floor(r() * 2), f = 2 + Math.floor(r() * 4), g = r(), z = (0.5 + r() * 0.9) * sz, u = fr(p + k * t), y = -60 + u * (H + 120), x = x0 + Math.sin(TAU * (t * (1 + (i % 2)) + g)) * 45 * z, a = TAU * (f * t + g), w = 11 * z, h = 18 * z; c.save(); c.translate(x, y); c.rotate(TAU * (g + (i % 2 ? 1 : -1) * t)); c.scale(1, Math.cos(a)); c.fillStyle = cols[i % cols.length]; c.globalAlpha = Math.cos(a) > 0 ? 1 : 0.72; if (i % 5 === 0) { c.beginPath(); c.arc(0, 0, w * 0.7, 0, TAU); c.fill(); } else c.fillRect(-w / 2, -h / 2, w, h); c.restore(); } c.globalAlpha = 1; };

export const P0042ChampionConfetti: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#07231c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.75} r={0.85} c={['#1f6b4a', '#0c3a2c', '#041611']} /><LG id="bm" c={['#fff6c8cc', '#fff6c800']} /><LG id="gr" c={['#4fae62', '#14503a']} /><LG id="gd" c={['#fff0b0', '#e3b44a', '#9a6a1e']} /><LG id="wh" c={['#ffffff', '#cdd8d2']} /><RG id="pl" c={['#eaffc4aa', '#eaffc400']} /></defs><rect width={W} height={H} fill="url(#b)" />
        {A(60, (i) => <circle key={i} cx={(i * 331) % W} cy={560 + ((i * 47) % 130)} r={9 + (i % 4) * 5} fill={i % 3 ? '#ffe6a0' : '#9ff0c0'} opacity={0.08 + 0.1 * Math.max(0, wave(t, 2, i * 0.17))} />)}<path d={ridge(6, 720, 26)} fill="#06241b" />
        {A(6, (i) => { const x = 130 + i * 332, a = (i - 2.5) * -9 + 13 * wave(t, 1, i / 6); return <g key={i} transform={`translate(${x} -20) rotate(${a})`}><path d="M-13 0H13L190 1060H-190Z" fill="url(#bm)" opacity={0.3 + 0.12 * wave(t, 2, i * 0.3)} /><path d="M-26 -10H26L18 30H-18Z" fill="#0a1a15" /></g>; })}
        <ellipse cx={960} cy={980} rx={1100} ry={210} fill="url(#gr)" /><ellipse cx={960} cy={950} rx={760} ry={110} fill="#7fd07a" opacity={0.4} /><ellipse cx={960} cy={940} rx={620} ry={90} fill="url(#pl)" />
        <ellipse cx={960} cy={958} rx={400} ry={26} fill="#06241b" opacity={0.5} />{[[-1, 128, '#d6dde2'], [1, 88, '#d99a62'], [0, 200, '#ffe08a']].map(([k, h, c], i) => { const x = 960 + Number(k) * 224, y = 950 - Number(h); return <g key={i}><path d={`M${x - 112} ${y}H${x + 112}V950H${x - 112}Z`} fill="url(#wh)" /><path d={`M${x - 112} ${y}H${x + 112}V${y + 20}H${x - 112}Z`} fill="url(#gd)" /><path d={`M${x + 84} ${y + 20}H${x + 112}V950H${x + 84}Z`} fill="#8fa39a" opacity={0.5} /><g transform={`translate(${x} ${y + Number(h) * 0.5 + 14})`}><circle r={30} fill={String(c)} /><path d="M0 -19L5.500 -6L19 -6L8.500 3L12.500 17L0 8.500L-12.500 17L-8.500 3L-19 -6L-5.500 -6Z" fill="#fff" /></g><path d={`M${x - 90} ${y}a90 12 0 0 1 180 0Z`} fill="#fff" opacity={0.25} /></g>; })}
        <ellipse cx={1500} cy={944} rx={22} ry={8} fill="#04150f" /><rect x={1495} y={500} width={10} height={444} fill="url(#wh)" /><path d={flagD(210, 124, t, 2, 19)} transform="translate(1505 504)" fill="#e9b93f" /><path d={flagD(210, 40, t, 2, 19)} transform="translate(1505 504)" fill="#ffe08a" opacity={0.7} /><Ball x={430} y={930} r={34} a={0.4} c={['#fffef2', '#fff0c4', '#c9b98a', '#5a6a4a']} />
      </svg>
      <Cv d={(c) => {
        confetti(c, t, 230, ['#ffd65a', '#f7b733', '#fff3c4', '#3fc07a', '#8ee6a8', '#e9f7ee', '#c98a1e'], 21, 1, 1); confetti(c, t, 26, ['#ffe38a', '#58d08e', '#fffbe6'], 5, 2.5, 2);
      }} />
    </AbsoluteFill>
  );
};
