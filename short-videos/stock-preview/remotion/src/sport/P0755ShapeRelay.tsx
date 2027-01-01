import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, ease, fr, lerp, pl, seq, Sv} from './P0601StartCorral';

const C = ['#e0331f', '#f4b81c', '#1f4fae'];
/** Bulatan, segi tiga dan segi empat berestafet pada tiga lorong; Bauhaus. */
export const P0755ShapeRelay: React.FC = () => {
  const t = useT(), Y = [610, 790, 970], SEG = 640;
  // setiap lorong: bentuk membawa baton merentas segmen; dunia bergerak ke kiri
  const shape = (k: number, x: number, y: number, R: number, rot: number, key: string) => { const s = ((k % 3) + 3) % 3, n = s === 1 ? 3 : 4; if (s === 0) return <g key={key} transform={`translate(${x} ${y - R}) rotate(${rot})`}><circle r={R} fill={C[0]} /><path d={`M0 0V${-R}A${R} ${R} 0 0 1 ${R} 0Z`} fill="#8f1f14" /><circle r={R * 0.2} fill="#f3ead8" /></g>;
    // poligon bergolek: pusing ke sisi
    const st = 360 / n, q = rot / st, i = Math.floor(q), f = ease(q - i), a = (Math.PI / 180) * (i + f) * st, v = seq(n, (j) => { const b = a + Math.PI / 2 + Math.PI / n + (j / n) * TAU; return [Math.cos(b) * R * 1.12, Math.sin(b) * R * 1.12]; }), low = Math.max(...v.map((p) => p[1])); return <g key={key} transform={`translate(${x} ${y - low})`}><path d={pl(v)} fill={C[s]} /><path d={pl([v[0], v[1], [0, 0]])} fill={s === 1 ? '#c98a0c' : '#122f6e'} /><circle r={R * 0.16} fill="#f3ead8" /></g>; };
  return (
    <Sv bg="#f3ead8">
      <circle cx={1500} cy={250} r={170} fill="#1f1d1c" /><g transform={`rotate(${360 * t} 1500 250)`}><path d="M1500 80A170 170 0 0 1 1500 420Z" fill="#e0331f" /></g><circle cx={1500} cy={250} r={60} fill="#f3ead8" />
      <g transform={`translate(1780 420) rotate(${-90 * Math.round(0) - 45 * Math.sin(TAU * t)})`}><path d="M-60 -60H60V60H-60Z" fill="#1f4fae" /><path d="M-60 -60L60 60H-60Z" fill="#f4b81c" /></g>
      {Y.map((y, l) => <g key={l}><path d={`M-20 ${y - 152}H1940V${y}H-20Z`} fill={l % 2 ? '#eadcc0' : '#e3d3b2'} /><path d={`M-20 ${y}H1940V${y + 11}H-20Z`} fill="#1f1d1c" />{seq(18, (i) => <path key={i} d={`M${i * 120 - fr(t * (3 + l)) * 120} ${y + 20}h60v8h-60Z`} fill={C[l]} />)}</g>)}
      {Y.map((y, l) => { const u = fr(t * 3 + l / 3), k = Math.floor(t * 3 + l / 3) + l, x0 = 420 + l * 190, x1 = x0 + SEG, d = clamp((u - 0.42) / 0.16), R = 62, run = 120 * t * 3 * (l + 2); void d; // pemberi mengejar penerima, kemudian jatuh ke belakang
        const A = lerp(x0, x0 + SEG * 0.62, ease(clamp(u / 0.5))), A2 = u > 0.5 ? lerp(A, -260, ease(clamp((u - 0.5) / 0.5)) ** 1.3) : A, B = u < 0.5 ? lerp(2200, x0 + SEG * 0.62 + 190, ease(clamp(u / 0.5))) : lerp(x0 + SEG * 0.62 + 190, x0, ease(clamp((u - 0.5) / 0.5))), g = clamp((u - 0.46) / 0.08), bx = lerp(A2, B, g), by = y - 148 - 46 * Math.sin(Math.PI * g); void x1; void run; const r0 = 360 * fr(t * 3 * 2); return <g key={l}>{shape(k, A2, y, R, r0, 'a')}{shape(k + 1, B, y, R, r0, 'b')}<g transform={`translate(${bx} ${by}) rotate(${360 * g - 12})`}><path d="M-44 -11H44V11H-44Z" fill="#1f1d1c" /><path d="M-14 -11H14V11H-14Z" fill="#f3ead8" /></g></g>; })}
      <path d="M90 90H118V420H90Z" fill="#1f1d1c" /><path d="M90 90H420V118H90Z" fill="#1f1d1c" />{seq(3, (i) => <circle key={i} cx={190 + i * 76} cy={190} r={25 + 6 * Math.sin(TAU * (2 * t + i / 3))} fill={C[i]} />)}
    </Sv>
  );
};
