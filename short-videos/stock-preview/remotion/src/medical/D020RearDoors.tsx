import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Pintu belakang ambulans terbuka simetri, cahaya dalam kabin mencurah ke jalan basah. */
export const D020RearDoors: React.FC = () => {
  const t = useT(), o = win(t, 0.06, 0.34, 0.66, 0.94), a = o * 2.05, b = 0.5 + 0.5 * wave(t, 10), cx = 960, top = 210, bot = 850, w = 330;
  const Door: React.FC<{s: number}> = ({s}) => { const c = Math.cos(a), d = Math.sin(a), ex = cx + s * (w - w * c), k = 1 + d * 0.2, m = (top + bot) / 2, y0 = m + (top - m) * k, y1 = m + (bot - m) * k, hx = cx + s * w, front = c > 0;
    const q = (u: number, v: number): [number, number] => { const kk = 1 + d * 0.2 * u; return [hx - s * w * c * u, m + (top + (bot - top) * v - m) * kk]; };
    return <g><path d={P([[hx, top], [ex, y0], [ex, y1], [hx, bot]])} fill={front ? mix('#eef3f6', '#8fa1b3', d) : mix('#b9c8d4', '#e2ebf0', -c)} /><path d={P([q(0.16, 0.08), q(0.86, 0.08), q(0.86, 0.36), q(0.16, 0.36)])} fill={front ? mix('#d9f4ff', '#27405c', d * 0.7) : '#2b4560'} />{front ? <><path d={P([q(0, 0.56), q(1, 0.56), q(1, 0.7), q(0, 0.7)])} fill="#f2c230" />{N(4).map((i) => <path key={i} d={P([q(i * 0.25, 0.56), q(i * 0.25 + 0.12, 0.56), q(i * 0.25 + 0.24, 0.7), q(i * 0.25 + 0.12, 0.7)])} fill="#1f9d76" />)}<path d={P([q(0.88, 0.46), q(0.95, 0.46), q(0.95, 0.53), q(0.88, 0.53)])} fill="#41525f" /></> : <><path d={P([q(0.14, 0.46), q(0.88, 0.46), q(0.88, 0.92), q(0.14, 0.92)])} fill="#9fb2c1" /><path d={P([q(0.3, 0.54), q(0.72, 0.54), q(0.72, 0.62), q(0.3, 0.62)])} fill="#1f9d76" /></>}</g>; };
  return (
    <Sv bg="#0a1226">
      <defs><R id="bg" cy={0.45} r={0.8} s="0 #223a66, .6 #0f1c38, 1 #060b18" /><G id="in" v s="0 #fdffff, 1 #cfe8ee" /><R id="glow" s="0 #eafaff .9, .4 #bfe9ff .35, 1 #bfe9ff 0" /><G id="flr" v s="0 #e8faff .75, 1 #bfe9ff 0" /><R id="bl" s="0 #58b4ff .85, .4 #2f86ff .25, 1 #2f86ff 0" /><G id="fr" s="0 #c7d3dc, .5 #fff, 1 #c7d3dc" /><G id="rd" v s="0 #1a2742, 1 #070c18" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect y={880} width={W} height={200} fill="url(#rd)" />
      {[[110, 0], [330, 1], [1590, 1], [1810, 0]].map(([x, k], i) => <g key={i}><rect x={x - 90} y={k ? 330 : 180} width={180} height={k ? 552 : 702} fill="#0c1730" />{N(k ? 7 : 9).map((j) => N(4).map((c) => (i * 5 + j * 3 + c * 7) % 5 < 2 ? <rect key={`${j}${c}`} x={x - 70 + c * 38} y={(k ? 360 : 210) + j * 70} width={22} height={34} fill={(j + c) % 2 ? '#ffd48a' : '#6fa0d8'} opacity={0.55} /> : null))}</g>)}
      <ellipse cx={cx} cy={540} rx={960} ry={560} fill="url(#glow)" opacity={0.55 * o} />
      <path d={`M${cx - 360} 880L${cx - 360 - 420 * o} 1080H${cx + 360 + 420 * o}L${cx + 360} 880Z`} fill="url(#flr)" opacity={0.15 + 0.85 * o} />
      <path d={`M${cx - 370} 840V220Q${cx - 366} 150 ${cx - 290} 142H${cx + 290}Q${cx + 366} 150 ${cx + 370} 220V840Q${cx + 370} 880 ${cx + 340} 880H${cx - 340}Q${cx - 370} 880 ${cx - 370} 840Z`} fill="url(#fr)" />
      <rect x={cx - w} y={top} width={2 * w} height={bot - top} fill="url(#in)" />
      <path d={P([[cx - w, top], [cx - 150, 300], [cx - 150, 640], [cx - w, bot]])} fill="#dceef2" /><path d={P([[cx + w, top], [cx + 150, 300], [cx + 150, 640], [cx + w, bot]])} fill="#cfe4ea" /><path d={P([[cx - w, bot], [cx - 150, 640], [cx + 150, 640], [cx + w, bot]])} fill="#86a8b2" /><rect x={cx - 150} y={300} width={300} height={340} fill="#eff9fb" /><path d={P([[cx - 60, 226], [cx + 60, 226], [cx + 30, 292], [cx - 30, 292]])} fill="#fff" />
      {[0, 1, 2].map((i) => <path key={i} d={P([[cx - w + 14, 330 + i * 120], [cx - 170, 350 + i * 74], [cx - 170, 398 + i * 74], [cx - w + 14, 408 + i * 120]])} fill={['#2aa583', '#f2a23c', '#4a90c8'][i]} opacity={0.85} />)}
      <rect x={cx - 120} y={340} width={110} height={76} rx={8} fill="#14263a" /><path d={`M${cx - 114} 380h26l8 -22l12 40l9 -18h48`} stroke="#4dffb0" strokeWidth={4} fill="none" pathLength={1} strokeDasharray=".35 .65" strokeDashoffset={-t * 8} /><path d={plus(cx + 74, 380, 34)} fill="#1f9d76" />
      <g><path d={`M${cx - 104} 700L${cx - 78} 610H${cx + 78}L${cx + 104} 700Z`} fill="#fff" /><path d={`M${cx - 104} 700H${cx + 104}V730H${cx - 104}Z`} fill="#1f9d76" /><path d={`M${cx - 96} 668H${cx + 96}L${cx + 99} 682H${cx - 99}Z`} fill="#f08a3c" /><path d={`M${cx - 86} 730L${cx - 60} 826M${cx + 86} 730L${cx + 60} 826`} stroke="#5d7380" strokeWidth={13} /><circle cx={cx - 58} cy={830} r={16} fill="#22313d" /><circle cx={cx + 58} cy={830} r={16} fill="#22313d" /><path d={`M${cx + 128} 720V440M${cx + 108} 440h40`} stroke="#8fa5b0" strokeWidth={6} /><path d={`M${cx + 98} 448h28v54q-14 16 -28 0z`} fill="#8fd6ea" /></g>
      <Door s={-1} /><Door s={1} />
      <rect x={cx - 372} y={846} width={744} height={34} rx={10} fill="#5a6b79" /><path d={N(16).map((i) => `M${cx - 360 + i * 46} 852h24v22h-24z`).join('')} fill="#75899a" />
      {[-1, 1].map((s) => <g key={s}><rect x={cx + s * 351 - 13} y={560} width={26} height={86} rx={8} fill="#e0483a" /><rect x={cx + s * 351 - 13} y={654} width={26} height={44} rx={8} fill="#f5a53a" opacity={0.5 + 0.5 * wave(t, 10)} /><rect x={cx + s * 230 - 80} y={116} width={160} height={32} rx={14} fill={mix('#2368b8', '#d5efff', s > 0 ? b : 1 - b)} /><circle cx={cx + s * 230} cy={130} r={360} fill="url(#bl)" opacity={0.15 + 0.7 * (s > 0 ? b : 1 - b)} /></g>)}
    </Sv>
  );
};
