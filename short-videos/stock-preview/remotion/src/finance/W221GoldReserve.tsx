import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Piramid jongkong emas isometrik: jongkong terangkat hilang satu demi satu dari puncak dan turun kembali. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** kotak isometrik: x,y tapak, z aras, w,d,h saiz; c = [atas, kiri, kanan] */
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z = 0, w, d, h, c}) => <g>
  <path d={pth([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} />
  <path d={pth([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} />
  <path d={pth([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} />
</g>;
const iso = (x: number, y: number, z: number) => [760 + (x - y) * 0.866, 640 + (x + y) * 0.5 - z] as const;
const BW = 178, BD = 74, BH = 50;
const BARS = (() => { const o: {x: number; y: number; z: number; r: boolean; i: number}[] = []; let i = 0; for (let l = 0; l < 6; l++) { const n = 6 - l; for (let a = 0; a < n; a++) for (let b = 0; b < Math.max(1, Math.ceil(n / 2)); b++) { const px = (b - (Math.max(1, Math.ceil(n / 2)) - 1) / 2) * (BW + 10), py = (a - (n - 1) / 2) * (BD + 10); o.push({x: px, y: py, z: l * (BH + 2), r: false, i: i++}); } } return o; })();
const Bar: React.FC<{x: number; y: number; z: number; o: number}> = ({x, y, z, o}) => { const a = BW / 2, b = BD / 2, q = 13, g = (sx: number, sy: number, top: boolean) => iso(x + sx * (a - (top ? q : 0)), y + sy * (b - (top ? q : 0)), z + (top ? BH : 0)); return <g opacity={o}>
  <path d={pth([g(-1, 1, false), g(1, 1, false), g(1, 1, true), g(-1, 1, true)])} fill="url(#gl)" /><path d={pth([g(1, -1, false), g(1, 1, false), g(1, 1, true), g(1, -1, true)])} fill="#b06a12" /><path d={pth([g(-1, -1, true), g(1, -1, true), g(1, 1, true), g(-1, 1, true)])} fill="url(#gt)" />
  <path d={pth([g(-1, 1, true), g(1, 1, true), g(1, -1, true)], false)} stroke="#fff3bd" strokeWidth={3} fill="none" opacity={0.9} /><path d={pth([iso(x - a + 34, y - b + 26, z + BH), iso(x + a - 34, y - b + 26, z + BH), iso(x + a - 34, y + b - 26, z + BH), iso(x - a + 34, y + b - 26, z + BH)])} fill="none" stroke="#d1901f" strokeWidth={3} /></g>; };

export const W221GoldReserve: React.FC = () => {
  const t = useT();
  const M = BARS.length, st = (i: number) => { const k = (M - 1 - i) / M; return ss(0.08 + k * 0.38, 0.17 + k * 0.38, t) - ss(0.56 + (1 - k) * 0.3, 0.65 + (1 - k) * 0.3, t); };
  return (
    <AbsoluteFill style={{background: '#0f1d4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#24408f', '#132457 .55', '#0a1434')}{L('gt', 2, '#fff0a8', '#ffd04a .5', '#f0b02e')}{L('gl', 1, '#f7bd3a', '#c8841a')}{G('lt', '#7fa4ff 0 .5', '#7fa4ff 1 0')}{G('sd', '#050a20 0 .7', '#050a20 .7 .35', '#050a20 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={760} cy={520} rx={900} ry={620} fill="url(#lt)" />
        {seq(13).map((i) => <path key={i} d={pth([iso(-900 + i * 150, -900, 0), iso(-900 + i * 150, 900, 0)], false) + pth([iso(-900, -900 + i * 150, 0), iso(900, -900 + i * 150, 0)], false)} stroke="#6f92f0" strokeWidth={2} opacity={0.16} />)}
        <path d={pth([iso(-340, -330, -40), iso(340, -330, -40), iso(340, 330, -40), iso(-340, 330, -40)])} fill="#050a20" opacity={0.5} transform="translate(0 26)" />
        <Box x={-330} y={-310} z={-40} w={660} d={620} h={26} c={['#3a5cc0', '#223c8c', '#182b69']} /><Box x={-305} y={-285} z={-14} w={610} d={570} h={14} c={['#5078e0', '#2d4ba6', '#203a86']} />
        <ellipse cx={760} cy={650} rx={420} ry={210} fill="url(#sd)" opacity={BARS.reduce((a, b) => a + (st(b.i) < 0.5 ? 1 : 0), 0) / M} />
        {BARS.map((b) => { const s = st(b.i), up = s * s * 260; return s > 0.995 ? null : <Bar key={b.i} x={b.x} y={b.y} z={b.z + up + (s > 0 ? wave(t, 6, b.i * 0.2) * 3 * s : 0)} o={1 - ss(0.45, 0.98, s)} />; })}
        {seq(16).map((i) => { const u = fr(t + i * 0.137), b = BARS[(i * 7) % M], [x, y] = iso(b.x + BW / 2 - 12, b.y + BD / 2 - 12, b.z + BH), v = st(b.i) < 0.02 ? Math.exp(-(((u - 0.5) / 0.03) ** 2)) : 0; return <path key={i} transform={`translate(${x} ${y}) scale(${v}) rotate(${u * 180})`} d="M0 -34L5 -5L34 0L5 5L0 34L-5 5L-34 0L-5 -5Z" fill="#fff" />; })}
              </svg>
    </AbsoluteFill>
  );
};
