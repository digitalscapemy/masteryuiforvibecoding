import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0202CeleriacCarve: React.FC = () => {
  const t = useT(), r = mulberry32(8), k = hold(t, 0.04, 0.5, 0.62, 0.96);
  const turns = lerp(0.5, 3.1, k), pts: number[][][] = [[], []];
  for (let i = 0; i <= 70; i++) { const u = i / 70, a = u * turns * TAU + 0.4, y = -270 + u * (190 + 330 * k), rad = 120 + 70 * Math.sin(u * 2.6); const sw = wave(t, 1, u * 0.5) * 16 * u; pts[0].push([rad * Math.cos(a) + sw, y + rad * 0.28 * Math.sin(a)]); pts[1].push([rad * 0.98 * Math.cos(a) + sw, y + 54 + rad * 0.28 * Math.sin(a)]); }
  return (
    <Svg>
      <defs>
        <Lg id="bg" c={['#2b2a2d', '#3a3634', '#191719']} /><Rg id="pool" c={['#f3d9a4', '#f3d9a4']} o={[0.34, 0]} />
        <Rg id="skin" c={['#d6b98c', '#a98354', '#5a3c22']} x={0.34} y={0.28} r={0.85} /><Rg id="flesh" c={['#fffbea', '#f3e8c4', '#cdb27a']} x={0.38} y={0.3} r={0.85} />
        <Lg id="pe" c={['#b8925f', '#f5ecd0', '#a37b4a']} h /><Lg id="st" c={['#c9dd94', '#6f9440']} />
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {R(26).map((i) => <path key={i} d={`M${r() * W} ${r() * H}l${120 + r() * 500} ${r() * 24 - 12}`} stroke="#fff" strokeOpacity={0.025 + r() * 0.03} strokeWidth={1 + r() * 3} />)}
      <ellipse cx={700} cy={480} rx={900} ry={620} fill="url(#pool)" />
      <path d="M0 850H1920V1080H0Z" fill="#120f10" opacity={0.55} />
      <ellipse cx={690} cy={900} rx={430} ry={56} fill="#000" opacity={0.5} />
      <g transform={`translate(680 590) rotate(${wave(t, 1) * 2})`}>
        {R(7).map((i) => <path key={i} d={sm([[-70 + i * 23, -230], [-90 + i * 30, -330 - (i % 3) * 30], [-150 + i * 50 + wave(t, 1, i * 0.1) * 8, -440 - (i % 2) * 46]])} stroke="url(#st)" strokeWidth={24 - (i % 3) * 3} strokeLinecap="round" fill="none" />)}
        {R(26).map((i) => { const a = 0.15 + (i / 25) * 2.85, L = 90 + r() * 130; const [x, y] = pol(300, a); return <path key={i} d={sm([[x * 0.9, y * 0.86], [x * 1.05 + r() * 20, y + L * 0.5], [x * 0.95 + r() * 60 - 30 + wave(t, 1, r()) * 5, Math.min(300, y + L)]])} stroke="#b8976a" strokeWidth={6 + r() * 11} strokeLinecap="round" fill="none" />; })}
        <path d={blob(325, 280, 4, 0.05, 16)} fill="url(#skin)" />
        {R(120).map((i) => { const a = r() * TAU, q = Math.sqrt(r()) * 0.94, x = q * 300 * Math.cos(a), y = q * 256 * Math.sin(a), s = 5 + r() * 20; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 180})`}><ellipse rx={s} ry={s * 0.55} fill="#4b301b" opacity={0.28} /><ellipse cx={-2} cy={-3} rx={s * 0.8} ry={s * 0.35} fill="#ecd6a8" opacity={0.3} /></g>; })}
        <clipPath id="cl"><path d={blob(300, 258, 4, 0.05, 16)} /></clipPath>
        <g clipPath="url(#cl)"><path d={sm([[-340, -300], [340, -300], [330, lerp(-170, 60, k)], [170, lerp(-120, 130, k)], [0, lerp(-165, 92, k)], [-160, lerp(-120, 140, k)], [-330, lerp(-180, 70, k)]], true)} fill="url(#flesh)" />
          {R(9).map((i) => <path key={i} d={`M${-260 + i * 62} -260C${-280 + i * 68} -120 ${-270 + i * 66} -40 ${-240 + i * 58} ${lerp(-190, 60, k)}`} stroke="#c9ad74" strokeOpacity={0.35} strokeWidth={5} fill="none" />)}</g>
      </g>
      <g transform="translate(1085 560)">
        {R(70).map((i) => { const a = pts[0][i], b = pts[0][i + 1], c = pts[1][i + 1], d = pts[1][i], back = Math.sin((i / 70) * turns * TAU + 0.4) < 0; return {back, el: <path key={i} d={`M${a}L${b}L${c}L${d}Z`} fill={back ? '#8a6238' : mix('#f8efd2', '#cfae78', Math.abs(Math.cos((i / 70) * turns * TAU + 0.4)))} stroke={back ? '#8a6238' : mix('#f8efd2', '#cfae78', Math.abs(Math.cos((i / 70) * turns * TAU + 0.4)))} strokeWidth={1} />}; }).sort((p, q) => +q.back - +p.back).map((o) => o.el)}
      </g>
    </Svg>
  );
};
