import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0298SachaInchi: React.FC = () => {
  const t = useT();
  const St = ({s, k, a}: {s: number; k: number; a: number}) => <g transform={`scale(${s}) rotate(${a})`}>{R(5).map((i) => <g key={i} transform={`rotate(${i * 72}) translate(0 ${-k * 20})`}><path d="M0 8C-44 -18 -52 -66 -30 -104C-16 -126 16 -126 30 -104C52 -66 44 -18 0 8Z" fill="url(#pd)" stroke="#123a22" strokeWidth={5} /><path d="M0 0V-112" stroke="#123a22" strokeWidth={4} opacity={0.6} /><path d="M-26 -50C-26 -72 -20 -88 -10 -100" stroke="#eaffb0" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.8} /><ellipse cy={-62} rx={k * 23} ry={k * 36} fill="#f3e2b8" /><ellipse cy={-62} rx={k * 18} ry={k * 30} fill="url(#sd)" /><path d={`M${-k * 8} ${-62 - k * 14}q${-k * 4} ${k * 14} 0 ${k * 24}`} stroke="#e0a878" strokeWidth={4 * k} strokeLinecap="round" fill="none" /></g>)}<path d={sm(R(10).map((j) => pol(j % 2 ? 10 : 24, (j / 10) * TAU - Math.PI / 2)), true)} fill="#ffd76a" /></g>;
  const o = (p: number) => 0.5 + 0.5 * wave(t, 1, p);
  return (
    <Svg bg="#0a2018">
      <defs><Rg id="b" c={['#1f6b42', '#0f3a2a', '#06150f']} r={0.72} /><Rg id="pd" c={['#b5e25c', '#4f9a3c', '#1f5a30']} x={0.4} y={0.3} r={0.85} /><Rg id="sd" c={['#a8623a', '#5f2c18', '#32140a']} x={0.36} y={0.3} r={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />
      <g transform="translate(960 540)">
        {R(5).map((i) => { const q = fr(i / 5 + t); return <circle key={i} r={120 + q * 1000} fill="none" stroke="#ffd76a" strokeWidth={3} opacity={0.35 * Math.sin(q * Math.PI)} />; })}
        <g transform={`rotate(${t * 40})`}>{R(18).map((i) => <g key={i} transform={`rotate(${i * 20}) translate(0 -860)`}><path d={leaf(260, 64)} transform="translate(0 130)" fill={i % 2 ? '#1f6b3c' : '#2f8a4a'} stroke="#0f3a22" strokeWidth={4} /><path d="M0 130V-110" stroke="#8fd06a" strokeWidth={4} /></g>)}</g>
        <g transform={`rotate(${-t * 30})`}>{R(12).map((i) => <g key={i} transform={`rotate(${i * 30}) translate(0 -640)`}><St s={0.95} k={o(0.5)} a={t * 144 * (i % 2 ? 1 : 1)} /></g>)}{R(12).map((i) => <g key={i} transform={`rotate(${i * 30 + 15}) translate(0 -520)`}><ellipse rx={17} ry={28} fill="url(#sd)" stroke="#ffd76a" strokeWidth={4} /></g>)}</g>
        <g transform={`rotate(${t * 40})`}>{R(9).map((i) => <path key={i} d={leaf(190, 54)} transform={`rotate(${i * 40 + 20}) translate(0 -270)`} fill="#3f9a50" stroke="#123a22" strokeWidth={5} />)}{R(9).map((i) => <g key={i} transform={`rotate(${i * 40}) translate(0 -372)`}><St s={0.82} k={o(0.1)} a={-t * 72} /></g>)}</g>
        <g transform={`rotate(${-t * 60})`}>{R(18).map((i) => <circle key={i} r={9 + o(i % 3 ? 0.3 : 0.8) * 7} transform={`rotate(${i * 20}) translate(0 -238)`} fill="#ffd76a" />)}{R(6).map((i) => <path key={i} d={leaf(150, 46)} transform={`rotate(${i * 60}) translate(0 -96)`} fill="#8fd06a" stroke="#123a22" strokeWidth={5} />)}</g>
        <St s={1.25} k={o(0.75)} a={t * 72} />
      </g>
    </Svg>
  );
};
