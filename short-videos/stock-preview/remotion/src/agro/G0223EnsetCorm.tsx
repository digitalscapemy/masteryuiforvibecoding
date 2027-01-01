import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0223EnsetCorm: React.FC = () => {
  const t = useT(), lid = hold(t + 0.3, 0.1, 0.3, 0.55, 0.8);
  const Lf = ({a, l, w, ph, d}: {a: number; l: number; w: number; ph: number; d: number}) => { const s = wave(t, 1, ph) * 0.05, pts = R(9).map((i) => { const u = i / 8, an = -Math.PI / 2 + (a * Math.PI) / 180 * (0.55 + 0.75 * u) + s * u * 2; return [Math.cos(an) * l * u, Math.sin(an) * l * u]; }), nor = (i: number) => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(8, i + 1)], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / L, (q[0] - p[0]) / L]; }, ww = (i: number) => w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + (i / 8) * 0.94)), 0.6) * (i < 1 ? 0.25 : 1);
    const A = pts.map((p, i) => { const n = nor(i); return [p[0] + n[0] * ww(i), p[1] + n[1] * ww(i)]; }), B = pts.map((p, i) => { const n = nor(i); return [p[0] - n[0] * ww(i), p[1] - n[1] * ww(i)]; }).reverse();
    return <g><path d={sm([...A, ...B], true)} fill={d ? '#2c7a4c' : '#4ca75a'} /><path d={sm([...A, ...pts.slice().reverse()], true)} fill={d ? '#256a45' : '#73c268'} />{R(20).map((i) => { const u = 0.1 + i * 0.042, j = Math.floor(u * 8), f = u * 8 - j, p = [lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)], n = nor(j), k = ww(j) * 0.92; return <path key={i} d={`M${p[0] - n[0] * k} ${p[1] - n[1] * k}L${p[0] + 0} ${p[1] + 10}L${p[0] + n[0] * k} ${p[1] + n[1] * k}`} stroke="#1f5e3c" strokeOpacity={0.3} strokeWidth={3} fill="none" />; })}<path d={sm(pts)} stroke="#d2566a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={sm(pts)} stroke="#f2a0a0" strokeWidth={4} fill="none" /></g>; };
  const En = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={8} rx={190} ry={30} fill="#3a2a1a" opacity={0.3} />
    <g transform="translate(0 -290)">{[[-62, 430, 62, 1], [60, 440, 62, 1], [-22, 520, 66, 1], [26, 510, 66, 1], [-44, 480, 64, 0], [46, 470, 62, 0], [-78, 350, 54, 0], [80, 350, 54, 0], [3, 540, 62, 0]].map((v, i) => <Lf key={i} a={v[0]} l={v[1]} w={v[2]} d={v[3]} ph={ph + i * 0.11} />)}</g>
    <path d="M-104 0C-120 -90 -62 -180 -40 -320H40C62 -180 120 -90 104 0C60 26 -60 26 -104 0Z" fill="url(#tr)" />{R(6).map((i) => <path key={i} d={`M${-80 + i * 30} 8C${-74 + i * 28} -110 ${-34 + i * 13} -200 ${-28 + i * 11} -310`} stroke="#5e1f2f" strokeOpacity={0.45} strokeWidth={5} fill="none" />)}</g>;
  return (
    <Svg>
      <defs><Lg id="s" c={['#8ecbd6', '#d8ecd9', '#fbe6b6']} /><Lg id="tr" c={['#7c2f46', '#c98a72', '#8a4a44', '#e2b48c']} h /><Lg id="gr" c={['#a8bf62', '#6d8f45']} /></defs><rect width={W} height={H} fill="url(#s)" />
      <circle cx={420 } cy={230} r={90} fill="#fff6d2" />
      {R(3).map((i) => <g key={i} transform={`translate(${wave(t, 1, i / 3) * 40} 0)`}><ellipse cx={260 + i * 420} cy={170 + (i % 2) * 110} rx={130} ry={18} fill="#fff" opacity={0.7} /></g>)}
      <path d="M0 600C240 480 420 560 640 500S1100 420 1400 520S1800 480 1920 540V1080H0Z" fill="#9fc4a4" /><path d="M0 690C360 590 700 650 1000 620S1640 600 1920 660V1080H0Z" fill="#7bab78" />
      <g transform="translate(560 720)"><path d="M-130 0V-110H130V0Z" fill="#c9875a" /><path d="M-26 0V-84H26V0Z" fill="#4d2c22" />{R(11).map((i) => <path key={i} d={`M${-124 + i * 25} 0V-108`} stroke="#8d5636" strokeWidth={4} />)}<path d="M-190 -96C-90 -150 -30 -250 0 -300C30 -250 90 -150 190 -96C90 -70 -90 -70 -190 -96Z" fill="#c9a45a" />{R(13).map((i) => <path key={i} d={`M${(i - 6) * 3} -290Q${(i - 6) * 14} -180 ${(i - 6) * 29} -88`} stroke="#8c6a30" strokeWidth={4} fill="none" />)}{R(3).map((i) => { const q = fr(t + i / 3); return <circle key={i} cx={Math.sin(q * 6) * 14} cy={-310 - q * 150} r={12 + q * 30} fill="#fff" opacity={0.45 * Math.sin(q * Math.PI)} />; })}</g>
      <path d="M0 790C500 720 1200 760 1920 740V1080H0Z" fill="url(#gr)" />
      <En x={1750} y={830} s={0.72} ph={0.5} /><En x={1080} y={800} s={0.6} ph={0.25} />
      <En x={1400} y={960} s={1.1} ph={0} />
      <g transform="translate(860 950)"><ellipse rx={170} ry={50} fill="#5b3a26" /><ellipse cy={8} rx={146} ry={38} fill="#2c1a12" /><ellipse cy={14} rx={130} ry={28} fill="#f0e2bd" />{R(9).map((i) => <ellipse key={i} cx={-100 + i * 25} cy={12 + (i % 3) * 6} rx={20} ry={8} fill={i % 2 ? '#fff6da' : '#d9c594'} />)}{R(5).map((i) => { const q = fr(t * 2 + i / 5); return <circle key={i} cx={-80 + i * 40} cy={6 - q * 90} r={6 + q * 12} fill="#fff" opacity={0.5 * lid * Math.sin(q * Math.PI)} />; })}<g transform={`translate(${-lid * 190} ${lid * 20}) rotate(${-lid * 10})`}>{R(6).map((i) => <path key={i} d={leaf(330, 52)} transform={`translate(-166 ${-16 + i * 9}) rotate(${84 + i * 3})`} fill={i % 2 ? '#4ca75a' : '#2c7a4c'} stroke="#1f5e3c" strokeWidth={3} />)}<path d={blob(30, 20, 5)} transform="translate(-90 0)" fill="#9a9084" /><path d={blob(26, 18, 6)} transform="translate(70 10)" fill="#b0a698" /></g></g>
      {R(34).map((i) => <path key={i} d={leaf(44 + (i % 4) * 10, 7)} transform={`translate(${(i * 131) % 1920} ${1010 + (i * 37) % 76}) rotate(${(i % 7 - 3) * 12 + wave(t, 2, i * 0.07) * 6})`} fill={i % 2 ? '#4f7d3c' : '#8db257'} />)}
    </Svg>
  );
};
