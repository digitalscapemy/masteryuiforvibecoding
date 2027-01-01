import React, {useMemo} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0395CaladiumVeins: React.FC = () => {
  const t = useT();
  const LV: [number, number, number, number, number, number][] = [[160, 250, -24, 0.9, 0, 0.1], [620, 130, 12, 0.85, 1, 0.5], [1090, 180, -8, 0.94, 2, 0.8], [1560, 120, 20, 0.9, 0, 0.3], [1880, 380, -14, 0.9, 1, 0.65], [380, 560, 14, 1.12, 2, 0.35], [1330, 520, -20, 1.14, 1, 0.05], [860, 540, 4, 1.24, 0, 0.7], [70, 860, 22, 1.05, 1, 0.9], [1740, 800, 12, 1.2, 2, 0.45], [600, 920, -18, 1.12, 0, 0.2], [1180, 930, 16, 1.16, 2, 0.55]];
  const V = useMemo(() => { const o: {d: string; u: number; w: number}[] = [{d: 'M0 0V-250', u: 0.1, w: 11}]; for (const m of [-1, 1]) { [[0, -20, 150, 110], [0, -6, 176, 20], [0, -50, 164, -70], [0, -100, 130, -136], [0, -150, 92, -190]].forEach(([x, y, a, b], i) => { o.push({d: `M${x} ${y}Q${m * a * 0.5} ${lerp(y, b, 0.3)} ${m * a} ${b}`, u: 0.15 + i * 0.07, w: 8 - i * 0.6}); for (const q of [0.35, 0.58, 0.8]) { const X = lerp(x, a, q) * m, Y = lerp(y, b, q * q * 0.5 + q * 0.5); for (const s of [-1, 1]) o.push({d: `M${X} ${Y}q${m * 18} ${s * 8} ${m * 30} ${s * 27}`, u: 0.25 + q * 0.3 + i * 0.05, w: 3.4}); } }); } return o; }, []);
  const H0 = 'M0 20C-30 110 -110 190 -170 150C-230 90 -220 -40 -160 -130C-110 -200 -40 -230 0 -290C40 -230 110 -200 160 -130C220 -40 230 90 170 150C110 190 30 110 0 20Z', C = [['#1f6b46', '#0f4230', '#ff5fa8'], ['#f4e6ea', '#7fb58a', '#f0307f'], ['#e85f96', '#1f5f3f', '#ffd0e6']];
  return (
    <Svg bg="#04140f">
      <defs><Rg id="b" c={['#0f3a2c', '#04140f']} />{C.map((c, i) => <Rg key={i} id={`l${i}`} c={[c[0], mix(c[0], c[1], 0.45), c[1]]} x={0.5} y={0.6} r={0.62} />)}<Rg id="gl" c={['#ff4f9c', '#ff4f9c']} o={[0.5, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />{R(34).map((i) => <path key={i} d={leaf(300, 46)} transform={`translate(${(i * 397) % 1920} ${(i * 251) % 1100}) rotate(${i * 67})`} fill="#0a2c20" />)}
      {LV.map(([x, y, a, s, c, p], i) => <g key={i}><path d={H0} transform={`translate(${x + 20} ${y + 30}) rotate(${a + wave(t, 1, p) * 3.5}) scale(${s})`} fill="#010806" opacity={0.6} /><g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 3.5}) scale(${s})`}><path d={H0} fill={`url(#l${c})`} stroke={c === 1 ? '#3f8a5c' : '#2f8a5c'} strokeWidth={6} />{R(22).map((j) => { const q = Math.sqrt((j + 1) / 23), b = j * 2.4; return <path key={j} d={blob(13 + (j % 4) * 5, 9 + (j % 3) * 4, j, 0.3, 7)} transform={`translate(${Math.cos(b) * q * 150} ${-40 + Math.sin(b) * q * 150})`} fill={c === 1 ? '#5f9f70' : '#ffd6e6'} opacity={0.45} />; })}<circle r={190} cy={-30} fill="url(#gl)" opacity={0.25 + 0.4 * pulse(t * 2 + p, 0.35, 0.3)} />{V.map((v, j) => { const k = pulse(fr(t * 2 + p), v.u, 0.2); return <g key={j}><path d={v.d} stroke={C[c][2]} strokeWidth={v.w} strokeLinecap="round" fill="none" opacity={0.62} />{k > 0.03 ? <path d={v.d} stroke={c === 1 ? '#ff8abf' : '#fff0f7'} strokeWidth={v.w * (0.6 + k * 0.6)} strokeLinecap="round" fill="none" opacity={k} /> : null}</g>; })}<circle r={13} fill={C[c][2]} /></g></g>)}
      {R(26).map((i) => { const q = fr(t + i / 26); return <circle key={i} cx={(i * 283) % 1900 + Math.sin(q * 8 + i) * 36} cy={1080 - q * 1080} r={3 + (i % 3)} fill="#ff9cc9" opacity={0.8 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
