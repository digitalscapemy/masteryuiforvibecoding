import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0322BubbleTeaPearls: React.FC = () => {
  const t = useT(), bn = wave(t, 5) * 0.012, bl = pulse(t, 0.3, 0.012) + pulse(t, 0.74, 0.012), r = mulberry32(8);
  const pe = R(15).map((i) => { const q = fr(t * 3 + i / 15); return [q, i]; });
  return (
    <Svg bg="#e6dcfb">
      <defs><Lg id="b" c={['#f3ecff', '#dccff8']} /><Lg id="mt" c={['#fff3e2', '#eac49a', '#c98d5c']} /><Rg id="p" c={['#8a5f4a', '#3c2018', '#1c0c08']} x={0.36} y={0.3} r={0.8} /><Lg id="st" c={['#ff9fc0', '#ffd0e0', '#f57fa8']} h /><clipPath id="c"><path d="M400 330H900L846 900C842 934 826 950 790 950H510C474 950 458 934 454 900Z" /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
      <circle cx={650} cy={560} r={470} fill="#c8f2e2" /><circle cx={650} cy={560} r={400} fill="#dbf8ec" />{R(20).map((i) => { const q = fr(t + i / 20), x = 60 + (i * 313) % 1800; return <g key={i} transform={`translate(${x + Math.sin(q * 7 + i) * 26} ${1130 - q * 1220}) rotate(${q * 180 + i * 30})`} opacity={0.75 * Math.sin(q * Math.PI)}>{i % 3 === 0 ? <path d="M0 15C-26 -5 -15 -26 0 -13C15 -26 26 -5 0 15Z" fill="#ff9fc0" /> : i % 3 === 1 ? <path d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="#ffd97a" /> : <circle r={12} fill="#fff" />}</g>; })}
      <path d="M0 950H1920V1080H0Z" fill="#c9b6f0" /><ellipse cx={660} cy={962} rx={270} ry={26} fill="#8f76c4" opacity={0.5} />
      <g transform={`translate(650 950) scale(${1 - bn} ${1 + bn}) translate(-650 -950)`}>
        <g transform="rotate(7 690 300)"><path d="M650 -60H734V330H650Z" fill="url(#st)" />{R(7).map((i) => <path key={i} d={`M650 ${-50 + i * 62}L734 ${-80 + i * 62}v26L650 ${-24 + i * 62}Z`} fill="#fff" opacity={0.45} />)}</g>
        <g clipPath="url(#c)"><path d="M390 320H910V960H390Z" fill="#fff" opacity={0.5} /><path d={`M390 ${400}` + R(14).map((i) => `q19 ${(i % 2 ? 1 : -1) * (6 + 3 * wave(t, 5))} 38 0`).join('') + 'V960H390Z'} fill="url(#mt)" />{R(6).map((i) => <path key={i} d={sm(R(7).map((j) => [440 + i * 76 + Math.sin(j + i * 2 + TAU * t) * 24, 420 + j * 48]))} stroke="#fff9ee" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.45} />)}
          {[[470, 440, 12], [590, 420, -16], [800, 450, 20], [540, 510, 40], [830, 540, -8]].map(([x, y, a], i) => <rect key={i} x={-42} y={-42} width={84} height={84} rx={18} transform={`translate(${x} ${y + wave(t, 2, i * 0.2) * 9}) rotate(${a + wave(t, 1, i * 0.3) * 8})`} fill="#fff" opacity={0.5} stroke="#fff" strokeWidth={5} />)}
          {R(44).map((i) => { const x = 480 + (i * 61) % 345, y = 925 - Math.floor(i / 9) * 38 + (i % 3) * 7 - Math.abs(wave(t, 5, i * 0.17)) * 8; return <g key={i}><circle cx={x} cy={y} r={27} fill="url(#p)" /><ellipse cx={x - 9} cy={y - 11} rx={7} ry={4.5} fill="#fff" opacity={0.85} /></g>; })}</g>
        <g transform="rotate(7 690 300)"><path d="M650 320H734V800H650Z" fill="#ffe3ec" opacity={0.6} /><path d="M650 320V800M734 320V800" stroke="#f57fa8" strokeWidth={6} /></g>
        <g transform="rotate(7 690 300)">{pe.map(([q, i]) => { const y = 800 - q * 860; return <g key={i} transform={`translate(${692 + Math.sin(q * 30 + i) * 6} ${y})`} opacity={Math.min(1, q * 20)}><circle r={29} fill="url(#p)" /><ellipse cx={-9} cy={-11} rx={8} ry={5} fill="#fff" opacity={0.9} /></g>; })}<path d="M658 -60V800" stroke="#fff" strokeWidth={9} opacity={0.55} /></g>
        <path d="M400 330L454 900C458 934 474 950 510 950H790C826 950 842 934 846 900L900 330" fill="none" stroke="#fff" strokeWidth={13} /><path d="M446 420L484 800" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.85} /><path d="M372 300H928C944 300 944 346 928 346H372C356 346 356 300 372 300Z" fill="#fff" stroke="#c9b6f0" strokeWidth={6} /><path d="M420 300C430 236 540 214 640 214" stroke="#fff" strokeWidth={16} fill="none" opacity={0.8} /><path d="M420 300C440 200 860 200 880 300Z" fill="#fff" opacity={0.35} />
        <g transform="translate(528 640) scale(.7)"><ellipse cx={-74} rx={17} ry={22 * (1 - bl * 0.9)} fill="#3c2018" /><ellipse cx={74} rx={17} ry={22 * (1 - bl * 0.9)} fill="#3c2018" />{bl < 0.4 ? <><circle cx={-68} cy={-8} r={6} fill="#fff" /><circle cx={80} cy={-8} r={6} fill="#fff" /></> : null}<path d="M-26 14Q0 46 26 14Q0 24 -26 14Z" fill="#a8432c" stroke="#3c2018" strokeWidth={5} strokeLinejoin="round" /><ellipse cx={-112} cy={34} rx={26} ry={15} fill="#ff9fc0" opacity={0.8} /><ellipse cx={112} cy={34} rx={26} ry={15} fill="#ff9fc0" opacity={0.8} /></g>
      </g>{r() > 2 ? <g /> : null}
    </Svg>
  );
};
