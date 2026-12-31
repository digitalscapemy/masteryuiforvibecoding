import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Kawaii: lembu, unta, kerbau dan kambing muncul bergilir di belakang pagar kayu, telinga bergoyang, kelip mata. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const st = {stroke: '#4a2f3a', strokeWidth: 9, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const ease = (u: number) => u < 0 ? 0 : u > 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 5.2);
const smooth = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };
export const K087FencePeek: React.FC = () => {
  const t = useT();
  // turun sekejap seorang demi seorang, kemudian muncul semula
  const up = (i: number) => { const u = (t - 0.1 - i * 0.22 + 1) % 1; return u < 0.05 ? 1 - smooth(u / 0.05) : u < 0.1 ? 0 : ease((u - 0.1) / 0.12); };
  const eyes = (x: number, y: number, p: number, r = 21) => { const b = 1 - 0.93 * Math.max(pulse(t, p, 0.012), pulse(t, (p + 0.4) % 1, 0.012)), lx = wave(t, 1, p) * 5; return [-1, 1].map((s) => <g key={s} transform={`translate(${s * x} ${y}) scale(1 ${b.toFixed(3)})`}><ellipse rx={r} ry={r * 1.16} fill="#3a2230" /><circle cx={-6 + lx} cy={-9} r={r * 0.4} fill="#fff" /><circle cx={7 + lx} cy={8} r={r * 0.2} fill="#fff" /></g>); };
  const blush = (x: number, y: number) => [-1, 1].map((s) => <ellipse key={s} cx={s * x} cy={y} rx={25} ry={15} fill="#ff8fa8" opacity={0.75} />);
  const ear = (s: number, x: number, y: number, c: string, i: number, d = 1) => <g transform={`translate(${s * x} ${y}) scale(${s} 1) rotate(${14 * d + wave(t, 3, i * 0.21) * 9})`}><path d="M0 -20C44 -50 104 -44 122 -10C104 30 40 34 0 18Z" fill={c} {...st} /><path d="M24 -8C52 -24 84 -22 98 -8C80 10 48 14 24 6Z" fill="#ffb3c4" /></g>;
  const A = [
    <g key="cow">{[-1, 1].map((s) => <path key={s} d={`M${s * 70} -158C${s * 82} -214 ${s * 122} -222 ${s * 128} -250C${s * 156} -204 ${s * 132} -150 ${s * 104} -132Z`} fill="#ffe3a6" {...st} />)}{ear(-1, 138, -94, '#5a4048', 0)}{ear(1, 138, -94, '#fff', 0)}<path d="M-150 -40C-150 -150 -70 -182 0 -182C70 -182 150 -150 150 -40V240H-150Z" fill="#fff" {...st} /><path d="M-146 -60C-140 -150 -80 -178 -30 -180C-20 -120 -36 -50 -76 -10C-110 6 -142 -20 -146 -60Z" fill="#5a4048" /><ellipse cy={62} rx={106} ry={68} fill="#ffb3c4" {...st} />{[-1, 1].map((s) => <ellipse key={s} cx={s * 40} cy={48} rx={12} ry={16} fill="#c9657f" />)}<path d="M-28 86Q0 110 28 86" fill="none" {...st} strokeWidth={7} />{eyes(74, -38, 0.05)}</g>,
    <g key="camel">{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 92} -196) rotate(${s * (24 + wave(t, 3, 0.2) * 8)})`}><path d="M-26 20C-34 -30 -20 -64 0 -76C20 -64 34 -30 26 20Z" fill="#eebf7a" {...st} /><path d="M-9 6C-12 -20 -6 -40 0 -48C6 -40 12 -20 9 6Z" fill="#ffb3c4" /></g>)}<path d="M-124 -80C-124 -180 -60 -216 0 -216C60 -216 124 -180 124 -80C124 -20 100 0 100 50V260H-100V50C-100 0 -124 -20 -124 -80Z" fill="#f7cf8e" {...st} /><path d="M-60 -200C-52 -250 -30 -236 -18 -262C-2 -240 10 -268 24 -240C44 -254 56 -226 60 -200C30 -184 -30 -184 -60 -200Z" fill="#c98a4a" {...st} /><ellipse cy={36} rx={96} ry={62} fill="#ffe8c2" {...st} />{[-1, 1].map((s) => <path key={s} d={`M${s * 22} 14Q${s * 38} 4 ${s * 48} 16`} fill="none" {...st} strokeWidth={8} />)}<path d="M-50 54Q-22 74 0 52Q22 74 50 54" fill="none" {...st} strokeWidth={7} />{eyes(66, -78, 0.3)}{[-1, 1].map((s) => <path key={s} d={`M${s * 52} -106l${s * 6} -14M${s * 68} -110l${s * 9} -13M${s * 82} -104l${s * 13} -10`} fill="none" {...st} strokeWidth={6} />)}</g>,
    <g key="buf">{[-1, 1].map((s) => <path key={s} d={`M${s * 64} -160C${s * 130} -170 ${s * 200} -190 ${s * 208} -268C${s * 246} -190 ${s * 210} -110 ${s * 110} -112Z`} fill="#d9c7b8" {...st} />)}{ear(-1, 142, -70, '#6f6b86', 2, 1.6)}{ear(1, 142, -70, '#6f6b86', 2, 1.6)}<path d="M-156 -30C-156 -140 -80 -170 0 -170C80 -170 156 -140 156 -30V250H-156Z" fill="#8682a0" {...st} /><path d="M-44 -166C-40 -196 -14 -186 0 -206C14 -186 40 -196 44 -166C24 -144 -24 -144 -44 -166Z" fill="#5d5974" {...st} /><ellipse cy={66} rx={112} ry={70} fill="#b9b4cc" {...st} />{[-1, 1].map((s) => <ellipse key={s} cx={s * 42} cy={50} rx={13} ry={17} fill="#5d5974" />)}<path d="M-26 92Q0 112 26 92" fill="none" {...st} strokeWidth={7} />{eyes(78, -32, 0.55)}</g>,
    <g key="goat">{[-1, 1].map((s) => <path key={s} d={`M${s * 34} -164C${s * 40} -230 ${s * 74} -262 ${s * 116} -262C${s * 98} -230 ${s * 88} -190 ${s * 82} -146Z`} fill="#c9a37a" {...st} />)}{ear(-1, 116, -84, '#fff', 3, 2.2)}{ear(1, 116, -84, '#fff', 3, 2.2)}<path d="M-126 -50C-126 -148 -60 -178 0 -178C60 -178 126 -148 126 -50C126 10 96 20 90 80V260H-90V80C-96 20 -126 10 -126 -50Z" fill="#fffaf0" {...st} /><path d="M-30 -176C-20 -120 -22 -60 0 -20C22 -60 20 -120 30 -176Z" fill="#e8b98a" /><ellipse cy={44} rx={72} ry={52} fill="#ffe3cf" {...st} /><path d="M-18 24H18L0 42ZM0 42V58M-26 66Q0 78 26 66" fill="#ff8fa8" {...st} strokeWidth={7} /><path d={`M-26 92C-20 130 ${-6 + wave(t, 3) * 9} 150 ${wave(t, 3) * 16} 164C${10 + wave(t, 3) * 8} 146 22 126 26 92Z`} fill="#fff" {...st} />{eyes(66, -46, 0.8)}</g>,
  ];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0f7" /><stop offset=".75" stopColor="#d9f4ff" /></linearGradient><clipPath id="ab"><rect width={W} height={848} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sk)" /><g transform={`translate(1660 190) rotate(${t * 30})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-15 -118L0 -166L15 -118Z" fill="#ffd45c" />)}<circle r={100} fill="#ffe27a" /></g>
        {[0, 1, 2, 3].map((i) => { const x = ((i * 0.27 + t) % 1) * 2500 - 290; return <g key={i} transform={`translate(${f1(x)} ${120 + (i % 2) * 130 + i * 20}) scale(${0.9 + (i % 3) * 0.18})`}><path d="M-150 40C-196 40 -190 -20 -140 -18C-136 -70 -60 -84 -34 -44C-6 -86 76 -74 80 -22C136 -34 160 40 104 40Z" fill="#fff" /></g>; })}
        <path d="M0 720C260 560 520 560 780 690C1040 560 1380 540 1920 700V1080H0Z" fill="#a8e06c" /><path d="M0 800C400 690 700 720 1000 780C1300 700 1600 700 1920 790V1080H0Z" fill="#86cf52" />
        {[[210, 690], [1770, 650], [1010, 700]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-9} y={0} width={18} height={70} fill="#a06a42" /><circle cx={wave(t, 2, i * 0.2) * 5} cy={-34} r={66} fill="#5fb84a" /><circle cx={-20 + wave(t, 2, i * 0.2) * 6} cy={-54} r={30} fill="#7fd063" /></g>)}
        {/* haiwan */}
        <g clipPath="url(#ab)">{[290, 740, 1190, 1630].map((x, i) => { const u = up(i), q = 1 - u; return <g key={i} transform={`translate(${x} ${f1(700 - [0, 20, 0, 6][i] + q * 460 + wave(t, 4, i * 0.27) * 6)}) rotate(${f1(wave(t, 2, i * 0.23) * 3.4)} 0 200) scale(${(1.12 - 0.07 * (u - 1)).toFixed(3)} ${(1.12 + 0.12 * (u - 1)).toFixed(3)})`}>{A[i]}{blush([116, 92, 122, 98][i], [4, -36, 14, -6][i])}</g>; })}</g>
        {/* pagar */}
        {[812, 948].map((y, k) => <g key={y}><rect x={-30} y={y} width={1980} height={58} fill={k ? '#c98a52' : '#d99a60'} {...st} /><path d={`M-20 ${y + 14}H1940`} stroke="#f2c48f" strokeWidth={8} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${60 + i * 220} ${y + 34}q50 -8 110 2`} stroke="#a86c3a" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}
        {Array.from({length: 9}, (_, i) => { const x = 65 + i * 224; return <g key={i}><path d={`M${x - 42} 1100V790L${x} 744L${x + 42} 790V1100Z`} fill={i % 2 ? '#f2bd84' : '#eab074'} {...st} /><path d={`M${x - 22} 820V1060M${x + 14} 860q12 60 0 130`} stroke="#c98a52" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={x + 4} cy={841} r={7} fill="#8a5a34" /><circle cx={x + 4} cy={977} r={7} fill="#8a5a34" /></g>; })}
        {/* rumput + bunga depan */}
        {Array.from({length: 62}, (_, i) => { const x = i * 32, h = 46 + ((i * 37) % 40), s = wave(t, 2, -i * 0.05) * 9; return <path key={i} d={`M${x - 15} 1090Q${x - 4 + s * 0.3} ${1090 - h * 0.6} ${f1(x + s)} ${1080 - h}Q${x + 10} ${1090 - h * 0.5} ${x + 15} 1090Z`} fill={['#5fb84a', '#78c954', '#4aa540'][i % 3]} />; })}
        {[[170, 1010], [530, 1030], [850, 1000], [1300, 1026], [1500, 1004], [1850, 1022]].map(([x, y], i) => <g key={i} transform={`translate(${x + wave(t, 2, -x / 640) * 8} ${y}) rotate(${wave(t, 2, i * 0.2) * 14})`}><path d="M0 0V80" stroke="#3f9438" strokeWidth={7} />{Array.from({length: 5}, (_, k) => <circle key={k} cx={Math.cos((k / 5) * TAU) * 17} cy={Math.sin((k / 5) * TAU) * 17} r={14} fill={['#fff', '#ff8fa8', '#ffd45c'][i % 3]} />)}<circle r={11} fill={i % 3 === 2 ? '#ff8a3c' : '#ffc93c'} /></g>)}
        {/* rama-rama */}
        {(() => { const a = t * TAU, x = 960 + Math.sin(a) * 620, y = 330 + Math.sin(a * 2) * 90, f = Math.abs(wave(t, 24)) * 0.8 + 0.2; return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.cos(a) * 20)}) scale(1.3)`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${(s * f).toFixed(3)} 1)`}><path d="M0 0C16 -46 62 -46 60 -12C58 8 24 12 0 2ZM0 2C20 8 46 20 38 40C26 54 6 30 0 6Z" fill="#ff9fc0" {...st} strokeWidth={5} /></g>)}<path d="M0 -14V20" {...st} strokeWidth={8} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
