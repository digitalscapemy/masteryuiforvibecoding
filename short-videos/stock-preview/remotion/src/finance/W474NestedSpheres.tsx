import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Sfera bersarang: separuh kulit terbuka satu demi satu ke kiri dan kanan, mendedahkan teras emas. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const L = [{r: 330, w: 44, o: ['#f6ead6', '#d8c3a0', '#a98f6a'], i: '#8b7350'}, {r: 256, w: 40, o: ['#e2805c', '#c25a3b', '#873620'], i: '#5f2313'}, {r: 188, w: 36, o: ['#7fb0a8', '#4c8580', '#2a5654'], i: '#173c3b'}, {r: 126, w: 30, o: ['#f1d7a0', '#d1a55c', '#94692b'], i: '#64441a'}];
const EL = 0.3; // nisbah elips satah potong
export const W474NestedSpheres: React.FC = () => {
  const t = useT(), CX = 880, CY = 520;
  const op = L.map((_, i) => ez((t - 0.06 - i * 0.075) / 0.16) * (1 - ez((t - 0.6 - (3 - i) * 0.07) / 0.15)));
  const gap = op.map((o, i) => o * [505, 350, 215, 105][i]), core = ez((t - 0.32) / 0.14) * (1 - ez((t - 0.6) / 0.12));
  // hemisfera: s=-1 kiri; muka potong menghadap ke tengah
  const Hem: React.FC<{i: number; s: number}> = ({i, s}) => { const l = L[i], r = l.r, k = r * EL, q = r - l.w, kq = q * EL; return <g transform={`translate(${s * gap[i]} ${6 * wave(t, 1, i * 0.1 + s * 0.1)}) rotate(${s * -4 * op[i]})`}><path d={`M0 ${-r}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} 0 ${r}A${k} ${r} 0 0 ${s > 0 ? 1 : 0} 0 ${-r}Z`} fill={`url(#o${i})`} transform={s > 0 ? '' : ''} /><path d={`M0 ${-r}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} 0 ${r}`} fill="none" stroke="#fff" strokeWidth={0} />
    <ellipse rx={k} ry={r} fill={l.o[1]} opacity={op[i] > 0.002 ? 1 : 0} /><ellipse rx={k} ry={r} fill="none" stroke={l.o[0]} strokeWidth={4} opacity={op[i] > 0.002 ? 0.9 : 0} /><ellipse cx={s * 3} rx={kq} ry={q} fill={l.i} opacity={op[i] > 0.002 ? 1 : 0} /><path d={`M${s * 3} ${-q}A${kq} ${q} 0 0 ${s > 0 ? 1 : 0} ${s * 3} ${q}A${kq * 0.45} ${q} 0 0 ${s > 0 ? 0 : 1} ${s * 3} ${-q}Z`} fill="#fff" opacity={op[i] > 0.002 ? 0.12 : 0} />
    <path d={`M${s * r * 0.5} ${-r * 0.72}A${r * 0.88} ${r * 0.88} 0 0 ${s > 0 ? 1 : 0} ${s * r * 0.82} ${-r * 0.3}`} stroke="#fff" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" opacity={s < 0 ? 0.6 : 0.22} /></g>; };
  const Whole: React.FC<{i: number}> = ({i}) => <g><circle r={L[i].r} fill={`url(#w${i})`} /><path d={`M0 ${-L[i].r}V${L[i].r}`} stroke={L[i].o[2]} strokeWidth={3} opacity={0.6} /><path d={`M${-L[i].r * 0.66} ${-L[i].r * 0.44}A${L[i].r * 0.8} ${L[i].r * 0.8} 0 0 1 ${-L[i].r * 0.2} ${-L[i].r * 0.77}`} stroke="#fff" strokeWidth={L[i].r * 0.06} strokeLinecap="round" fill="none" opacity={0.6} /></g>;
  const inner = op.findIndex((o) => o < 0.002);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{L.map((l, i) => <React.Fragment key={i}><linearGradient id={`o${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l.o[0]} /><stop offset="0.5" stopColor={l.o[1]} /><stop offset="1" stopColor={l.o[2]} /></linearGradient><radialGradient id={`w${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={l.o[0]} /><stop offset="0.55" stopColor={l.o[1]} /><stop offset="1" stopColor={l.o[2]} /></radialGradient></React.Fragment>)}<radialGradient id="g" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.35" stopColor="#ffd45c" /><stop offset="1" stopColor="#a8690f" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efe4d2" /><stop offset="1" stopColor="#bfa988" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#4a3520" stopOpacity="0.6" /><stop offset="1" stopColor="#4a3520" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860H1920V1080H0Z" fill="#a78e6a" /><path d="M0 860H1920V872H0Z" fill="#f6ead6" opacity={0.6} />{[0, 1, 2].map((i) => <path key={i} d={`M${-100 + i * 520} -20L${-420 + i * 520} 860H${-180 + i * 520}L${140 + i * 520} -20Z`} fill="#fff" opacity={0.14 + 0.03 * wave(t, 1, i * 0.3)} />)}
      <g transform={`translate(${CX} ${CY})`}><ellipse cy={370} rx={300 + gap[0] * 0.95} ry={38} fill="url(#s)" />
        {L.map((_, i) => op[i] > 0.002 ? <Hem key={`a${i}`} i={i} s={1} /> : null)}
        {inner >= 0 ? <Whole i={inner} /> : null}
        {core > 0 && <g><circle r={300} fill="url(#gl)" opacity={core * (0.8 + 0.12 * wave(t, 6))} />{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + t * 90})`} d={`M-5 -96L0 ${-150 - 26 * core * (i % 2 ? 1.4 : 1)}L5 -96Z`} fill="#fff3c0" opacity={core * 0.9} />)}</g>}
        {inner < 0 && <g><circle r={82} fill="url(#g)" /><path d="M-52 -34A62 62 0 0 1 -14 -60" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /></g>}
        {[...L.keys()].reverse().map((i) => op[i] > 0.002 ? <Hem key={`b${i}`} i={i} s={-1} /> : null)}
      </g>
    </svg></AbsoluteFill>
  );
};
