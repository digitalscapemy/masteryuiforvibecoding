// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

const DT = (() => { const r = mulberry32(12), o = []; for (let k = 0; k < 9000 && o.length < 620; k++) { const a = r() * TAU, d = Math.sqrt(r()) * 405, s = k < 900 ? 17 + r() * 9 : 7 + r() * 9, x = d * Math.cos(a), y = d * Math.sin(a); if (d + s > 415 || o.some((q) => Math.hypot(q[0] - x, q[1] - y) < q[2] + s + 2.5)) continue; const b = Math.atan2(y, x) + Math.PI / 2, n = ((b / TAU * 5) % 1 + 1) % 1, e = Math.abs(n - Math.round(n)) * 2, R = 108 + 165 * Math.pow(1 - e, 1.25); o.push([x, y, s, Math.hypot(x, y) < R ? 1 : 0, r(), Math.floor(r() * 4)]); } return o; })();

/** plat titik warna menyembunyikan bintang | warna bintang muncul dan hilang | plat bulat | depan | titik ujian warna | hijau, jingga | kanan */
export const U0455DotPlateStar: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const k = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#f7f3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.45" r="0.9" c="#ffffff,#f7f3ea,#e8dfcc" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><Sh x={690} y={580} rx={560} ry={540} o={0.28} c="#6b5a36" /><circle cx={660} cy={540} r={446} fill="#fffdf7" /><circle cx={660} cy={540} r={446} fill="none" stroke="#e3d8bf" strokeWidth={6} />
        {DT.map(([x, y, s, q, r, c], i) => { const g = ['#7fae5a', '#a3c46f', '#5f9a58', '#c2cf7d'][c], o = ['#f08a3c', '#e8633a', '#f5b04c', '#ee7d5a'][c], kk = ss(r * 0.5, r * 0.5 + 0.5, k), b = 1 + 0.1 * wave(t, 2, r); return <circle key={i} cx={660 + x} cy={540 + y} r={s * b} fill={q ? col(g, o, kk) : g} />; })}
      </svg>
    </AbsoluteFill>
  );
};
