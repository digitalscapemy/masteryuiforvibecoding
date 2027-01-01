// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

const hc = (k) => { const C = ['#7a4bff', '#ff4fa3', '#ffb057', '#22d3c5', '#3f8bff'], q = (((k % 1) + 1) % 1) * 5, n = Math.floor(q); return [C[n], C[(n + 1) % 5], q - n]; };

/** jalur lampu siling mengubah suasana bilik | warna mengalir sepanjang jalur | bilik tamu kosong | perspektif | geometri cahaya | ungu, teal | tengah */
export const U0449CoveStrips: React.FC = () => {
  const t = useT();
  const cc = (k) => { const [a, b, f] = hc(k); return col(a, b, f); }, B = [[610, 330], [1310, 330], [1310, 740], [610, 740]], O = [[-120, -110], [2040, -110], [2040, 1190], [-120, 1190]];
  const at = (i, k) => [mx(B[i][0], O[i][0], k), mx(B[i][1], O[i][1], k)], L = (a, b, k) => [mx(a[0], b[0], k), mx(a[1], b[1], k)];
  const seg = []; [0.16, 0.5].forEach((k, j) => { for (let e = 0; e < 4; e++) for (let i = 0; i < 20; i++) { const a = at(e, k), b = at((e + 1) % 4, k); if (j === 1 && e === 2) continue; seg.push([L(a, b, i / 20), L(a, b, (i + 1.04) / 20), cc((e * 20 + i) / 80 - t * (j ? 1 : -1) + j * 0.3), j]); } });
  return (
    <AbsoluteFill style={{background: '#0d0b16'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bw" cx="0.5" cy="0.1" r="1" c={`${'#ffffff'}22,#ffffff05`} /></defs>
        {[[0, 1, '#1d1930', 0], [1, 2, '#19152a', 0.25], [2, 3, '#241d36', 0.5], [3, 0, '#19152a', 0.75]].map(([a, b, c, p], i) => <g key={i}><path d={pts([B[a], B[b], O[b], O[a]])} fill={c} />{A(7, (j) => { const k = 0.02 + j * 0.13; return <path key={j} d={pts([at(a, k), at(b, k), at(b, k + 0.14), at(a, k + 0.14)])} fill={cc(p - t + 0.1 + j * 0.03)} opacity={0.34 * Math.exp(-Math.pow((k - 0.1) * 3, 2)) + 0.3 * Math.exp(-Math.pow((k - 0.45) * 4, 2)) * (i === 2 ? 0.4 : 1)} />; })}</g>)}
        <path d={pts(B)} fill="#221c38" /><path d={pts(B)} fill={cc(0.1 + t)} opacity={0.2} /><rect x={610} y={330} width={700} height={410} fill="url(#bw)" />
        {A(8, (i) => <path key={i} d={pts([L(B[3], B[2], i / 7), L(O[3], O[2], i / 7)], false)} stroke="#0d0b16" strokeWidth={4} opacity={0.55} />)}{[0.1, 0.25, 0.48, 0.8].map((k) => <path key={k} d={pts([at(3, k), at(2, k)], false)} stroke="#0d0b16" strokeWidth={4} opacity={0.4} />)}
        {seg.map(([a, b, c, j], i) => <path key={i} d={pts([a, b], false)} stroke={c} strokeWidth={j ? 46 : 28} opacity={0.2} />)}{seg.map(([a, b, c, j], i) => <path key={i} d={pts([a, b], false)} stroke={c} strokeWidth={j ? 16 : 9} strokeLinecap="round" />)}{seg.map(([a, b, , j], i) => <path key={i} d={pts([a, b], false)} stroke="#fff" strokeWidth={j ? 5 : 3} strokeLinecap="round" opacity={0.75} />)}
        <g><Sh x={960} y={806} rx={330} ry={34} o={0.6} /><path d="M700 700Q700 660 740 660H1180Q1220 660 1220 700V740H700Z" fill="#3b3160" /><path d="M670 712Q670 690 700 690Q730 690 730 720V744H1190V720Q1190 690 1220 690Q1250 690 1250 712V790H670Z" fill="#4a3d78" /><path d="M740 720H956V752H740ZM964 720H1180V752H964Z" fill="#5d4f92" /><path d="M700 790V806M1220 790V806" stroke="#221c38" strokeWidth={14} /></g>
        <rect x={860} y={420} width={200} height={130} fill="#1a1530" stroke="#5d4f92" strokeWidth={6} /><circle cx={930} cy={480} r={34} fill={cc(t + 0.5)} /><path d="M870 544L960 470L1050 544Z" fill={cc(t + 0.25)} opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
