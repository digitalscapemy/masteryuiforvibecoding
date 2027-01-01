import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0207YaconRoots: React.FC = () => {
  const t = useT(), r = mulberry32(14);
  const tub = R(8).map((i) => ({a: 14 + i * 21.5 + (r() - 0.5) * 8, l: 270 + r() * 130, w: 62 + r() * 26, b: r() * 20 - 10}));
  const scan = 120 + fr(t) * 1000;
  return (
    <Svg>
      <defs><Rg id="bg" c={['#0c3440', '#04141d', '#01060b']} x={0.36} y={0.45} r={0.75} /><Rg id="tb" c={['#bff8ff', '#4fc6dc', '#0e5a70']} o={[0.1, 0.24, 0.62]} /><Lg id="sc" c={['#7df3ff', '#7df3ff', '#7df3ff']} o={[0, 0.28, 0]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {R(25).map((i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke="#4fd5ea" strokeOpacity={0.05} />)}
      <g transform="translate(700 500)">
        {[-34, -14, 8, 30].map((a, i) => <g key={i} transform={`rotate(${a + wave(t, 1, i * 0.2) * 2})`}><path d="M-13 0L-9 -470H9L13 0Z" fill="#7be9f7" opacity={0.18} stroke="#a8f6ff" strokeWidth={2} /><path d="M0 0V-470" stroke="#dffcff" strokeOpacity={0.6} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 240} />{[-130, -230, -330, -420].map((y, j) => [-1, 1].map((s) => <g key={`${y}${s}`} transform={`translate(0 ${y}) rotate(${s * (62 - j * 7)}) scale(${1 - j * 0.1})`}><path d={leaf(190, 62)} fill="#6fe0f0" opacity={0.16} stroke="#a8f6ff" strokeWidth={1.6} /><path d="M0 0V-180M0 -40L28 -74M0 -40L-28 -74M0 -84L26 -116M0 -84L-26 -116" stroke="#c8fbff" strokeOpacity={0.5} strokeWidth={1.6} fill="none" /></g>))}</g>)}
        {tub.map((q, i) => { const p = 0.5 + 0.5 * wave(t, 2, -i / 8); return (
          <g key={i} transform={`rotate(${q.a - 90})`}>
            <path d={`M0 0C-12 70 ${-q.w} ${q.l * 0.3} ${-q.w} ${q.l * 0.55}C${-q.w} ${q.l * 0.9} ${-q.w * 0.62} ${q.l + 34} ${q.b} ${q.l + 48}C${q.w * 0.62} ${q.l + 34} ${q.w} ${q.l * 0.9} ${q.w} ${q.l * 0.55}C${q.w} ${q.l * 0.3} 12 70 0 0Z`} fill="url(#tb)" stroke="#a6f4ff" strokeWidth={2.4} />
            {[-0.5, -0.2, 0.2, 0.5].map((k) => <path key={k} d={`M0 20C${k * q.w * 1.5} ${q.l * 0.35} ${k * q.w * 1.4} ${q.l * 0.7} ${q.b} ${q.l}`} stroke="#d8fdff" strokeOpacity={0.35} strokeWidth={1.5} fill="none" />)}
            <ellipse cy={q.l * (0.3 + 0.3 * p)} rx={q.w * 0.5 * (0.5 + p * 0.5)} ry={q.l * 0.2} fill="#fff2b0" opacity={0.12 + 0.32 * p} />
            <path d={`M${q.b} ${q.l + 46}q${wave(t, 1, i * 0.1) * 12} 50 ${q.b * 2} 110`} stroke="#8decf9" strokeOpacity={0.5} strokeWidth={2} fill="none" />
          </g>); })}
        {R(16).map((i) => <circle key={i} cx={Math.cos(i * 2.4) * 62} cy={Math.sin(i * 2.4) * 34} r={20 + (i % 4) * 6} fill="#9defff" opacity={0.22} stroke="#dffcff" strokeWidth={2} />)}
      </g>
      <g opacity={hold(t, 0, 0.08, 0.92, 1)}><rect x={60} y={scan - 90} width={1280} height={180} fill="url(#sc)" /><path d={`M60 ${scan}H1340`} stroke="#d6fdff" strokeWidth={3} /></g>
      <path d="M60 60h90M60 60v90M1340 60h-90M1340 60v90M60 1020h90M60 1020v-90M1340 1020h-90M1340 1020v-90" stroke="#7df3ff" strokeWidth={4} fill="none" opacity={0.7} />
    </Svg>
  );
};
