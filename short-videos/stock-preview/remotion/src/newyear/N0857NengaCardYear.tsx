import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** poskad tahun baru Jepun bertanda 2028: poskad gugur bertimbun, satu terbalik. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -46, 52, 92, 20, 2.1);
const CD: [number, number, number, number, number][] = [[300, 250, -16, 0, 0.3], [1560, 240, 12, 1, 0.34], [330, 800, 9, 2, 0.38], [1600, 810, -11, 3, 0.42], [820, 190, 5, 1, 0.46], [1140, 900, -6, 2, 0.5], [960, 540, -3, 9, 0.56]];
const Card: React.FC<{k: number; t: number}> = ({k, t}) => <><rect x={-172} y={-252} width={344} height={504} rx={6} fill={['#fff8ea', '#f4dcc8', '#fff8ea', '#e6efe8', '#fff8ea', '#fff8ea', '#fff8ea', '#fff8ea', '#fff8ea', '#fffdf6'][k]} />
{k === 0 && <><circle cy={-60} r={110} fill="#d2382c" /><path d="M-172 120L-40 -20L10 30L50 0L172 120V252H-172Z" fill="#3d5f8a" /><path d="M-40 -20L10 30L50 0L82 30L40 40L10 60L-20 34L-70 12Z" fill="#fff" /></>}
{k === 1 && <><clipPath id="cc"><rect x={-172} y={-252} width={344} height={504} rx={6} /></clipPath><g clipPath="url(#cc)">{rep(20, (i) => <path key={i} d={`M${-172 + (i % 4) * 98 + (Math.floor(i / 4) % 2) * 49 - 49} ${-200 + Math.floor(i / 4) * 92}a49 49 0 0 1 98 0M${-172 + (i % 4) * 98 + (Math.floor(i / 4) % 2) * 49 - 25} ${-200 + Math.floor(i / 4) * 92}a25 25 0 0 1 50 0`} stroke="#c9553f" strokeWidth={7} fill="none" />)}</g><rect x={-60} y={-120} width={120} height={240} fill="#f4dcc8" /><path d="M0 -90L20 -30L80 -30L32 6L50 66L0 30L-50 66L-32 6L-80 -30L-20 -30Z" fill="#c9553f" /></>}
{k === 2 && <><path d="M-120 230C-90 80 -30 20 20 -160M-40 40C20 30 70 0 110 -50M-10 -60C-50 -90 -80 -120 -100 -170" stroke="#6b4a38" strokeWidth={14} fill="none" strokeLinecap="round" />{[[20, -160], [110, -50], [-100, -170], [-20, -20], [60, 0], [-60, 90], [-50, -110]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{rep(5, (q) => <circle key={q} cx={Math.cos(q * 1.257) * 19} cy={Math.sin(q * 1.257) * 19} r={17} fill={i % 2 ? '#e8657c' : '#f5a3b3'} />)}<circle r={9} fill="#f6cf5a" /></g>)}</>}
{k === 3 && <><path d="M-172 60q43 -40 86 0t86 0t86 0t86 0v192h-344z" fill="#3f7a6c" /><path d="M-172 110q43 -40 86 0t86 0t86 0t86 0M-172 160q43 -40 86 0t86 0t86 0t86 0M-172 210q43 -40 86 0t86 0t86 0t86 0" stroke="#e6efe8" strokeWidth={6} fill="none" /><path d="M-90 -60C-50 -120 30 -130 70 -90C100 -60 130 -100 150 -130C146 -80 150 -40 120 -30C70 10 -40 10 -90 -60Z" fill="#d2382c" /><circle cx={-46} cy={-66} r={9} fill="#fff" /></>}
{k === 9 && <><path d="M-148 -228H148V228H-148Z" fill="none" stroke="#d2382c" strokeWidth={8} /><circle cy={-120} r={66} fill="#d2382c" /><path d={dp(Y.flat())} transform="translate(0 40)" fill="none" stroke="#23375e" strokeWidth={21} strokeLinejoin="round" strokeLinecap="round" /><path d="M-120 160q30 -30 60 0t60 0t60 0t60 0M-120 186q30 -30 60 0t60 0t60 0t60 0" stroke="#c9a040" strokeWidth={6} fill="none" /><circle cy={-120} r={46} fill="none" stroke="#fffdf6" strokeWidth={4} strokeDasharray="9 9" transform={`rotate(${t * 90} 0 -120)`} /></>}
<rect x={-172} y={-252} width={344} height={504} rx={6} fill="none" stroke="#cbb994" strokeWidth={2.5} /></>;

export const N0857NengaCardYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#b9a56a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#c2b071" />{rep(4, (k) => <g key={k}><rect x={(k % 2) * 980 - 20} y={k < 2 ? -10 : 550} width={960} height={540} fill={k % 3 ? '#bfae6c' : '#c9b878'} />{rep(54, (i) => <path key={i} d={`M${(k % 2) * 980 - 20} ${(k < 2 ? -10 : 550) + i * 10}h960`} stroke="#a5934f" strokeWidth={2} opacity={0.45} />)}</g>)}<path d="M940 0H960V1080H940ZM0 530H1920V550H0Z" fill="#2f4a3c" />
{CD.map(([x, y, r, k, s0], i) => { const u = md(t + 0.7), a = ss(s0 - 0.28, s0 - 0.16, u), o = ss(0.9 - i * 0.006, 0.98 - i * 0.004, u), e = a * (1 - o), dx = o > 0 ? (x < 960 ? -1 : 1) * o * 1500 : 0, lift = 1 - a, big = k === 9 ? 1.32 : 1; return e > 0 || o < 1 ? <g key={i} opacity={a > 0.01 ? 1 : 0}><rect x={-172} y={-252} width={344} height={504} rx={8} fill="#3a2f10" opacity={0.32 * a} transform={`translate(${x + dx + 8 + lift * 90} ${y + 12 + lift * 140}) rotate(${r + lift * 40}) scale(${big})`} /><g transform={`translate(${x + dx} ${y - lift * 820}) rotate(${r + lift * 70}) scale(${big * (1 + lift * 0.5)})`}><Card k={k} t={t} /></g></g> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
