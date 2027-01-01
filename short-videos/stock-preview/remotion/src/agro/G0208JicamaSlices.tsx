import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0208JicamaSlices: React.FC = () => {
  const t = useT(), k = hold(t, 0.06, 0.36, 0.6, 0.94);
  return (
    <Svg>
      <defs><Lg id="b" c={['#9fd6b0', '#cdebc6', '#8cc79a']} /><Lg id="tb" c={['#4f9f6e', '#377a55']} /><Rg id="sk" c={['#f2d3a0', '#d2a066', '#96683a']} x={0.35} y={0.25} r={0.8} /><Rg id="fl" c={['#ffffff', '#fbf8ea', '#e4dfc2']} x={0.4} y={0.35} r={0.7} /><Rg id="sh" c={['#1e4a34', '#1e4a34']} o={[0.55, 0]} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 800Q960 760 1920 800V1080H0Z" fill="url(#tb)" /><path d="M0 800Q960 760 1920 800" stroke="#bfe6c0" strokeWidth={10} fill="none" />
      <ellipse cx={960 + k * 120} cy={930} rx={500 + k * 260} ry={70} fill="url(#sh)" />
      <g transform="translate(620 700)">
        <g transform={`rotate(${wave(t, 1) * 1.5})`}>
          <path d="M-10 -210C-30 -270 -20 -320 -50 -370" stroke="#8a6a3c" strokeWidth={22} strokeLinecap="round" fill="none" />
          <path d={leaf(170, 74)} transform={`translate(-44 -356) rotate(${-64 + wave(t, 2) * 5})`} fill="#5fb26a" /><path d={leaf(160, 70)} transform={`translate(-48 -366) rotate(${20 + wave(t, 2, 0.3) * 5})`} fill="#7cc77a" /><path d={leaf(140, 60)} transform={`translate(-44 -350) rotate(${74 + wave(t, 2, 0.6) * 5})`} fill="#4b9c5c" />
          <path d="M150 -190C40 -260 -170 -240 -250 -130C-320 -20 -290 130 -190 190C-110 236 60 232 150 190Z" fill="url(#sk)" />
          {R(13).map((i) => <path key={i} d={`M${-230 + i * 29} ${-90 + ((i * 53) % 220)}q16 ${i % 2 ? 9 : -9} 40 2`} stroke="#8d6234" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" fill="none" />)}
          <path d="M-210 -90C-170 -160 -80 -190 -10 -196" stroke="#fff" strokeOpacity={0.45} strokeWidth={18} strokeLinecap="round" fill="none" />
        </g>
        <ellipse cx={150} rx={46} ry={190} fill="#d8ab72" /><ellipse cx={150} rx={42} ry={180} fill="url(#fl)" /><ellipse cx={150} rx={28} ry={134} fill="none" stroke="#d9d4b4" strokeWidth={5} />
        {R(7).map((i) => { const a = k * (i + 1) * 11.5, X = 150 + k * (i + 1) * 104 , y = -k * Math.sin(((i + 1) / 8) * Math.PI) * 90 + wave(t, 2, i * 0.11) * 7 * k; return (
          <g key={i} transform={`translate(${X} ${y}) rotate(${a})`}>
            <ellipse cx={14} rx={lerp(52, 92, k)} ry={194} fill="#b98a54" /><ellipse cx={4} rx={lerp(52, 92, k)} ry={194} fill="#d8ab72" /><ellipse cx={0} rx={lerp(48, 86, k)} ry={182} fill="url(#fl)" />
            <ellipse rx={lerp(34, 62, k)} ry={140} fill="none" stroke="#d9d4b4" strokeWidth={5} /><ellipse rx={lerp(14, 28, k)} ry={60} fill="none" stroke="#e3dec2" strokeWidth={5} />
            {R(10).map((j) => <path key={j} d={`M0 0L${Math.cos(j * 0.63) * lerp(40, 76, k)} ${Math.sin(j * 0.63) * 165}`} stroke="#e6e1c6" strokeWidth={3} />)}
            <ellipse cx={-22} cy={-90} rx={12} ry={38} fill="#fff" transform="rotate(14 -22 -90)" />
          </g>); })}
      </g>
    </Svg>
  );
};
