import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Podium silinder naik bergilir, bola melompat ke atas, cahaya menyapu, reben dan kertas kecil berputar. */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Confetti kanvas: jatuh, hanyut dan berpusing, berkala tepat. */
const confetti = (c: CanvasRenderingContext2D, t: number, n: number, cols: string[], seed = 5, sz = 1, spd = 1) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const x0 = r() * W, p = r(), k = spd + Math.floor(r() * 2), f = 2 + Math.floor(r() * 4), g = r(), z = (0.5 + r() * 0.9) * sz, u = fr(p + k * t), y = -60 + u * (H + 120), x = x0 + Math.sin(TAU * (t * (1 + (i % 2)) + g)) * 45 * z, a = TAU * (f * t + g), w = 11 * z, h = 18 * z; c.save(); c.translate(x, y); c.rotate(TAU * (g + (i % 2 ? 1 : -1) * t)); c.scale(1, Math.cos(a)); c.fillStyle = cols[i % cols.length]; c.globalAlpha = Math.cos(a) > 0 ? 1 : 0.72; if (i % 5 === 0) { c.beginPath(); c.arc(0, 0, w * 0.7, 0, TAU); c.fill(); } else c.fillRect(-w / 2, -h / 2, w, h); c.restore(); } c.globalAlpha = 1; };

export const P0143BallPodium: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), up = (i: number) => { const s = [0.3, 0.08, 0][i]; return ss(s, s + 0.2, u) * (1 - ss(0.9, 1, u)); }, jm = (i: number) => { const k = (u - [0.52, 0.34, 0.24][i]) / 0.16; return k > 0 && k < 1 ? 110 * Math.sin(Math.PI * k) : 0; };
  const CY: [number, number, number, number, string, string][] = [[960, 420, 2, 210, 'c0', '#ffd65a'], [620, 300, 1, 190, 'c1', '#dfe6f2'], [1300, 210, 0, 190, 'c2', '#e0a070']];
  return (
    <AbsoluteFill style={{background: '#1f3f9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.55} r={0.8} c={['#5f8fff', '#2f56c9', '#14266c']} /><LG id="c0" x={1} y={0} c={['#e0a92a', '#fff0b0', '#ffd65a', '#b9801a']} /><LG id="c1" x={1} y={0} c={['#9fabc4', '#ffffff', '#dfe6f2', '#7f8cab']} /><LG id="c2" x={1} y={0} c={['#a8623a', '#ffd3b0', '#e0a070', '#8a4a2a']} /><LG id="bd" x={1} y={0} c={['#3f66d9', '#a9c4ff', '#6f94f0', '#2c4cb0']} /><LG id="bm" c={['#ffffffbb', '#ffffff00']} /><LG id="fl" c={['#3a62d9', '#14266c']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(5, (i) => { const x = 160 + i * 400, a = (i - 2) * -10 + 12 * wave(t, 1, i * 0.2); return <path key={i} d="M-10 0H10L190 1050H-190Z" fill="url(#bm)" opacity={0.2 + 0.07 * wave(t, 2, i * 0.3)} transform={`translate(${x} -20) rotate(${a})`} />; })}<path d="M0 860H1920V1080H0Z" fill="url(#fl)" /><ellipse cx={960} cy={930} rx={760} ry={110} fill="#8fb0ff" opacity={0.25} /><ellipse cx={960} cy={936} rx={640} ry={72} fill="#14266c" opacity={0.45} />
        {[1, 2, 0].map((n) => { const [x, h, k, r, g, col] = CY[n], H0 = 60 + h * up(k), y = 920 - H0 + (n === 0 ? 20 : 0), by = y - 76 - jm(k), b = Math.min(1, up(k) * 6); return <g key={n}><path d={`M${x - r} ${y}V${y + H0}A${r} ${r * 0.24} 0 0 0 ${x + r} ${y + H0}V${y}Z`} fill="url(#bd)" /><path d={`M${x - r} ${y}V${y + 44}A${r} ${r * 0.24} 0 0 0 ${x + r} ${y + 44}V${y}Z`} fill={`url(#${g})`} /><ellipse cx={x} cy={y} rx={r} ry={r * 0.24} fill={col} /><ellipse cx={x} cy={y - 3} rx={r * 0.84} ry={r * 0.19} fill="#fff" opacity={0.45} />{A(n === 0 ? 1 : n + 1, (i) => <circle key={i} cx={x + (i - (n === 0 ? 0 : n) / 2) * 44} cy={y + Math.max(90, H0 * 0.6) + 26} r={13} fill="#fff" opacity={ss(0.5, 1, up(k))} />)}
          <g opacity={b}><ellipse cx={x} cy={y} rx={70 * (1 - jm(k) / 260)} ry={15} fill="#14266c" opacity={0.35} /><Ball x={x} y={by} r={n === 0 ? 88 : 74} a={t * TAU + jm(k) * 0.03} id={`pb${n}`} c={['#ffffff', '#f4f7ff', '#b5c3ec', '#5f76bc']} dk="#5f76bc" /><g transform={`translate(${x} ${by + (n === 0 ? 26 : 22)})`}><path d={`M-20 16L-32 ${78 + 5 * wave(t, 2, n * 0.2)}L-10 64L4 24ZM20 16L32 ${78 + 5 * wave(t, 2, n * 0.2)}L10 64L-4 24Z`} fill={col} opacity={0.9} />{A(12, (i) => <ellipse key={i} cx={Math.cos(i * 0.524) * 27} cy={Math.sin(i * 0.524) * 27} rx={11} ry={11} fill={col} />)}<circle r={25} fill={col} /><circle r={19} fill="#fff" opacity={0.55} /><path d="M0 -13L4 -4L13 -4L6 2L8 11L0 6L-8 11L-6 2L-13 -4L-4 -4Z" fill={col} /></g></g></g>; })}
      </svg>
      <Cv d={(c) => {
        confetti(c, t, 90, ['#ffd65a', '#ffffff', '#8fb0ff', '#ff8fb0', '#7fe8d0'], 12, 1.1, 1);
      }} />
    </AbsoluteFill>
  );
};
