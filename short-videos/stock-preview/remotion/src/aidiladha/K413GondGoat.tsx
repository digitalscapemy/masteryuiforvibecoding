import React from 'react';
import {f1, H, Lg, mulberry32, pol, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Gaya Gond: kambing besar diisi barisan sengkang yang mengalir; pokok berdahan spiral dengan daun titik; matahari bergigi. */
const BODY = 'M-250 40C-262 -40 -200 -84 -110 -78C-30 -74 40 -92 92 -96C120 -140 138 -190 176 -232C196 -254 236 -254 262 -232L322 -196C338 -184 332 -164 312 -162C286 -158 262 -160 246 -140C232 -100 222 -40 190 8C170 36 160 52 150 70L-216 76C-236 70 -246 58 -250 40Z';
const LEG = (x: number, k: number) => `M${x - 24} 50L${x + 24} 50L${x + 12 + k} 150L${x + 16 + k} 246H${x - 14 + k}L${x - 12 + k} 150Z`;
/** titik pada dahan b, jarak k (0..7), s = ayunan */
const br = (b: number, k: number, s: number) => pol(20 + k * 66, -2.9 + b * 0.4 + s * k * 0.4 + 0.12 * Math.sin(k * 0.9 + b));
export const K413GondGoat: React.FC = () => {
  const t = useT(), r = mulberry32(21), hd = 1.6 * wave(t, 1);
  const flow = (n: number, c: string, dy: number, k: number) => times(n, (i) => <path key={i} d={`M-290 ${-250 + i * 17 + dy}C-150 ${-330 + i * 20 + dy} 60 ${-290 + i * 18 + dy} 360 ${-420 + i * 23 + dy}`} stroke={c} strokeWidth={5.4} strokeDasharray="13 10" strokeDashoffset={f1((i % 2 ? 1 : -1) * t * 23 * k)} fill="none" strokeLinecap="round" />);
  const leafs = times(64, (i) => { const b = i % 8, k = Math.floor(i / 8) / 8, a = -2.9 + b * 0.4, q = 1.6 + k * 6; const [x, y] = br(b, q, 0.03 * wave(t, 1, b * 0.13)); return {x, y, a: a + (i % 2 ? 0.7 : -0.7), s: 0.7 + r() * 0.5, c: ['#f2b632', '#ef6a8b', '#59b86b', '#f6efdc'][Math.floor(r() * 4)], ph: r()}; });
  return (
    <Svg bg="#0f3b32">
      <defs>
        <Lg id="bg" x2={1} s={[[0, '#135045'], [0.6, '#0f3b32'], [1, '#092822']]} />
        <clipPath id="gb"><path d={BODY} />{[[-206, -8], [-150, 6], [84, -4], [136, 8]].map(([x, k]) => <path key={x} d={LEG(x, k)} />)}</clipPath>
        <Lg id="gc" x2={1} y2={0.4} s={[[0, '#e2481f'], [1, '#f08a24']]} />
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <path d={times(420, () => { const x = r() * W, y = r() * H; return `M${f1(x)} ${f1(y)}h.1`; }).join('')} stroke="#3f8271" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      {/* matahari */}
      <g transform={`translate(420 330) rotate(${f1((t * 360) / 12)})`}>{times(24, (i) => <path key={i} transform={`rotate(${i * 15})`} d="M-13 -150L0 -196L13 -150Z" fill={i % 2 ? '#f2b632' : '#ef6a8b'} />)}</g>
      <circle cx={420} cy={330} r={142} fill="#f2b632" />
      {times(5, (k) => <circle key={k} cx={420} cy={330} r={122 - k * 24} fill="none" stroke={k % 2 ? '#fff3cf' : '#d2571e'} strokeWidth={7} strokeDasharray={`${(TAU * (122 - k * 24)) / (40 - k * 7) / 2}`} strokeDashoffset={(k % 2 ? 1 : -1) * t * 2 * (TAU * (122 - k * 24)) / (40 - k * 7)} />)}
      {/* pokok belakang */}
      <g transform="translate(1330 620)">
        <path d="M-40 330C-20 200 -34 90 -16 -40L22 -40C14 90 24 200 58 330Z" fill="#7a3b22" />
        {times(8, (b) => { const s = 0.03 * wave(t, 1, b * 0.13), p = times(15, (k) => br(b, k / 2, s)); return <path key={b} d={'M0 -10' + p.map((q) => `L${f1(q[0])} ${f1(q[1])}`).join('')} stroke="#7a3b22" strokeWidth={15 - b % 3} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
        <path d="M0 310V-30" stroke="#e9a062" strokeWidth={6} strokeDasharray="3 15" strokeDashoffset={f1(-t * 54)} strokeLinecap="round" /><path d="M-22 310C-8 200 -20 90 -6 -20M26 310C12 200 14 90 10 -20" stroke="#e9a062" strokeWidth={5} strokeDasharray="3 15" strokeDashoffset={f1(t * 54)} strokeLinecap="round" fill="none" />
        {leafs.map((l, i) => <g key={i} transform={`translate(${f1(l.x)} ${f1(l.y)}) rotate(${f1((l.a * 180) / Math.PI + 90 + 16 * wave(t, 2, l.ph))}) scale(${f1(l.s)})`}><path d="M0 6C-26 -10 -24 -44 0 -64C24 -44 26 -10 0 6Z" fill={l.c} /><path d="M0 -4V-52M-10 -14V-36M10 -14V-36" stroke="#0f3b32" strokeWidth={4} strokeDasharray="5 6" strokeLinecap="round" /></g>)}
      </g>
      <path d={`M0 ${H}V930C300 890 620 936 960 912S1640 900 ${W} 934V${H}Z`} fill="#d2571e" />
      {times(6, (k) => <path key={k} d={`M-20 ${956 + k * 22}C300 ${916 + k * 22} 620 ${962 + k * 22} 960 ${938 + k * 22}S1640 ${926 + k * 22} 1940 ${960 + k * 22}`} stroke={k % 2 ? '#f6c98a' : '#8f2f12'} strokeWidth={6} strokeDasharray="12 14" strokeDashoffset={f1((k % 2 ? 1 : -1) * t * 104)} fill="none" strokeLinecap="round" />)}
      {/* kambing */}
      <ellipse cx={1040} cy={954} rx={290} ry={20} fill="#5a1a08" opacity={0.45} />
      <g transform="translate(1080 690) scale(1.06)">
        <path d="M-250 10C-300 -6 -318 -44 -306 -84C-286 -66 -262 -56 -238 -54Z" fill="#f08a24" />
        <g transform={`rotate(${f1(hd)} 120 -90)`}>
          <path d="M196 -238C160 -330 90 -372 6 -352C80 -346 128 -300 160 -222Z" fill="#f6efdc" /><path d="M222 -246C206 -350 134 -412 42 -404C120 -384 168 -330 190 -240Z" fill="#f2b632" />
          {times(9, (i) => <path key={i} d={`M${182 - i * 17} ${-262 - Math.sin(i / 3.4) * 78}l-15 12`} stroke="#0f3b32" strokeWidth={5} strokeLinecap="round" />)}
          <g clipPath="url(#gb)"><path d={BODY} fill="url(#gc)" /></g>
        </g>
        <g clipPath="url(#gb)"><rect x={-300} y={-300} width={700} height={600} fill="url(#gc)" />{flow(30, '#fff3cf', 0, 4)}{flow(30, '#7c1d10', 8.5, 6)}</g>
        <path d={BODY} fill="none" stroke="#fff3cf" strokeWidth={7} strokeLinejoin="round" />{[[-206, -8], [-150, 6], [84, -4], [136, 8]].map(([x, k]) => <path key={x} d={`M${x - 14 + k} 236h30l4 18h-36z`} fill="#1c0f0a" />)}
        <path d="M150 -214C110 -222 84 -200 80 -170C112 -166 142 -176 160 -196Z" fill="#ef6a8b" stroke="#fff3cf" strokeWidth={5} />
        <circle cx={246} cy={-206} r={15} fill="#fff3cf" /><circle cx={249} cy={-205} r={8} fill="#1c0f0a" />
        <path d={`M280 -160C282 -130 ${f1(290 + 6 * wave(t, 2))} -108 ${f1(302 + 10 * wave(t, 2))} -90C306 -118 304 -142 300 -160Z`} fill="#f6efdc" />
      </g>
      <Vig c="#04150f" o={0.4} />
    </Svg>
  );
};
