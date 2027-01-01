import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

const Bulb: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string[]}> = ({x, y, s, t, ph, c}) => {
  const spin = t * 2 + ph;
  return (
    <g transform={`translate(${x} ${y + wave(t, 2, ph) * 22}) rotate(${wave(t, 1, ph) * 5}) scale(${s})`}>
      <path d="M-70 90L-260 620L260 620L70 90Z" fill="url(#beam)" opacity={0.75 + wave(t, 3, ph) * 0.2} />
      {R(9).map((i) => {
        const a = (i / 9 + spin) * TAU, d = Math.sin(a), X = Math.cos(a) * 92;
        return {d, el: (
          <g key={i} transform={`translate(${X} ${-62 + d * 16}) rotate(${Math.cos(a) * 52})`}>
            <path d="M-5 0C-8 -60 -6 -90 -4 -130L4 -130C6 -90 8 -60 5 0Z" fill={c[2]} />
            <path transform="translate(0 -110)" d="M0 10C40 0 62 -40 48 -92C36 -128 12 -142 0 -150C-12 -142 -36 -128 -48 -92C-62 -40 -40 0 0 10Z" fill={d > 0 ? '#58b368' : '#2f7d55'} />
            <path transform="translate(0 -110)" d="M0 0V-140M0 -30L34 -62M0 -30L-34 -62M0 -68L30 -98M0 -68L-30 -98" stroke={c[2]} strokeWidth={4} fill="none" />
          </g>)};
      }).sort((a, b) => a.d - b.d).slice(0, 5).map((o) => o.el)}
      <path d="M-170 10C-170 -56 -96 -92 0 -92C96 -92 170 -56 170 10C170 82 92 118 0 118C-92 118 -170 82 -170 10Z" fill={c[0]} />
      <path d="M-170 10C-170 82 -92 118 0 118C92 118 170 82 170 10C150 54 90 78 0 78C-90 78 -150 54 -170 10Z" fill={c[1]} />
      <path d="M-130 -30C-100 -66 -50 -78 0 -80" stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" fill="none" />
      {R(10).map((i) => { const a = (i / 10 + spin) * TAU, d = Math.sin(a); return d > -0.1 ? <ellipse key={i} cx={Math.cos(a) * 150} cy={14 + d * 34} rx={Math.max(2, 17 * d + 3)} ry={9} fill={c[3]} /> : null; })}
      {R(9).map((i) => { const a = (i / 9 + spin) * TAU, d = Math.sin(a), X = Math.cos(a) * 92; return d > 0.1 ? (
        <g key={i} transform={`translate(${X} ${-62 + d * 16}) rotate(${Math.cos(a) * 62})`}>
          <path d="M-5 0C-8 -40 -6 -60 -4 -84L4 -84C6 -60 8 -40 5 0Z" fill={c[2]} />
          <path transform="translate(0 -74) scale(.8)" d="M0 10C40 0 62 -40 48 -92C36 -128 12 -142 0 -150C-12 -142 -36 -128 -48 -92C-62 -40 -40 0 0 10Z" fill="#7bd17c" />
          <path transform="translate(0 -74) scale(.8)" d="M0 0V-136M0 -30L34 -62M0 -30L-34 -62M0 -68L30 -98M0 -68L-30 -98" stroke={c[2]} strokeWidth={5} fill="none" />
        </g>) : null; })}
    </g>
  );
};
export const G0201Kohlrabi: React.FC = () => {
  const t = useT(), r = mulberry32(5);
  return (
    <Svg>
      <defs><Lg id="sky" c={['#141238', '#2c1f5e', '#6b3a7d', '#e77f6f']} /><Lg id="beam" c={['#f6ffb0', '#f6ffb0']} o={[0.55, 0]} /></defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {R(90).map((i) => <circle key={i} cx={r() * W} cy={r() * 640} r={1 + r() * 2.6} fill="#fff" opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), r())} />)}
      <circle cx={360} cy={230} r={96} fill="#ffe9b8" /><circle cx={400} cy={206} r={92} fill="#201a4c" />
      <path d="M0 820C300 740 620 790 900 800C1280 812 1560 720 1920 770V1080H0Z" fill="#3b2560" />
      <path d="M0 900C400 850 900 880 1920 860V1080H0Z" fill="#1d1740" />
      {R(4).map((j) => <g key={j}>{R(17 - j * 2).map((i) => <g key={i} transform={`translate(${i * (122 + j * 18) - 20 + (j % 2) * 60} ${905 + j * 46}) scale(${0.6 + j * 0.2}) rotate(${wave(t, 2, i * 0.13 + j * 0.3) * 4})`}><path d="M0 0C-34 -10 -46 -40 -40 -62C-20 -52 -6 -34 0 0C6 -34 20 -52 40 -62C46 -40 34 -10 0 0ZM0 0C-12 -30 -12 -56 0 -80C12 -56 12 -30 0 0Z" fill={['#2d5a5c', '#33705d', '#3f8b60', '#58a765'][j]} /></g>)}</g>)}
      <Bulb x={1330} y={430} s={1.25} t={t} ph={0} c={['#a45ad0', '#6f349c', '#d79af0', '#f6ffb0']} />
      <Bulb x={800} y={600} s={0.68} t={t} ph={0.35} c={['#a9d86c', '#6ea548', '#e0f5b2', '#ff9b7a']} />
      <Bulb x={1730} y={250} s={0.42} t={t} ph={0.62} c={['#c8e38c', '#82b552', '#edf9c9', '#ff9b7a']} />
    </Svg>
  );
};
