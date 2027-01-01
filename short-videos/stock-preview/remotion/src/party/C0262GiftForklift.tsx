import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** forklift mengangkat hadiah gergasi | garpu naik turun, roda berputar | gudang | isometrik | isometrik | kuning, kelabu biru, merah | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };
/** Unjuran isometrik. */
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik di (x,y,z) saiz (w,d,h). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string}> = ({x, y, z = 0, w, d, h, c, l, r}) => <g><path d={pl([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c} /><path d={pl([iso(x, y + d, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x, y + d, z)])} fill={l ?? mix(c, '#1b1040', 0.18)} /><path d={pl([iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x + w, y, z)])} fill={r ?? mix(c, '#1b1040', 0.36)} /></g>;


export const C0262GiftForklift: React.FC = () => {
  const t = useT();
const lift = hold(t, 0.1, 0.34, 0.56, 0.8) * 150, dv = wave(t, 1) * 40, wh = (wave(t, 1) * 40) / 30;
  const Gf = ({x, y, z = 0, s, h, c, r}: {x: number; y: number; z?: number; s: number; h: number; c: string; r: string}) => { const m = s / 2, w = s * 0.09; const T = iso(x + m, y + m, z + h); return <g><Bx x={x} y={y} z={z} w={s} d={s} h={h} c={c} /><path d={pl([iso(x + m - w, y, z + h), iso(x + m + w, y, z + h), iso(x + m + w, y + s, z + h), iso(x + m - w, y + s, z + h)])} fill={r} /><path d={pl([iso(x, y + m - w, z + h), iso(x + s, y + m - w, z + h), iso(x + s, y + m + w, z + h), iso(x, y + m + w, z + h)])} fill={r} /><path d={pl([iso(x + m - w, y + s, z + h), iso(x + m + w, y + s, z + h), iso(x + m + w, y + s, z), iso(x + m - w, y + s, z)])} fill={mix(r, '#1b1040', 0.16)} /><path d={pl([iso(x + s, y + m - w, z + h), iso(x + s, y + m + w, z + h), iso(x + s, y + m + w, z), iso(x + s, y + m - w, z)])} fill={mix(r, '#1b1040', 0.32)} /><Bow x={T[0]} y={T[1] - s * 0.05} s={s / 300} c={r} tail={false} /></g>; };
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#c5d0dd" /><g transform="translate(1240 440) scale(0.86)">
      <path d={pl([iso(-420, -420), iso(760, -420), iso(760, 760), iso(-420, 760)])} fill="#dbe3ec" /><path d={pl([iso(-420, -420), iso(760, -420), iso(760, -420, 360), iso(-420, -420, 360)])} fill="#9fb0c4" /><path d={pl([iso(-420, -420), iso(-420, 760), iso(-420, 760, 360), iso(-420, -420, 360)])} fill="#b4c2d2" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${iso(-420 + i * 168, -420)}L${iso(-420 + i * 168, 760)}M${iso(-420, -420 + i * 168)}L${iso(760, -420 + i * 168)}`} stroke="#c4cfdb" strokeWidth={3} />)}<path d={pl([iso(-60, 120), iso(740, 120), iso(740, 560), iso(-60, 560)])} fill="none" stroke="#f5b72e" strokeWidth={9} strokeDasharray="36 22" />
      {[0, 1].map((l) => <g key={l}>{Array.from({length: 6}, (_, i) => <Gf key={i} x={-380 + i * 190} y={-380} z={l * 170 + 20} s={120} h={104 - (i % 3) * 18} c={['#e8574f', '#4aa3df', '#f5b72e', '#5fbf8a', '#a87be0', '#ff8ab0'][(i + l * 2) % 6]} r="#ffffff" />)}<Bx x={-410} y={-256} z={l * 170 + 8} w={1150} d={12} h={12} c="#55677d" /></g>)}{[0, 1, 2, 3, 4].map((i) => <Bx key={i} x={-414 + i * 285} y={-250} w={12} d={12} h={350} c="#55677d" />)}
      <g transform={`translate(${iso(dv, 0)})`}>
        <g opacity={0.25}><path d={pl([iso(60, 200), iso(640, 200), iso(640, 470), iso(60, 470)])} fill="#33445a" /></g>
        <Bx x={430} y={230} z={lift + 12} w={210} d={18} h={10} c="#8796a8" /><Bx x={430} y={400} z={lift + 12} w={210} d={18} h={10} c="#8796a8" />
        {[[130, 236], [330, 236]].map((w, i) => <g key={i} transform={`translate(${iso(w[0], w[1], 36)})`}><circle r={36} fill="#2b3644" /></g>)}
        <Bx x={80} y={240} z={34} w={330} d={180} h={92} c="#f5b72e" /><Bx x={80} y={240} z={126} w={90} d={180} h={62} c="#33445a" /><Bx x={190} y={290} z={126} w={80} d={80} h={34} c="#33445a" /><Bx x={186} y={290} z={156} w={20} d={80} h={80} c="#40536b" />
        {[[176, 250], [176, 404], [376, 250], [376, 404]].map((p, i) => <Bx key={i} x={p[0]} y={p[1]} z={126} w={11} d={11} h={190} c="#33445a" />)}<path d={`M${iso(330, 340, 126)}L${iso(300, 340, 210)}`} stroke="#33445a" strokeWidth={9} /><ellipse cx={iso(300, 340, 212)[0]} cy={iso(300, 340, 212)[1]} rx={26} ry={15} fill="none" stroke="#33445a" strokeWidth={8} /><Bx x={170} y={240} z={316} w={230} d={180} h={14} c="#f5b72e" />
        <g transform={`translate(${iso(290, 330, 340)})`}><circle r={13} fill="#ff7a3a" /><circle r={26 + 12 * (0.5 + 0.5 * wave(t, 8))} fill="#ff7a3a" opacity={0.25} /></g>
        {[[130, 424], [350, 424]].map((w, i) => { const p = iso(w[0], w[1], 38); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><ellipse rx={39} ry={41} fill="#222c38" /><g transform={`rotate(${(wh * 180) / Math.PI})`}><circle r={20} fill="#d9e1ea" /><path d="M-18 0H18M0 -18V18" stroke="#55677d" strokeWidth={6} /></g></g>; })}
        <Bx x={414} y={250} z={10} w={14} d={14} h={420} c="#55677d" /><Bx x={414} y={396} z={10} w={14} d={14} h={420} c="#55677d" /><Bx x={414} y={250} z={416} w={14} d={160} h={14} c="#55677d" />
        <Gf x={446} y={206} z={lift + 22} s={230} h={210} c="#e8574f" r="#fff4dc" /></g>
      <Gf x={-340} y={420} s={170} h={150} c="#4aa3df" r="#ffe27a" /><Gf x={-170} y={560} s={120} h={100} c="#5fbf8a" r="#fff" /><Gf x={-340} y={610} s={110} h={90} c="#ff8ab0" r="#fff" /></g>
  </Svg></AbsoluteFill>;
};
