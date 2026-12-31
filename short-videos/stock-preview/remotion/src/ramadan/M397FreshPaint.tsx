import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat rumah sebelum raya: penggelek menyapu hijau pudina atas terakota, kemudian terakota semula; tekstur cat tebal dan titisan. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(397);
const ROW = 4, RH = 271, TOPY = 4, WALLW = 1330; // dinding kiri dicat, kanan ada tingkap
const STRK = N(ROW, () => N(26, () => ({y: r() * RH, x: r() * WALLW, l: 160 + r() * 520, w: 3 + r() * 9, k: r()})));
const EDGE = N(ROW * 2, () => N(28, () => (r() - 0.5) * 34));
const DRIP = N(16, (i) => ({row: i % 4, x: 70 + r() * (WALLW - 140), l: 30 + r() * 64, w: 7 + r() * 8}));
const PL = N(110, () => ({x: r() * W, y: r() * H, s: 10 + r() * 60, k: r()}));
const ease = (x: number) => x * x * (3 - 2 * x);
const COL = [{b: '#7cc7ae', l: '#a6e0cb', d: '#57a38c'}, {b: '#d97a55', l: '#ee9d78', d: '#b3593a'}];
// 8 sapuan setiap 10 s: 4 hijau, 4 terakota; sapuan genap ke kanan, ganjil ke kiri
const S = 8, seg = (t: number) => { const u = (t * S) % S, i = Math.floor(u), f = u - i; const k = i % 4 === 3 ? 0.56 : 0.86; return {i, p: ease(Math.min(1, f / k)), m: Math.max(0, (f - k) / (1 - k))}; };
const Band: React.FC<{row: number; c: number; p: number; dir: number; id: string}> = ({row, c, p, dir, id}) => {
  const q = COL[c], y = TOPY + row * RH, X = dir > 0 ? p * WALLW : (1 - p) * WALLW, x0 = dir > 0 ? 0 : X, x1 = dir > 0 ? X : WALLW, e = EDGE[row + c * 4];
  if (p <= 0.001) return null;
  const jag = (at: number, on: boolean) => N(13, (k) => `L${(at + (on ? (dir > 0 ? 1 : -1) * Math.abs(e[k]) * 0.9 : 0)).toFixed(1)} ${(y - 8 + (k / 12) * (RH + 16)).toFixed(1)}`);
  const top = N(20, (k) => { const x = x0 + ((x1 - x0) * k) / 19; return `${x.toFixed(1)} ${(y - 8 + Math.sin(x / 74 + row * 2 + c) * 4 + Math.sin(x / 27) * 2).toFixed(1)}`; }), bot = N(20, (k) => { const x = x1 - ((x1 - x0) * k) / 19; return `${x.toFixed(1)} ${(y + RH + 8 + Math.sin(x / 61 + row + c * 2) * 5 + Math.sin(x / 23) * 2).toFixed(1)}`; });
  const right = jag(x1, dir > 0 && p < 1), left = jag(x0, dir < 0 && p < 1).reverse(), d = `M${top.join('L')}${right.join('')}L${bot.join('L')}${left.join('')}Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={q.b} /><g clipPath={`url(#${id})`}>{STRK[row].map((s, i) => <path key={i} d={`M${s.x - s.l / 2} ${y + s.y}q${s.l / 2} ${(s.k - 0.5) * 12} ${s.l} 0`} stroke={i % 2 ? q.l : q.d} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={0.34} />)}<rect x={0} y={y - 8} width={WALLW} height={16} fill={q.d} opacity={0.32} /><rect x={0} y={y + RH - 16} width={WALLW} height={14} fill={q.l} opacity={0.5} /></g></g>;
};
export const M397FreshPaint: React.FC = () => {
  const t = useT(), s = seg(t), row = s.i % 4, c = s.i < 4 ? 0 : 1, dir = row % 2 === 0 ? 1 : -1;
  const px = dir > 0 ? s.p * WALLW : (1 - s.p) * WALLW, nextRow = (s.i + 1) % 4, my = ease(s.m), y = TOPY + RH / 2 + (row + (nextRow - row) * my) * RH + (row === 3 ? 0 : 0), ndir = nextRow % 2 === 0 ? 1 : -1;
  const xR = Math.min(WALLW - 16, Math.max(64, px)) * (1 - (row === 3 ? my : 0)) + (row === 3 ? 64 * my : 0), roll = (s.i + s.p) * 1700, off = row === 3 ? Math.sin(my * Math.PI) * 60 : 0; void ndir;
  const mix = (k: 'b' | 'l' | 'd') => { const h = (q: string) => [1, 3, 5].map((i) => parseInt(q.slice(i, i + 2), 16)), a = h(COL[c][k]), b = h(COL[1 - c][k]), u = row === 3 ? my : 0; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`; };
  const wet = (rw: number) => { const at = rw + 0.6; return at; }; void wet;
  return (
    <AbsoluteFill style={{background: COL[1].b}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="lt" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.3" /><stop offset="0.6" stopColor="#fff3cf" stopOpacity="0" /><stop offset="1" stopColor="#3a1a10" stopOpacity="0.24" /></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27457f" /><stop offset="1" stopColor="#f0a07a" /></linearGradient><linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#a5683c" /><stop offset="1" stopColor="#6d3f20" /></linearGradient><linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9aa5ae" /><stop offset="0.4" stopColor="#f4f7f8" /><stop offset="1" stopColor="#7f8b95" /></linearGradient><linearGradient id="nap" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.3" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.38" /></linearGradient></defs>
        {/* asas: warna lengkap daripada pusingan sebelum */}
        {N(4, (q) => <Band key={'b' + q} row={q} c={1 - c} p={1} dir={1} id={`b${q}`} />)}
        {N(4, (q) => <Band key={'n' + q} row={q} c={c} p={q < row ? 1 : q === row ? s.p : 0} dir={q % 2 === 0 ? 1 : -1} id={`n${q}`} />)}
        {/* titisan: tumbuh selepas jalur dicat, pudar sebelum warna bertukar */}
        {DRIP.map((d, i) => { const k0 = (d.row + (d.row % 2 === 0 ? d.x / WALLW : 1 - d.x / WALLW) * 0.86) / S; return [0, 1].map((cc) => { const u = (t - k0 - cc * 0.5 + 2) % 1; if (u > 0.46) return null; const g = ease(Math.min(1, u / 0.16)), o = Math.min(1, (0.46 - u) / 0.08), y0 = TOPY + (d.row + 1) * RH, q = COL[cc]; return d.row < 3 ? <g key={i + '-' + cc} opacity={o}><path d={`M${d.x - d.w * 1.5} ${y0}Q${d.x - d.w / 2} ${y0 + 8} ${d.x - d.w / 2} ${y0 + 14}V${y0 + 10 + d.l * g}a${d.w / 2} ${d.w / 2} 0 0 0 ${d.w} 0V${y0 + 14}Q${d.x + d.w / 2} ${y0 + 8} ${d.x + d.w * 1.5} ${y0}Z`} fill={q.b} /><circle cx={d.x - 1.5} cy={y0 + 9 + d.l * g} r={d.w * 0.22} fill="#fff" opacity={0.7} /></g> : null; }); })}
        {PL.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.s} ry={p.s * 0.4} fill={p.k > 0.5 ? '#fff' : '#3a1a10'} opacity={0.035} />)}
        {/* pita pelekat + dinding kanan berkapur */}
        <rect x={WALLW} width={W - WALLW} height={H} fill="#f6ead2" />{N(40, (i) => <path key={i} d={`M${WALLW + 30 + (i * 97) % 540} ${(i * 131) % 1060}q20 -6 44 0`} stroke="#dcc7a0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />)}<rect x={WALLW - 9} y={-10} width={34} height={H + 20} fill="#4f9fd0" /><rect x={WALLW - 9} y={-10} width={8} height={H + 20} fill="#8cc9ea" />
        {/* tingkap kampung */}
        <g transform="translate(1640 440)"><rect x={-176} y={-256} width={376} height={540} fill="#8a5a30" opacity={0.25} /><path d="M-190 270V-120C-190 -210 -60 -230 0 -300C60 -230 190 -210 190 -120V270Z" fill="url(#wd)" /><path d="M-160 246V-114C-160 -186 -52 -204 0 -262C52 -204 160 -186 160 -114V246Z" fill="url(#sk)" />{N(12, (i) => <circle key={i} cx={-130 + (i * 53) % 260} cy={-170 + (i * 37) % 210} r={2 + (i % 2)} fill="#fff3d0" opacity={0.5 + 0.45 * wave(t, 2, i * 0.3)} />)}<g transform="translate(20 -96) rotate(-24) scale(0.62)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff0c4" /></g><path d="M-160 246V120C-100 90 -40 120 0 110C60 96 110 116 160 100V246Z" fill="#7a3a42" /><path d="M-74 112V60C-86 30 -40 22 -30 -4C-20 22 26 30 14 60V110Z" fill="#5a2a3a" /><path d="M0 -262V246M-160 60H160" stroke="#a5683c" strokeWidth={14} />
          {[-1, 1].map((q) => { const o = 74 + wave(t, 1, q * 0.15) * 12; return <g key={q}><path d={`M${q * 176} -110L${q * (176 + o)} -138V286L${q * 176} 258Z`} fill="#3f8f86" stroke="#255a56" strokeWidth={5} />{N(9, (i) => <path key={i} d={`M${q * 184} ${-84 + i * 38}L${q * (168 + o)} ${-102 + i * 41}`} stroke="#2c6f68" strokeWidth={8} />)}</g>; })}<rect x={-214} y={258} width={428} height={30} rx={6} fill="#a5683c" />
          <g transform="translate(-86 258)"><path d="M-46 -64H46L34 0H-34Z" fill="#d9603c" /><path d="M8 -64H46L34 0H8Z" fill="#a8432a" />{N(7, (i) => <path key={i} transform={`translate(0 -62) rotate(${-66 + i * 22 + wave(t, 2, i * 0.09) * 7})`} d="M0 0C-14 -26 -11 -56 0 -74C11 -56 14 -26 0 0Z" fill={i % 2 ? '#5f9f58' : '#86bf6a'} />)}</g></g>
        <g transform={`translate(1420 -10) rotate(${wave(t, 2) * 6})`}><path d="M0 0V60" stroke="#6d3f20" strokeWidth={5} /><path d="M-26 62H26L48 116L28 176H-28L-48 116Z" fill="#ffe9a8" stroke="#c4752e" strokeWidth={7} strokeLinejoin="round" /><path d="M0 62V176M-48 116H48" stroke="#c4752e" strokeWidth={5} /></g>
        {/* tangga & tin cat di bawah */}
        <g transform="translate(1520 1010)"><ellipse cx={8} cy={52} rx={112} ry={15} fill="#3a1a10" opacity={0.28} /><path d="M-86 -84H86L78 50H-78Z" fill="url(#ch)" /><rect x={-81} y={-44} width={163} height={58} fill={mix('b')} /><path transform="translate(-4 -15) scale(0.22) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff6e0" /><ellipse cy={-84} rx={86} ry={20} fill="#7f8b95" /><ellipse cy={-82} rx={74} ry={15} fill={mix('b')} /><path d={`M-50 ${-84}q20 ${-7 + wave(t, 3) * 2} 44 0`} stroke={mix('l')} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        {/* penggelek */}
        <g transform={`translate(${xR - off} ${y})`}>
          <rect x={-30} y={-128} width={76} height={270} rx={26} fill="#3a1a10" opacity={0.24} transform="translate(14 16)" />
          <path d={`M10 -136H${84}V${30}L${84} ${64}C84 96 60 110 60 146V190`} stroke="#5f6b75" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M10 -140H${80}V${28}`} stroke="#dfe6ea" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <rect x={-40} y={-122} width={80} height={244} rx={24} fill={mix('b')} />{N(7, (i) => { const v = ((i / 7 + (roll * dir) / 1700 * 4) % 1 + 1) % 1, a = v * Math.PI, x = -Math.cos(a) * 38; return <path key={i} d={N(13, (k) => `${k ? 'L' : 'M'}${(x + (k % 2 ? 4 : -4) * Math.sin(a)).toFixed(1)} ${-114 + k * 19}`).join('')} stroke={i % 2 ? mix('l') : mix('d')} strokeWidth={9 * Math.sin(a) + 1} fill="none" strokeLinejoin="round" opacity={0.75} />; })}<rect x={-40} y={-122} width={80} height={244} rx={24} fill="url(#nap)" /><rect x={-24} y={-136} width={48} height={18} rx={6} fill="#5f6b75" />
          <rect x={42} y={184} width={36} height={150} rx={16} fill="#e8a33a" /><rect x={48} y={194} width={9} height={128} rx={4} fill="#ffd98a" /></g>
        {/* percikan halus */}
        {N(14, (i) => { const u = (t * 32 + i / 14) % 1, a = -0.9 + (i / 13) * 1.8; return s.m === 0 ? <circle key={i} cx={xR + dir * (46 + u * 90 * Math.cos(a))} cy={y + Math.sin(a) * (110 + u * 70)} r={5 * (1 - u) + 1} fill={COL[c].b} opacity={(1 - u) * Math.min(1, s.p * 12) * Math.min(1, (1 - s.p) * 12)} /> : null; })}
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
