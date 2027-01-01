import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0278JojobaDesert: React.FC = () => {
  const t = useT(), p = fr(t * 2), sw = ss(0, 0.6, p), fa = p > 0.6 ? (p - 0.6) / 0.4 : 0;
  const Lf = ({x, y, a, s, c}: {x: number; y: number; a: number; s: number; c: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0C-44 -20 -54 -90 0 -140C54 -90 44 -20 0 0Z" fill={`url(#l${c})`} /><path d="M0 0V-124" stroke="#eef3dc" strokeWidth={4} opacity={0.7} /></g>;
  return (
    <Svg>
      <defs><Lg id="s" c={['#f9dfb6', '#fbeccb', '#f4c894']} /><Lg id="d1" c={['#eebd86', '#d99a62']} /><Lg id="d2" c={['#e2a46c', '#bd7a4a']} /><Lg id="l0" c={['#b6c8a0', '#7d9a78']} /><Lg id="l1" c={['#93ae88', '#5b7c64']} /><Rg id="nu" c={['#d98a54', '#8f4a28', '#4d2414']} x={0.38} y={0.3} r={0.8} /><Rg id="dr" c={['#fff6c9', '#ffc93c', '#d98a14']} x={0.36} y={0.36} r={0.75} /><Rg id="su" c={['#fff9e8', '#fff3d2']} o={[1, 0]} /></defs><rect width={W} height={H} fill="url(#s)" />
      <circle cx={1180} cy={330} r={520} fill="url(#su)" /><circle cx={1180} cy={330} r={120} fill="#fffaf0" />
      <path d="M0 760C300 640 620 660 900 740S1500 820 1920 690V1080H0Z" fill="url(#d1)" /><path d="M0 760C300 640 620 660 900 740C640 740 380 800 200 1080H0Z" fill="#f6d2a0" opacity={0.6} /><path d="M0 930C500 830 1000 960 1920 860V1080H0Z" fill="url(#d2)" />{R(9).map((i) => <path key={i} d={`M${-100 + wave(t, 1) * 20} ${900 + i * 22}C400 ${850 + i * 24} 900 ${940 + i * 18} 1500 ${900 + i * 22}`} stroke="#fff0cf" strokeOpacity={0.2} strokeWidth={4} fill="none" />)}
      {R(4).map((i) => <g key={i} transform={`translate(${[160, 420, 700, 560][i]} ${[790, 735, 760, 880][i]}) scale(${[0.5, 0.34, 0.3, 0.6][i]})`}>{R(9).map((j) => <ellipse key={j} cx={(j - 4) * 26} cy={-34 - (4 - Math.abs(j - 4)) * 9} rx={46} ry={40 + (4 - Math.abs(j - 4)) * 11} fill={j % 2 ? '#7d9a78' : '#5b7c64'} />)}<ellipse cy={6} rx={150} ry={14} fill="#a8683c" opacity={0.35} /></g>)}
      <g transform={`rotate(${wave(t, 1) * 0.8} 1920 100)`}>
        <path d={sm([[1940, 90], [1760, 200], [1600, 270], [1440, 320], [1290, 340]])} stroke="#8a6a50" strokeWidth={22} strokeLinecap="round" fill="none" /><path d={sm([[1690, 236], [1640, 380], [1620, 480]])} stroke="#8a6a50" strokeWidth={13} strokeLinecap="round" fill="none" />
        {[[1840, 150, -30, 1.4, 1], [1830, 160, 140, 1.3, 0], [1730, 216, -14, 1.5, 0], [1716, 226, 158, 1.2, 1], [1600, 270, -24, 1.5, 1], [1590, 276, 150, 1.0, 0], [1480, 310, -6, 1.45, 0], [1380, 334, -36, 1.35, 1], [1290, 340, -78, 1.25, 0], [1300, 344, -120, 1.1, 1], [1650, 360, 82, 1.1, 0], [1644, 380, -84, 1.05, 1]].map(([x, y, a, s, c], i) => <Lf key={i} x={x} y={y} a={a + wave(t, 1, i * 0.11) * 4} s={s} c={c} />)}
        {[[1450, 326, 1.2], [1620, 480, 1.0]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V34" stroke="#8a6a50" strokeWidth={9} /><path d="M0 26C-54 30 -62 100 -36 140C-20 160 20 160 36 140C62 100 54 30 0 26Z" fill="url(#nu)" /><path d="M0 22C-46 24 -52 62 -48 78L-26 60L-8 82L8 60L28 80L48 70C50 54 40 24 0 22Z" fill="#a9bd8c" /><ellipse cx={-22} cy={100} rx={7} ry={22} fill="#fff" opacity={0.5} transform="rotate(10 -22 100)" /></g>)}
        <g transform="translate(1450 508)"><path d={`M-16 -6C-16 ${14 * sw} ${-34 * sw} ${30 * sw} ${-34 * sw} ${62 * sw}A${34 * sw} ${34 * sw} 0 0 0 ${34 * sw} ${62 * sw}C${34 * sw} ${30 * sw} 16 ${14 * sw} 16 -6Z`} fill="url(#dr)" opacity={fa > 0 ? 0 : 1} /><ellipse cx={-10 * sw} cy={56 * sw} rx={6 * sw} ry={15 * sw} fill="#fff" opacity={fa > 0 ? 0 : 0.85} /></g>
      </g>
      {fa > 0 ? <g transform={`translate(1450 ${512 + fa * fa * 420})`}><path d="M0 -26C6 10 34 30 34 62A34 34 0 0 1 -34 62C-34 30 -6 10 0 -26Z" fill="url(#dr)" /><ellipse cx={-10} cy={56} rx={6} ry={15} fill="#fff" opacity={0.85} /></g> : null}
      <ellipse cx={1450} cy={986} rx={150} ry={26} fill="#e9a91f" /><ellipse cx={1450} cy={980} rx={140} ry={21} fill="#ffcf52" /><path d="M1350 976C1380 966 1420 962 1450 962" stroke="#fff6d2" strokeWidth={6} strokeLinecap="round" fill="none" />{[0, 0.5].map((o) => { const q = fr(p + o * 0.3); return <ellipse key={o} cx={1450} cy={980} rx={20 + q * 116} ry={4 + q * 16} fill="none" stroke="#fff6d2" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}
    </Svg>
  );
};
