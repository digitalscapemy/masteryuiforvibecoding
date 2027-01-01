import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0212DaikonGiant: React.FC = () => {
  const t = useT(), k = hold(t, 0.08, 0.42, 0.6, 0.92), Y = lerp(330, 0, k), sh = pulse(t, 0.14, 0.05) * Math.sin(t * TAU * 60) * 7;
  const wv = (y: number, ph: number, amp: number) => `M-240 ${y}` + R(11).map((i) => `q60 ${-amp} 120 0t120 0`).join('') + 'V1080H-240Z';
  return (
    <Svg>
      <defs><Lg id="s" c={['#21476f', '#9cc0c4', '#f3dfb6', '#f0b287']} /><Lg id="d" c={['#dfe5d2', '#ffffff', '#fdfaf0', '#c9d0c6']} h /><Lg id="m" c={['#3b4a68', '#7f8ea0']} /><Lg id="dg" c={['#8fb25a', '#8fb25a']} o={[0.95, 0]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={330} r={118} fill="#d8452e" />
      {R(5).map((i) => { const q = fr(t + i / 5); return <ellipse key={i} cx={790 + q * 260 + Math.sin(q * 6) * 24} cy={356 - q * 300} rx={34 + q * 120} ry={24 + q * 56} fill="#f6ead0" stroke="#3b4a68" strokeWidth={3} opacity={Math.sin(q * Math.PI) * 0.9} />; })}
      <path d="M360 740C560 640 680 440 740 360C770 372 800 372 836 356C900 450 1040 640 1260 740Z" fill="url(#m)" stroke="#1f2c47" strokeWidth={5} /><path d="M740 360C770 372 800 372 836 356L872 420L836 404L812 452L782 410L744 470L716 396Z" fill="#fff8e6" stroke="#1f2c47" strokeWidth={3} />
      {R(3).map((j) => <g key={j} transform={`translate(${(j % 2 ? -1 : 1) * fr(t * (j + 1)) * 240} ${wave(t, 2, j * 0.3) * 5})`}><path d={wv(700 + j * 40, 0, 34)} fill={['#8fb7bd', '#4a7f9c', '#234f7d'][j]} stroke="#f6ead0" strokeWidth={6} /><path d={wv(716 + j * 40, 0, 30).replace('V1080H-240Z', '')} stroke="#f6ead0" strokeWidth={2.5} strokeOpacity={0.6} fill="none" /></g>)}
      <g transform={`translate(${1310 + sh} ${Y})`}>
        {R(13).map((i) => { const a = (i - 6) * 12.5; return <g key={i} transform={`translate(${(i - 6) * 7} 330) rotate(${a + wave(t, 2, i * 0.09) * 5 * (0.4 + k)})`}><path d={`M-7 0C-12 -120 -6 -220 0 -330C6 -220 12 -120 7 0Z`} fill="#b9d08a" stroke="#1f3b2b" strokeWidth={3} />{R(8).map((j) => [-1, 1].map((s) => <path key={`${j}${s}`} d={leaf(70 - Math.abs(j - 4) * 7, 20)} transform={`translate(0 ${-90 - j * 30}) rotate(${s * 58})`} fill={i % 2 ? '#3f8157' : '#2c6a4b'} stroke="#1f3b2b" strokeWidth={2.5} />))}<path d={leaf(80, 26)} transform="translate(0 -310)" fill="#3f8157" stroke="#1f3b2b" strokeWidth={2.5} /></g>; })}
        <path d="M-205 470C-216 380 -140 330 0 326C140 330 216 380 205 470C206 640 190 800 140 940C90 1060 30 1110 10 1180C-20 1110 -90 1060 -140 940C-190 800 -206 640 -205 470Z" fill="url(#d)" stroke="#1f2c47" strokeWidth={5} /><path d="M-205 470C-216 380 -140 330 0 326C140 330 216 380 205 470L204 560H-204Z" fill="url(#dg)" />
        {R(9).map((i) => <path key={i} d={`M${(i % 2 ? 60 : -170) + (i * 23) % 60} ${480 + i * 44}q40 14 ${70 + (i * 17) % 40} 2`} stroke="#8e9a98" strokeWidth={4} strokeLinecap="round" fill="none" />)}
      </g>
      <path d="M900 860C1040 800 1180 790 1310 806C1460 790 1680 800 1920 850V1080H780C800 980 840 900 900 860Z" fill="#6e4632" stroke="#2c1a1a" strokeWidth={5} /><path d="M1060 830C1160 770 1230 800 1310 812C1400 800 1480 770 1570 826C1480 850 1150 852 1060 830Z" fill="#8f5d3d" stroke="#2c1a1a" strokeWidth={4} />
      {R(30).map((i) => <path key={i} d={`M${860 + ((i * 173) % 1040)} ${890 + ((i * 67) % 170)}q30 -12 60 0`} stroke="#2c1a1a" strokeWidth={3.5} fill="none" opacity={0.6} />)}
      {[-1, 1].map((s) => R(5).map((i) => { const q = Math.min(1, fr(t - 0.1) / 0.34); return <circle key={`${s}${i}`} cx={1310 + s * (190 + i * 22 + q * 90)} cy={800 - Math.sin(q * Math.PI) * (70 + i * 26)} r={(9 + i * 2) * (q < 1 ? 1 : 0)} fill="#6e4632" stroke="#2c1a1a" strokeWidth={3} />; }))}
      {[1020, 1640, 1800].map((x, i) => <g key={x} transform={`translate(${x} ${860 + (i % 2) * 24})`}>{R(7).map((j) => <path key={j} d={leaf(100, 18)} transform={`rotate(${(j - 3) * 22 + wave(t, 2, j * 0.1 + i) * 4})`} fill={j % 2 ? '#3f8157' : '#5b9a63'} stroke="#1f3b2b" strokeWidth={3} />)}</g>)}
    </Svg>
  );
};
