import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0217WasabiStream: React.FC = () => {
  const t = useT(), I = (x: number, y: number, z: number) => [1180 + (x - y) * 0.866, 300 + (x + y) * 0.5 - z];
  const q4 = (p: number[][]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const box = (x: number, y: number, w: number, d: number, z0: number, z1: number, c: string[]) => <g><path d={q4([I(x, y, z1), I(x + w, y, z1), I(x + w, y + d, z1), I(x, y + d, z1)])} fill={c[0]} /><path d={q4([I(x, y + d, z1), I(x + w, y + d, z1), I(x + w, y + d, z0), I(x, y + d, z0)])} fill={c[1]} /><path d={q4([I(x + w, y, z1), I(x + w, y + d, z1), I(x + w, y + d, z0), I(x + w, y, z0)])} fill={c[2]} /></g>;
  const Plant = ({x, y, z, ph}: {x: number; y: number; z: number; ph: number}) => { const [a, b] = I(x, y, z); return <g transform={`translate(${a} ${b})`}><ellipse rx={34} ry={17} fill="#1d4b4a" opacity={0.35} /><path d="M-7 4L-6 -16L6 -16L7 4Z" fill="#8fb05a" /><path d="M-7 -4h14M-6 -11h12" stroke="#5f7f38" strokeWidth={2} />{R(6).map((i) => <g key={i} transform={`translate(0 -14) rotate(${(i - 2.5) * 30 + wave(t, 2, ph + i * 0.13) * 5})`}><path d="M0 0V-34" stroke="#a9cf72" strokeWidth={3.5} /><path transform="translate(0 -30)" d="M0 4C-18 12 -30 -4 -22 -20C-16 -30 -6 -34 0 -42C6 -34 16 -30 22 -20C30 -4 18 12 0 4Z" fill={['#3f9d57', '#58b865', '#2f8450'][i % 3]} /><path transform="translate(0 -30)" d="M0 2V-34" stroke="#c5ec9a" strokeWidth={1.8} /></g>)}</g>; };
  const T = R(5).map((i) => ({y: i * 190, z: 340 - i * 85}));
  return (
    <Svg>
      <defs><Lg id="b" c={['#dff1ea', '#b9dfd6', '#8cc7c4']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(6).map((i) => <ellipse key={i} cx={fr(i / 6 + t * (i % 2 ? 1 : -1) * 0 + 0.02) * 1900} cy={130 + i * 46} rx={300 + wave(t, 1, i / 6) * 50} ry={26} fill="#fff" opacity={0.4} />)}
      {box(-60, -60, 720, 60, -150, 400, ['#6fa56c', '#4f6a63', '#3f5a57'])}
      {T.map((q, i) => <g key={i}>
        {box(-60, q.y, 720, 190, -150, q.z, ['#9aa7a4', '#5f7272', '#4b5e62'])}
        {R(9).map((j) => { const [a, b] = I(-60 + j * 80, q.y + 190, q.z - 40); return <path key={j} d={`M${a} ${b}l38 22v26l-38 -22Z`} fill={j % 2 ? '#748886' : '#54686a'} />; })}
        <path d={q4([I(-20, q.y + 8, q.z + 2), I(620, q.y + 8, q.z + 2), I(620, q.y + 182, q.z + 2), I(-20, q.y + 182, q.z + 2)])} fill="#7fd0d2" opacity={0.75} />
        {R(70).map((j) => { const [a, b] = I(-10 + ((j * 97) % 620), q.y + 14 + ((j * 61) % 160), q.z + 2); return <ellipse key={j} cx={a} cy={b} rx={6 + (j % 3) * 2} ry={4} fill={['#d5dedb', '#a9b9b8', '#8a9c9e'][j % 3]} opacity={0.8} />; })}
        {R(11).map((j) => { const u = fr(t * 3 + j * 0.27), x = 10 + j * 56, [a, b] = I(x, q.y + 10 + u * 150, q.z + 3), [c, d] = I(x, q.y + 32 + u * 150, q.z + 3); return <path key={j} d={`M${a} ${b}L${c} ${d}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.9} />; })}
        {R(10).map((j) => { const x0 = 0 + j * 62, h = i < 4 ? 83 : 190, [a, b] = I(x0, q.y + 191, q.z), [c, d] = I(x0 + 42, q.y + 191, q.z); return <g key={j}><path d={`M${a} ${b}L${c} ${d}V${d + h}L${a} ${b + h}Z`} fill="#a5e3e4" opacity={0.75} />{[0.25, 0.7].map((m) => <path key={m} d={`M${lerp(a, c, m)} ${lerp(b, d, m)}v${h}`} stroke="#fff" strokeWidth={4} strokeDasharray="22 30" strokeDashoffset={-t * 52 * (8 + (j % 3)) + j * 13} />)}<ellipse cx={(a + c) / 2} cy={(b + d) / 2 + h} rx={24 + wave(t, 5, j * 0.3) * 4} ry={9} fill="#fff" opacity={0.8} /></g>; })}
        {R(14).map((j) => <Plant key={j} x={30 + (j % 7) * 90 + (j > 6 ? 40 : 0)} y={q.y + (j > 6 ? 130 : 55)} z={q.z + 4} ph={j * 0.11 + i * 0.2} />)}
      </g>)}
      <g>{box(470, -50, 150, 44, 400, 500, ['#9c6b44', '#b98354', '#7f5334'])}<path d={q4([I(450, 10, 490), I(640, 10, 490), I(640, -28, 560), I(450, -28, 560)])} fill="#41525c" /><path d={q4([I(640, 10, 490), I(640, -66, 490), I(640, -28, 560)])} fill="#2f3d47" /></g>
      {R(5).map((i) => { const [a, b] = I(-30 + i * 95, -35, 400); return <g key={i} transform={`translate(${a} ${b})`}><path d="M0 -150L44 -50H-44ZM0 -110L54 0H-54Z" fill={i % 2 ? '#2f7a5c' : '#3d8f67'} /><path d="M0 -150L44 -50H0ZM0 -110L54 0H0Z" fill="#1f5f4a" /></g>; })}
    </Svg>
  );
};
