import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0274PoppySeedHead: React.FC = () => {
  const t = useT(), K = '#1c2140';
  const Hd = ({x, h, s, ph, c, dir}: {x: number; h: number; s: number; ph: number; c: string; dir: number}) => { const k = hold(t + ph, 0.02, 0.22, 0.42, 0.66), a = k * dir * 1.9 + wave(t, 2, ph) * 0.06, shk = k > 0.9 ? Math.sin(t * TAU * 24) * 0.1 : 0; const P = R(11).map((i) => { const u = i / 10, an = a * u * u; return [x + Math.sin(an * 0.62) * h * u * 0.72, 1100 - h * u * (1 - 0.16 * Math.abs(an))]; }), [X, Y] = P[10], ang = (a + shk) * 57.3; return <g>
    {k > 0.3 ? R(26).map((i) => { const q = fr(t * 8 + i * 0.377), sx = X + Math.sin(a) * 150 * s, sy = Y - Math.cos(a) * 150 * s; return <circle key={i} cx={sx + ((i * 37) % 60 - 30) * s * (0.5 + q) + q * 24 * dir} cy={sy + q * q * (1120 - sy)} r={(3 + (i % 3)) * s} fill={c} opacity={Math.min(1, (k - 0.3) * 3) * Math.min(1, q * 8)} />; }) : null}
    <path d={sm(P)} stroke={c} strokeWidth={9 * s} strokeLinecap="round" fill="none" /><g transform={`translate(${X} ${Y}) rotate(${ang}) scale(${s})`}><path d="M-10 6C-24 -6 -62 -36 -60 -84C-56 -122 -30 -134 0 -134C30 -134 56 -122 60 -84C62 -36 24 -6 10 6Z" fill={c} /><path d="M-62 -146C-40 -130 40 -130 62 -146C66 -162 50 -158 42 -166C34 -152 24 -170 14 -170C6 -156 -6 -156 -14 -170C-24 -170 -34 -152 -42 -166C-50 -158 -66 -162 -62 -146Z" fill={c} />{[-32, -11, 11, 32].map((q) => <ellipse key={q} cx={q} cy={-134} rx={6} ry={4.5} fill="#f7b48e" opacity={0.9} />)}<path d="M-34 -100C-36 -70 -26 -44 -12 -24M0 -112V-20M34 -100C36 -70 26 -44 12 -24" stroke="#f7b48e" strokeOpacity={0.22} strokeWidth={4} fill="none" /></g></g>; };
  return (
    <Svg>
      <defs><Lg id="s" c={['#2f3f78', '#6f6ea6', '#d98f9a', '#ffc79a']} /><Rg id="g" c={['#fff0d0', '#ffc79a']} o={[0.95, 0]} /></defs><rect width={W} height={H} fill="url(#s)" />
      {R(40).map((i) => <circle key={i} cx={(i * 479) % 1920} cy={(i * 131) % 420} r={1.4 + (i % 3)} fill="#fff" opacity={0.3 + 0.35 * wave(t, 1 + (i % 3), i * 0.1)} />)}
      <circle cx={1480} cy={760} r={360} fill="url(#g)" /><circle cx={1480} cy={760} r={96} fill="#fff4dc" /><path d="M330 130a64 64 0 1 0 52 104a52 52 0 1 1 -52 -104Z" fill="#fff4dc" opacity={0.9} />
      <path d="M0 800C400 730 800 790 1200 750S1700 760 1920 730V1080H0Z" fill="#8d6b95" /><path d="M0 890C500 830 1100 900 1920 850V1080H0Z" fill="#5f5387" />
      {R(9).map((i) => <Hd key={i} x={80 + i * 225} h={330 + (i * 83) % 110} s={0.45} ph={i * 0.13} dir={i % 2 ? 1 : -1} c="#4d467a" />)}
      <path d="M0 980C600 940 1300 1000 1920 960V1080H0Z" fill="#332f5c" />
      <Hd x={170} h={610} s={0.95} ph={0.1} dir={1} c={K} /><Hd x={440} h={500} s={0.8} ph={0.45} dir={1} c={K} /><Hd x={790} h={690} s={1.15} ph={0.72} dir={1} c={K} /><Hd x={1190} h={540} s={0.85} ph={0.25} dir={-1} c={K} /><Hd x={1560} h={650} s={1.05} ph={0.55} dir={-1} c={K} /><Hd x={1830} h={500} s={0.8} ph={0.9} dir={-1} c={K} />
      {R(60).map((i) => <path key={i} d={leaf(90 + (i * 29) % 90, 7)} transform={`translate(${i * 33} 1092) rotate(${(i % 7 - 3) * 6 + wave(t, 1, i * 0.05) * 7})`} fill={K} />)}
    </Svg>
  );
};
