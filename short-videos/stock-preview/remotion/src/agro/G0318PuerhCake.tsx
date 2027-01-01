import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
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

export const G0318PuerhCake: React.FC = () => {
  const t = useT(), k = hold(t + 0.4, 0.06, 0.42, 0.62, 0.95), n = 12;
  const tea = useMemo(() => { const r = mulberry32(22); return R(560).map((i) => { const q = Math.sqrt(r()) * 292, a = r() * TAU, l = 14 + r() * 30, b = r() * TAU; return <path key={i} d={`M${Math.cos(a) * q} ${Math.sin(a) * q}q${Math.cos(b) * l * 0.5 + r() * 10 - 5} ${Math.sin(b) * l * 0.5 + r() * 10 - 5} ${Math.cos(b) * l} ${Math.sin(b) * l}`} stroke={['#2c1810', '#5f3a22', '#8a5c34', '#3c2214', '#a87c4a', '#1c0e08'][i % 6]} strokeWidth={4 + r() * 7} strokeLinecap="round" fill="none" />; }); }, []);
  return (
    <Svg bg="#b98a5a">
      <defs><Rg id="b" c={['#d9b184', '#b5855a', '#7a5236']} x={0.64} y={0.46} r={0.85} /><Rg id="dk" c={['#000', '#000', '#000']} o={[0, 0.05, 0.5]} /><Rg id="pp" c={['#f6ead2', '#e6d3b0', '#c9ad80']} /><Lg id="fl" c={['#f8eed8', '#dcc49a']} /><Lg id="fb" c={['#e9d8b6', '#b89a6a']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(11).map((j) => R(8).map((i) => <g key={`${i}${j}`} transform={`translate(${40 + i * 124 + (j % 2) * 62} ${20 + j * 106})`} opacity={0.5}><path d="M-44 12C-44 -22 -6 -26 -4 -2C-4 10 -20 10 -20 0M44 12C44 -22 6 -26 4 -2C4 10 20 10 20 0M-44 12H44" transform="translate(2 3)" stroke="#6b4426" strokeWidth={4} fill="none" opacity={0.5} /><path d="M-44 12C-44 -22 -6 -26 -4 -2C-4 10 -20 10 -20 0M44 12C44 -22 6 -26 4 -2C4 10 20 10 20 0M-44 12H44" stroke="#dcb88c" strokeWidth={4} fill="none" /></g>))}
      <g transform="translate(1290 545)">
        <circle cx={22} cy={34} r={330 + k * 130} fill="#3c200e" opacity={0.32} />
        <g transform={`rotate(${wave(t, 1) * 28})`}>
          {R(n).map((i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M-88 -312L0 -322L88 -312L${74 + k * 46} ${-312 - k * 168}L0 ${-330 - k * 190}L${-74 - k * 46} ${-312 - k * 168}Z`} fill={i % 2 ? 'url(#fl)' : 'url(#pp)'} stroke="#a8875a" strokeWidth={2.4} opacity={ss(0, 0.06, k)} /><path d={`M0 -322V${-330 - k * 186}M-44 -318L${-40 - k * 22} ${-318 - k * 172}`} stroke="#b89a6a" strokeWidth={2.4} opacity={k} /></g>)}
          <circle r={326} fill="url(#pp)" /><circle r={306} fill="#4a2c1a" />{tea}<circle r={306} fill="url(#dk)" /><circle r={306} fill="none" stroke="#2c1810" strokeWidth={4} />
          {k < 0.995 ? R(n).map((i) => { const z = 1 - k, tip = 322 * (1 - ss(0, 0.9, z)) ; return <g key={i} transform={`rotate(${i * 30})`}><path d={`M-90 -312L90 -312L${90 - ss(0, 1, z) * 54} ${-tip - 4 * z}L${-30 * z} ${-tip + 12 * z}L${-90 + ss(0, 1, z) * 20} ${-tip * 1.0 - 60 * z * (1 - z)}Z`} transform="translate(5 7)" fill="#2c1408" opacity={0.3 * z} /><path d={`M-90 -312L90 -312L${90 - ss(0, 1, z) * 54} ${-tip - 4 * z}L${-30 * z} ${-tip + 12 * z}L${-90 + ss(0, 1, z) * 20} ${-tip * 1.0 - 60 * z * (1 - z)}Z`} fill={i % 2 ? 'url(#fb)' : 'url(#fl)'} stroke="#a8875a" strokeWidth={2.4} /><path d={`M0 -312L${10 * z} ${-tip + 8 * z}M50 -312L${30 * z} ${-tip}`} stroke="#b89a6a" strokeWidth={2} opacity={z} /></g>; }) : null}
          <g transform={`scale(${1 - k})`} opacity={1 - ss(0.7, 0.95, k)}><circle cx={4} cy={6} r={66} fill="#2c1408" opacity={0.3} /><circle r={66} fill="#a8352a" />{R(8).map((i) => <path key={i} d="M0 0C-14 -14 -12 -38 0 -48C12 -38 14 -14 0 0Z" transform={`rotate(${i * 45})`} fill="#f3dcae" />)}<circle r={11} fill="#a8352a" /><circle r={57} fill="none" stroke="#f3dcae" strokeWidth={3} /></g>
        </g>
        {R(5).map((i) => { const q = fr(t * 2 + i / 5); return <path key={i} d={sm(R(8).map((j) => [(i - 2) * 80 + Math.sin(j * 0.8 + q * 5 + i) * 26, 60 - q * 190 - j * 30]))} stroke="#fff6e0" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.3 * Math.sin(q * Math.PI) * k} />; })}
      </g>
    </Svg>
  );
};
