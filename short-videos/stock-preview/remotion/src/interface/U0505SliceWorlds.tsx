// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };
/** Unjuran isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas. m = matriks satah (x: muka kiri, y: muka kanan, t: atas). */
const mkIso = (ox: number, oy: number, s = 1) => {
  const a = 0.866 * s, b = 0.5 * s, p = (x: number, y: number, z = 0) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const m = (k: string, x: number, y: number, z = 0) => `matrix(${(k === 'y' ? [a, -b, 0, s] : k === 'x' ? [a, b, 0, s] : [a, b, -a, b]).join()},${p(x, y, z).join()})`;
  const Box: any = ({x = 0, y = 0, z = 0, w, d, h, c, t, l, r, st, sw = 1.5, o}: any) => <g opacity={o} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pts([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={l ?? sh(c, -0.16)} />
    <path d={pts([p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)])} fill={r ?? sh(c, -0.36)} />
    <path d={pts([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={t ?? sh(c, 0.12)} /></g>;
  return {p, m, Box};
};

/** satu kiub pelayan dibahagi petak dunia kecil | petak renggang, setiap petak hidup | ruang terapung | isometrik | isometrik | pastel | atas */
export const U0505SliceWorlds: React.FC = () => {
  const t = useT();
  const I = mkIso(1180, 620, 0.86), {p, m, Box} = I, e = 0.5 - 0.5 * Math.cos(TAU * t), S = 300, gp = (i) => i * (70 + 170 * e) - 90 - 255 * e, CB = ['#7c6bd6', '#4f9fd8', '#3fb39a', '#f08a6b'];
  const slab = (i) => { const z = gp(i); return <g key={i}><Box x={-S / 2} y={-S / 2} z={z} w={S} d={S} h={58} c={CB[i]} /><g transform={m('x', -S / 2, S / 2, z + 58)}>{A(6, (j) => <rect key={j} x={20 + j * 16} y={16} width={9} height={26} rx={3} fill="#fff" opacity={0.35} />)}{[0, 1, 2].map((j) => <circle key={j} cx={220 + j * 22} cy={29} r={6} fill="#fff" opacity={0.5 + 0.5 * wave(t, 4 + j, i * 0.2)} />)}</g><g transform={m('y', S / 2, S / 2, z + 58)}><rect x={24} y={20} width={120} height={9} rx={4} fill="#fff" opacity={0.4} /><rect x={24} y={36} width={80} height={7} rx={3} fill="#fff" opacity={0.25} /></g></g>; };
  const world = (i) => { const z = gp(i) + 58, q = (x, y, h = 0) => p(x, y, z + h).map((v) => v.toFixed(1)).join(','), tree = (x, y, c, s) => <g key={`${x}${y}`} transform={`translate(${q(x, y)}) scale(${s})`}><rect x={-4} y={-18} width={8} height={20} fill="#8a5a3c" /><path d="M0 -76L24 -14H-24Z" fill={c} /><path d="M0 -76L24 -14H0Z" fill="#000" opacity={0.12} /></g>; const top = (c) => <path d={`M${q(-136, -136)}L${q(136, -136)}L${q(136, 136)}L${q(-136, 136)}Z`} fill={c} />;
    return <g key={`w${i}`} opacity={i === 3 ? 1 : ss(0.15, 0.6, e)}>{i === 0 ? <>{top('#a8dff2')}{[0, 1].map((j) => <path key={j} d={`M${q(-100, -40 + j * 90)}q20 -10 40 0t40 0t40 0`} stroke="#fff" strokeWidth={5} fill="none" />)}<g transform={`translate(${q(60 * wave(t, 1), 20)}) `}><path d="M-34 -6H34L22 14H-24Z" fill="#f0705a" /><path d="M0 -8V-64L32 -12Z" fill="#fff" /></g></> : i === 1 ? <>{top('#8fd39a')}{tree(-90, -80, '#2f8f5f', 1)}{tree(-30, -100, '#3aa56e', 0.8)}{tree(90, -70, '#2f8f5f', 0.9)}<Box x={-40} y={-10} z={z} w={70} d={60} h={44} c="#fff3dd" /><path d={`M${q(-46, -16, 44)}L${q(-5, 20, 92)}L${q(36, -16, 44)}L${q(36, 56, 44)}L${q(-46, 56, 44)}Z`} fill="#e8705a" /></> : i === 2 ? <>{top('#f6e2a0')}<g transform={`translate(${q(-60, 20)})`}><path d="M-5 0V-96H5V0Z" fill="#fff" /><g transform={`translate(0 -96) rotate(${360 * t * 2})`}>{[0, 1, 2].map((j) => <path key={j} d="M-4 0L0 -50L6 0Z" fill="#fff" transform={`rotate(${j * 120})`} />)}</g></g>{[0, 1, 2].map((j) => <Box key={j} x={20} y={-90 + j * 62} z={z} w={84} d={34} h={8} c="#3b6fb5" />)}</> : <>{top('#cdb8f5')}{[[-90, -80, 90], [-20, -90, 130], [50, -80, 70], [-80, 0, 50], [60, 10, 96]].map(([x, y, h], j) => <Box key={j} x={x} y={y} z={z} w={46} d={46} h={h * (0.9 + 0.1 * wave(t, 1, j * 0.2))} c={['#ffb3c7', '#8fb8ff', '#ffe08a', '#9fe3c8', '#ff9f80'][j]} />)}</>}</g>; };
  return (
    <AbsoluteFill style={{background: '#e6e0f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.62" cy="0.5" r="0.8" c="#fbf8ff,#e6e0f7,#c9bdeb" /></defs><rect width={W} height={H} fill="url(#bg)" /><Sh x={1180} y={860} rx={380} ry={150} o={0.3} c="#3a2a7a" />
        {[0, 1, 2, 3].map((i) => <g key={i}>{slab(i)}{world(i)}</g>)}
        {A(4, (i) => { const [x, y] = [p(-S / 2, S / 2)[0], 0]; return null; })}
      </svg>
    </AbsoluteFill>
  );
};
