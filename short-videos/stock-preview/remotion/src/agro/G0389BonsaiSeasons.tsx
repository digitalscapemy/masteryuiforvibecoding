import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0389BonsaiSeasons: React.FC = () => {
  const t = useT();
  const at = (c: string[], o = 0) => { const u = fr(t + o) * 4, i = Math.floor(u), f = ss(0.55, 1, u - i); return mix(c[i % 4], c[(i + 1) % 4], f); }, am = (v: number[]) => { const u = fr(t) * 4, i = Math.floor(u), f = ss(0.55, 1, u - i); return lerp(v[i % 4], v[(i + 1) % 4], f); };
  const pads: [number, number, number, number][] = [[640, 250, 190, 84], [450, 330, 150, 66], [820, 370, 170, 70], [350, 500, 170, 66], [940, 560, 150, 60], [590, 400, 120, 54]], cov = am([1, 1, 0.94, 0.3]), sn = am([0, 0, 0, 1]);
  return (
    <Svg bg="#f5efe2">
      <rect width={W} height={H} fill={at(['#fbeef0', '#eef5e6', '#fbeedc', '#e9eff5'])} />{R(18).map((i) => <path key={i} d={blob(230 + (i * 67) % 220, 120 + (i * 41) % 120, i + 3, 0.2, 11)} transform={`translate(${(i * 411) % 1920 + wave(t, 1, i * 0.13) * 16} ${(i * 263) % 1080})`} fill={at(['#f9cfd9', '#cfe3bf', '#f6cf9c', '#c9d9ea'], (i % 3) * 0.02)} opacity={0.17} />)}<circle cx={720} cy={370} r={330} fill={at(['#f6b9c6', '#f2e08a', '#ec8f54', '#c9d6e6'])} opacity={0.42} /><circle cx={728} cy={376} r={310} fill={at(['#f6b9c6', '#f2e08a', '#ec8f54', '#c9d6e6'])} opacity={0.25} />
      <path d="M0 920C500 905 1400 930 1920 912V1080H0Z" fill="#8a6a50" opacity={0.3} /><path d="M330 850H960L930 930H360Z" fill="#2f4858" /><path d="M310 830H980V860H310Z" fill="#3f5f70" /><path d="M390 930H440V954H390ZM850 930H900V954H850Z" fill="#22343f" /><path d="M360 832C440 790 840 790 930 832Z" fill={at(['#6f9a5c', '#4f8a4c', '#a8843c', '#e6edf2'])} />
      <path d="M560 830C600 770 720 740 730 660C738 590 620 560 610 480C604 420 650 370 650 290L676 292C682 380 650 430 660 478C676 550 800 580 796 670C790 750 740 790 770 830Z" fill="#3a2c28" /><path d="M716 620C640 600 560 560 430 530M620 500C560 460 520 400 470 356M690 560C760 540 840 580 930 590M652 430C720 420 760 400 810 390M652 420C630 410 610 410 594 410" stroke="#3a2c28" strokeWidth={21} strokeLinecap="round" fill="none" /><path d="M600 810C640 760 750 730 760 670" stroke="#7a6054" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />{pads.map(([x, y, w], i) => <path key={i} d={`M${x - w * 0.7} ${y + 6}Q${x} ${y + 40} ${x + w * 0.7} ${y}M${x - w * 0.3} ${y + 20}l-30 -44M${x} ${y + 22}l10 -60M${x + w * 0.3} ${y + 16}l34 -46`} stroke="#3a2c28" strokeWidth={6} strokeLinecap="round" fill="none" />)}
      {pads.map(([x, y, w, h], i) => <g key={i} transform={`translate(${x + wave(t, 2, i * 0.15) * 4} ${y})`}>{R(9).map((j) => { const a = j * 2.4, q = Math.sqrt(j / 9); return <path key={j} d={blob(w * 0.46, h * 0.52, i * 9 + j, 0.2, 10)} transform={`translate(${Math.cos(a) * q * w * 0.66} ${Math.sin(a) * q * h * 0.55}) scale(${0.3 + cov * 0.7})`} fill={at([['#f29ab4', '#f9bccb', '#e87a9c'][j % 3], ['#4f8a4c', '#6fa85a', '#39703f'][j % 3], ['#d9532c', '#ee8a34', '#b93a24'][j % 3], ['#b9c6d0', '#c9d4dd', '#a8b6c4'][j % 3]], i * 0.008)} opacity={0.42 * cov + 0.02} />; })}{R(20).map((j) => <circle key={j} cx={Math.cos(j * 2.4) * Math.sqrt(j / 20) * w * 0.95} cy={Math.sin(j * 2.4) * Math.sqrt(j / 20) * h * 0.8} r={(6 + (j % 3) * 3) * cov} fill={at([j % 2 ? '#ffffff' : '#f9bccb', j % 2 ? '#8fc46a' : '#39703f', j % 2 ? '#f6b23c' : '#b93a24', '#ffffff'], i * 0.008)} opacity={0.8} />)}<path d={`M${-w * 0.9} ${-h * 0.05}C${-w * 0.7} ${-h * 0.8} ${-w * 0.2} ${-h * 1.05} ${w * 0.1} ${-h * 0.95}C${w * 0.5} ${-h} ${w * 0.9} ${-h * 0.5} ${w * 0.92} ${-h * 0.04}C${w * 0.5} ${-h * 0.34} ${-w * 0.4} ${-h * 0.3} ${-w * 0.9} ${-h * 0.05}Z`} fill="#fff" opacity={sn * 0.95} /></g>)}
      <path d="M310 830C420 812 860 812 980 830V844C860 834 420 834 310 844Z" fill="#fff" opacity={sn} />
      {R(64).map((i) => { const q = fr(t * 2 + i * 0.61803), x = 260 + (i * 137) % 820 + q * 160 + Math.sin(q * 9 + i) * 34, y = 300 + q * 620, s = am([0.9, 0, 1.1, 0.62]), c = at(['#f6a3ba', '#6fa85a', ['#d9532c', '#ee8a34', '#f6b23c'][i % 3], '#ffffff']); return <path key={i} d={blob(11, 8, i % 9, 0.2, 7)} transform={`translate(${x} ${y}) rotate(${q * 500 + i * 30}) scale(${s})`} fill={c} opacity={Math.sin(q * Math.PI)} stroke={at(['#e87a9c', '#4f8a4c', '#a8431c', '#a3b6c9'])} strokeWidth={1.6} />; })}
    </Svg>
  );
};
