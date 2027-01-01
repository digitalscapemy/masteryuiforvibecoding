import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 5×4 jubin isometrik: baris ganjil menggelongsor lalu lurus, kemudian lajur; lukisan lapangan dikerat ikut jubin. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Q = 196, M = 'matrix(0.866 0.5 -0.866 0.5 0 0)';
const Art: React.FC<{t: number}> = ({t}) => <g><rect width={Q * 5} height={Q * 4} fill="#5fae62" />{A(10, (i) => <rect key={i} x={i * 98} width={49} height={Q * 4} fill="#6cba6c" />)}<path d={spl([[-60, 590], [180, 560], [330, 420], [420, 250], [600, 170], [820, 190]])} stroke="#9fe07f" strokeWidth={150} fill="none" strokeLinecap="round" /><path d={blob(4, 800, 190, 150, 130, 10, 0.2)} fill="#c9f59f" /><path d={blob(7, 690, 560, 210, 130, 11, 0.3)} fill="#f3e2ae" /><path d={blob(7, 690, 560, 180, 104, 11, 0.3)} fill="#4fb4e0" />{A(3, (i) => <path key={i} d={`M${590 + i * 40 + 12 * wave(t, 1, i * 0.3)} ${520 + i * 38}h80`} stroke="#c9f0ff" strokeWidth={8} strokeLinecap="round" />)}<path d={blob(5, 560, 330, 70, 50, 9, 0.3)} fill="#f3e2ae" /><path d={blob(9, 160, 330, 90, 56, 9, 0.3)} fill="#f3e2ae" /><path d={blob(3, 930, 420, 60, 46, 9, 0.3)} fill="#f3e2ae" /><ellipse cx={820} cy={190} rx={13} ry={13} fill="#1d5a38" /></g>;
const TR: [number, number, number][] = [[70, 90, 1], [180, 130, 0.8], [300, 90, 1.1], [90, 210, 0.9], [430, 690, 1], [330, 620, 0.8], [250, 720, 1.1], [900, 690, 0.9], [60, 440, 0.8], [930, 60, 0.8]];

export const P0161TilePuzzleCourse: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.9), a = ss(0.04, 0.17, u) * (1 - ss(0.28, 0.41, u)), b = ss(0.5, 0.63, u) * (1 - ss(0.74, 0.87, u)), T: {i: number; j: number; x: number; y: number}[] = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) T.push({i, j, x: (i + (j % 2 ? 1 : -1) * a) * Q, y: (j + (i % 2 ? 1 : -1) * b) * Q}); T.sort((p, q) => p.x + p.y - q.x - q.y);
  return (
    <AbsoluteFill style={{background: '#e6e3f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.8} c={['#faf8ff', '#e4e0f6', '#c3bce6']} /><clipPath id="t"><rect x={2} y={2} width={Q - 4} height={Q - 4} rx={9} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
        <g transform="translate(874 110)"><g transform="translate(0 86)"><path d={`M0 0L${5 * Q * 0.866} ${5 * Q * 0.5}L${Q * 0.866} ${9 * Q * 0.5}L${-4 * Q * 0.866} ${4 * Q * 0.5}Z`} fill="#8f84c9" opacity={0.28} transform="translate(0 20)" /></g>{T.map(({i, j, x, y}) => { const X = (x - y) * 0.866, Y = (x + y) * 0.5, w = Q * 0.866, h = Q * 0.5; return <g key={`${i}${j}`} transform={`translate(${X.toFixed(2)} ${Y.toFixed(2)})`}><path d={`M${-w + 3} ${h}L0 ${2 * h - 2}V${2 * h + 42}L${-w + 3} ${h + 42}Z`} fill="#b98a5a" /><path d={`M${w - 3} ${h}L0 ${2 * h - 2}V${2 * h + 42}L${w - 3} ${h + 42}Z`} fill="#8f6640" /><path d={`M${-w + 3} ${h}L0 ${2 * h - 2}V${2 * h + 12}L${-w + 3} ${h + 12}ZM${w - 3} ${h}L0 ${2 * h - 2}V${2 * h + 12}L${w - 3} ${h + 12}Z`} fill="#3f8f50" /><g transform={M}><g clipPath="url(#t)"><g transform={`translate(${-i * Q} ${-j * Q})`}><Art t={t} /></g></g></g>
          {TR.map(([tx, ty, s], k) => Math.floor(tx / Q) === i && Math.floor(ty / Q) === j && <g key={k} transform={`translate(${((tx - i * Q) - (ty - j * Q)) * 0.866} ${((tx - i * Q) + (ty - j * Q)) * 0.5}) scale(${s})`}><ellipse cx={8} rx={30} ry={13} fill="#1f5f3a" opacity={0.3} /><rect x={-5} y={-30} width={10} height={32} fill="#8a5a34" /><path d="M-36 -26L0 -112L36 -26Q0 -10 -36 -26Z" fill="#2f8a54" /><path d="M0 -112L36 -26Q18 -18 4 -17Z" fill="#1f6a40" /></g>)}{i === 4 && j === 0 && <g transform={`translate(${((820 - 4 * Q) - 190) * 0.866} ${((820 - 4 * Q) + 190) * 0.5})`}><rect x={-3} y={-190} width={7} height={190} fill="#fff" /><path d={flagD(96, 58, t, 2, 7)} transform="translate(4 -188)" fill="#ff5a4a" /></g>}</g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
