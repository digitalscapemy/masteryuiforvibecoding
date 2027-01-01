import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0312CoffeeCupping: React.FC = () => {
  const t = useT(), n = 8, s = t * n, i0 = Math.floor(s) % n, f = fr(s), mv = ss(0.62, 1, f), pos = i0 + mv, sa = (pos / n) * TAU - Math.PI / 2, dp = ss(0.05, 0.2, f) * (1 - ss(0.42, 0.58, f)), FC = ['#f2a33c', '#e0573e', '#c93a6b', '#8a4fa8', '#3f8fc4', '#3fae8c', '#8fbf4a', '#e6cf4a'];
  return (
    <Svg bg="#1f7a78">
      <defs><Rg id="b" c={['#2c9490', '#1a6866', '#0f4a4a']} r={0.75} /><Rg id="cf" c={['#8a5028', '#4a2410']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(4).map((i) => <circle key={i} cx={960} cy={540} r={620 + i * 130} fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={50} />)}
      {[[170, 190], [1750, 190], [170, 890], [1750, 890]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-120 -70H120L104 78H-104Z" transform="translate(10 14)" fill="#0a3436" opacity={0.4} /><path d="M-124 -74H124V74H-124Z" fill="#d9a066" /><path d="M-106 -56H106V56H-106Z" fill="#a8683c" />{R(21).map((j) => <g key={j} transform={`translate(${-88 + (j % 7) * 29} ${-34 + Math.floor(j / 7) * 34}) rotate(${j * 47 + wave(t, 1, j * 0.1) * 8})`}><ellipse rx={17} ry={12} fill={['#5a2c14', '#7a4220', '#b98a4c', '#9db36a'][i]} /><path d="M-13 1Q0 -6 13 1" stroke="#2c1208" strokeWidth={3} fill="none" /></g>)}</g>)}
      <g transform="translate(960 540)"><circle r={506} cx={14} cy={20} fill="#0a3436" opacity={0.35} /><circle r={506} fill="#f3e4c9" /><circle r={488} fill="#e9d3ac" /><g transform={`rotate(${pos * 45})`}>{FC.map((c, i) => <path key={i} d={`M0 0L${Math.cos((i / 8 - 1 / 16) * TAU - Math.PI / 2) * 186} ${Math.sin((i / 8 - 1 / 16) * TAU - Math.PI / 2) * 186}A186 186 0 0 1 ${Math.cos((i / 8 + 1 / 16) * TAU - Math.PI / 2) * 186} ${Math.sin((i / 8 + 1 / 16) * TAU - Math.PI / 2) * 186}Z`} transform={`rotate(${0})`} fill={c} />)}{FC.map((c, i) => <path key={i} d={`M0 0L${Math.cos((i / 8 - 1 / 16) * TAU - Math.PI / 2) * 126} ${Math.sin((i / 8 - 1 / 16) * TAU - Math.PI / 2) * 126}A126 126 0 0 1 ${Math.cos((i / 8 + 1 / 16) * TAU - Math.PI / 2) * 126} ${Math.sin((i / 8 + 1 / 16) * TAU - Math.PI / 2) * 126}Z`} fill={mix(c, '#ffffff', 0.35)} />)}</g><circle r={60} fill="#f3e4c9" /><path d="M0 -200L16 -232H-16Z" transform={`rotate(${0})`} fill="#4a2410" />
        {R(n).map((i) => { const a = (i / n) * TAU - Math.PI / 2, x = Math.cos(a) * 352, y = Math.sin(a) * 352, ac = i === i0 ? dp : 0; return <g key={i} transform={`translate(${x} ${y})`}><circle cx={9} cy={13} r={98} fill="#8a6a3c" opacity={0.35} /><circle r={98} fill="#fff" /><circle r={86} fill="#e6ebe8" /><circle r={80} fill="url(#cf)" />{R(22).map((j) => <circle key={j} cx={Math.cos(j * 2.4) * 70 * Math.sqrt(j / 22)} cy={Math.sin(j * 2.4) * 70 * Math.sqrt(j / 22)} r={4 + (j % 4) * 2} fill="#c98f58" opacity={0.6 * (1 - ac)} />)}{[0, 0.33, 0.66].map((o) => { const q = fr(f * 2 + o); return <circle key={o} r={12 + q * 62} fill="none" stroke="#f3c48a" strokeWidth={5 * (1 - q)} opacity={i === i0 ? dp * (1 - q) : 0} />; })}<path d="M-56 -40A70 70 0 0 1 -10 -68" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.55} />{[0, 1, 2].map((o) => { const q = fr(t * 4 + o / 3 + i * 0.1); return <path key={o} d={sm(R(6).map((m) => [(o - 1) * 26 + Math.sin(m * 1.1 + q * 5) * 9, -10 - q * 46 - m * 13]))} stroke={FC[(i + 8) % 8]} strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * (i === i0 ? 0.95 : 0.35)} />; })}</g>; })}
        <g transform={`rotate(${(sa * 360) / TAU + 90}) translate(0 ${-352})`}><g transform={`translate(${0} ${0}) scale(${1.16 - dp * 0.18})`}><g transform={`rotate(24) translate(${14 - dp * 8} ${18 - dp * 12})`} opacity={0.3 * (1 - dp * 0.7)}><ellipse rx={34} ry={44} fill="#2c1208" /><path d="M-8 40H8L10 300H-10Z" fill="#2c1208" /></g><g transform="rotate(24)"><path d="M-7 38H7L12 306C12 322 -12 322 -12 306Z" fill="#dfe6e6" stroke="#7d8a8a" strokeWidth={3} /><ellipse rx={34} ry={44} fill="#eef3f2" stroke="#7d8a8a" strokeWidth={3} /><ellipse cy={2} rx={24} ry={33} fill={mix('#cfd8d8', '#6b3a1c', Math.max(dp, 1 - ss(0.58, 0.62, f) * 1) * ss(0.12, 0.2, f))} /><path d="M-18 -18A26 34 0 0 1 2 -34" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" /></g></g></g>
      </g>
    </Svg>
  );
};
