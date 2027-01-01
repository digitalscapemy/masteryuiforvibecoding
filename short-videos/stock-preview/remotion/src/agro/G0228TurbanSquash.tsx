import React from 'react';
import {H, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0228TurbanSquash: React.FC = () => {
  const t = useT(), k = hold(t, 0.06, 0.34, 0.56, 0.86), sq = pulse(t, 0.88, 0.035) * 0.1 - pulse(t, 0.95, 0.03) * 0.04;
  const Ring = ({y, rx, h, n, c, id, tw}: {y: number; rx: number; h: number; n: number; c: string[]; id: string; tw: number}) => <g transform={`translate(0 ${y})`}>
    {R(n).map((i) => { const a = ((i + 0.5) / n) * Math.PI + tw, x = -Math.cos(a) * rx * 0.82, w = (rx * 2.5) / n * (0.45 + 0.75 * Math.sin(Math.min(Math.PI, Math.max(0, a)))); return {z: Math.sin(a), el: <g key={i}><ellipse cx={x} rx={w * 0.62} ry={h} fill={`url(#${id})`} />{i % 2 && c[2] ? <path d={`M${x - w * 0.12} ${-h * 0.94}C${x - w * 0.3} ${-h * 0.4} ${x - w * 0.3} ${h * 0.4} ${x - w * 0.08} ${h * 0.94}H${x + w * 0.12}C${x + w * 0.2} ${h * 0.4} ${x + w * 0.2} ${-h * 0.4} ${x + w * 0.12} ${-h * 0.94}Z`} fill={c[2]} opacity={0.85} /> : null}</g>}; }).sort((a, b) => a.z - b.z).map((o) => o.el)}
    <ellipse cx={-rx * 0.45} cy={-h * 0.55} rx={rx * 0.22} ry={h * 0.13} fill="#fff" opacity={0.55} transform={`rotate(-16 ${-rx * 0.45} ${-h * 0.55})`} />
  </g>;
  const S = ({y, rx}: {y: number; rx: number}) => <ellipse cy={y} rx={rx} ry={rx * 0.13} fill="#5c2410" opacity={0.28 * k} />;
  return (
    <Svg>
      <defs><Lg id="b" c={['#f7dcb4', '#f2b98a']} /><Lg id="o" c={['#ffb258', '#ef6f22', '#a53b0c']} /><Lg id="w" c={['#fffdf0', '#f3e2b8', '#bf9f66']} /><Lg id="g" c={['#8fc274', '#3c7d4a', '#1f4c33']} /><Lg id="sh" c={['#b06a3c', '#7d4422']} /></defs><rect width={W} height={H} fill="url(#b)" />
      <circle cx={700} cy={470} r={400} fill="#fff0d2" opacity={0.6} />
      {R(12).map((i) => { const q = fr(t + i / 12); return <g key={i} transform={`translate(${100 + ((i * 397) % 1750) + Math.sin(q * 7 + i) * 50} ${q * 980 - 70}) rotate(${q * 360 + i * 50})`} opacity={Math.sin(q * Math.PI) * 0.8}><path d="M0 24C-22 10 -24 -14 -10 -16C-12 -30 -4 -34 0 -42C4 -34 12 -30 10 -16C24 -14 22 10 0 24Z" fill={['#d9612a', '#e9a13b', '#a8452a'][i % 3]} /></g>; })}
      <path d="M0 900H1920V1080H0Z" fill="url(#sh)" /><path d="M0 900H1920V914H0Z" fill="#d68f58" />{R(5).map((i) => <path key={i} d={`M0 ${940 + i * 28}C500 ${930 + i * 30} 1200 ${956 + i * 26} 1920 ${938 + i * 28}`} stroke="#5e3016" strokeOpacity={0.3} strokeWidth={3} fill="none" />)}
      <ellipse cx={720} cy={914} rx={370} ry={34} fill="#3c1a08" opacity={0.4} />
      <g transform={`translate(710 905) scale(${1.05 + sq * 0.8} ${1.05 - sq})`}>
        <Ring y={-118} rx={330} h={130} n={9} c={['', '', '']} id="o" tw={wave(t, 1) * 0.12} />
        <S y={-216} rx={230} /><Ring y={-250 - k * 130} rx={236} h={92} n={7} c={['', '', '#3c7d4a']} id="w" tw={-wave(t, 1) * 0.16} />
        <S y={-330 - k * 130} rx={130} /><Ring y={-340 - k * 270} rx={166} h={70} n={6} c={['', '', '#f3e2b8']} id="g" tw={wave(t, 1) * 0.2} />
        <g transform={`translate(0 ${-392 - k * 400}) rotate(${wave(t, 1) * 6 + k * 14})`}><path d="M-30 24C-26 -10 -20 -50 -46 -92L2 -100C14 -60 22 -14 34 22C16 36 -14 36 -30 24Z" fill="#9a7a44" /><path d="M-12 24C-10 -10 -10 -54 -24 -94M12 26C8 -10 2 -60 -6 -98" stroke="#5f4722" strokeWidth={5} fill="none" /></g>
      </g>
    </Svg>
  );
};
