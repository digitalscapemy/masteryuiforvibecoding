import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0216ParsnipFrost: React.FC = () => {
  const t = useT();
  const soil = useMemo(() => { const q = mulberry32(12), nx = 24, ny = 9, P = R((nx + 1) * (ny + 1)).map((i) => { const x = i % (nx + 1), y = Math.floor(i / (nx + 1)); return [x * 80 + (x % nx ? (q() - 0.5) * 50 : 0), 470 + y * 70 + (y && y < ny ? (q() - 0.5) * 40 : y ? 0 : Math.sin(x * 0.9) * 16)]; }), o: {d: string; x: number; y: number; k: number}[] = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = P[y * (nx + 1) + x], b = P[y * (nx + 1) + x + 1], c = P[(y + 1) * (nx + 1) + x], d = P[(y + 1) * (nx + 1) + x + 1]; for (const T of [[a, b, c], [b, d, c]]) o.push({d: `M${T[0]}L${T[1]}L${T[2]}Z`, x: (T[0][0] + T[1][0] + T[2][0]) / 3, y: (T[0][1] + T[1][1] + T[2][1]) / 3, k: q()}); } return o; }, []);
  const Par = ({x, s, a, ph}: {x: number; s: number; a: number; ph: number}) => { const ys = [0, 70, 160, 270, 380, 470], ws = [70, 92, 74, 48, 24, 6], sh = [-0.9, -0.25, 0.35, 0.95]; return <g transform={`translate(${x} 480) rotate(${a}) scale(${s})`}>
    {R(5).map((i) => <g key={i} transform={`rotate(${(i - 2) * 17 + wave(t, 1, ph + i * 0.1) * 4})`}><path d="M-8 10L-4 -190L4 -190L8 10Z" fill="#9dbb72" />{[-80, -125, -168].map((y, j) => [-1, 1].map((m) => <g key={`${y}${m}`} transform={`translate(0 ${y}) scale(${m} 1)`}><path d="M0 0L42 -40L66 -18Z" fill={j % 2 ? '#5c9a6a' : '#4b8660'} /><path d="M42 -40L74 -56L66 -18Z" fill="#7cb583" /></g>))}<path d="M-26 -190L0 -244L0 -182Z" fill="#7cb583" /><path d="M26 -190L0 -244L0 -182Z" fill="#4b8660" /></g>)}
    {ys.slice(0, 5).map((y, i) => R(3).map((j) => { const p = (u: number, w: number, yy: number) => `${u * w} ${yy}`, sw = 0.5 + 0.5 * wave(t, 1, -i * 0.12 + j * 0.1 + ph), base = [['#fff6da', '#f2dfae'], ['#ecd5a0', '#dfc389'], ['#cda970', '#b98f58']][j]; return <g key={`${i}${j}`}><path d={`M${p(sh[j], ws[i], y)}L${p(sh[j + 1], ws[i], y + (i ? 0 : -14))}L${p(sh[j], ws[i + 1], ys[i + 1])}Z`} fill={mix(base[0], '#ffffff', sw * 0.5)} /><path d={`M${p(sh[j + 1], ws[i], y + (i ? 0 : -14))}L${p(sh[j + 1], ws[i + 1], ys[i + 1])}L${p(sh[j], ws[i + 1], ys[i + 1])}Z`} fill={mix(base[1], '#ffffff', sw * 0.35)} /></g>; }))}
  </g>; };
  const Ice = ({x, y, s, ph, a}: {x: number; y: number; s: number; ph: number; a: number}) => { const k = hold(t + ph, 0.02, 0.45, 0.6, 0.98); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * k})`}>{R(6).map((i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M0 0L-12 -50L0 -110Z" fill="#e8fbff" /><path d="M0 0L12 -50L0 -110Z" fill="#8fd0ee" /><path d="M0 -60L26 -88L4 -72ZM0 -60L-26 -88L-4 -72Z" fill="#c9f0fb" /></g>)}</g>; };
  return (
    <Svg>
      <defs><Lg id="s" c={['#86b7e0', '#cfe6f5', '#fdeee2']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {[[0, 300, 260, 0], [300, 420, 210, 1], [700, 520, 190, 0], [1200, 480, 240, 1], [1620, 420, 200, 0]].map(([x, w, h, i]) => <g key={x}><path d={`M${x} 480L${x + w * 0.45} ${480 - h}L${x + w * 0.55} 480Z`} fill="#c3dcf0" /><path d={`M${x + w * 0.45} ${480 - h}L${x + w} 480H${x + w * 0.55}Z`} fill="#a3c3e0" /><path d={`M${x + w * 0.45} ${480 - h}L${x + w * 0.34} ${480 - h * 0.76}L${x + w * 0.49} ${480 - h * 0.7}L${x + w * 0.58} ${480 - h * 0.78}Z`} fill="#fff" /></g>)}
      {soil.map((q, i) => { const fz = 0.5 + 0.5 * wave(t, 1, -q.y / 900 + q.k * 0.1), d = (q.y - 470) / 620; return <path key={i} d={q.d} fill={mix(mix('#5d6e96', '#232a50', d * 1.05 + q.k * 0.18), '#9cc4e6', fz * 0.34 * (1 - d) + q.k * 0.05)} stroke="#232a50" strokeOpacity={0.15} strokeWidth={1} />; })}
      <path d={'M0 500' + R(25).map((x) => `L${x * 80} ${458 + Math.sin(x * 0.9) * 16 - (x % 2) * 14}`).join('') + 'L1920 496' + R(25).reverse().map((x) => `L${x * 80 - 40} ${500 + (x % 3) * 9}`).join('') + 'Z'} fill="#f6fbff" />
      <Par x={960} s={1.12} a={wave(t, 1) * 0.8} ph={0} /><Par x={560} s={0.9} a={3} ph={0.3} /><Par x={1370} s={0.95} a={-3} ph={0.6} /><Par x={1720} s={0.66} a={4} ph={0.1} /><Par x={220} s={0.68} a={-4} ph={0.5} />
      {[[760, 640, 0.8, 0, 10], [1160, 720, 1, 0.16, 25], [390, 760, 0.9, 0.33, 0], [700, 930, 1.1, 0.5, 40], [1230, 980, 0.8, 0.7, 12], [1560, 850, 1.1, 0.25, 33], [90, 950, 0.9, 0.6, 20], [1810, 980, 0.8, 0.45, 5], [1560, 610, 0.5, 0.85, 15], [370, 590, 0.5, 0.75, 30]].map((v, i) => <Ice key={i} x={v[0]} y={v[1]} s={v[2]} ph={v[3]} a={v[4]} />)}
    </Svg>
  );
};
