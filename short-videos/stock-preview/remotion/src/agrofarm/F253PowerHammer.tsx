import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tukul tempa berkuasa menghentak mata bajak membara: 5 hentakan setiap loop, percikan parabola. Tiada orang. */
const HITS = 5;
const rnd = mulberry32(253);
const SP = Array.from({length: 150}, (_, i) => ({h: i % HITS, a: (rnd() - 0.5) * 2.7 - Math.PI / 2, v: 300 + rnd() * 760, l: 0.35 + rnd() * 0.65, s: 2 + rnd() * 4}));
const BR = Array.from({length: 13 * 26}, (_, i) => ({c: i % 26, r: Math.floor(i / 26), v: rnd()}));
const COAL = Array.from({length: 40}, () => ({x: rnd(), y: rnd(), s: 14 + rnd() * 22, p: rnd()}));
const EMB = Array.from({length: 30}, () => ({x: rnd() * 260, p: rnd(), k: 1 + Math.floor(rnd() * 2), s: 1.5 + rnd() * 3}));

export const F253PowerHammer: React.FC = () => {
  const t = useT();
  const T = t * HITS + 0.45, f = T % 1; // hentak pada f = 0
  const lift = f < 0.12 ? (f / 0.12) * 0.12 : f < 0.62 ? 0.12 + 0.88 * (0.5 - 0.5 * Math.cos(((f - 0.12) / 0.5) * Math.PI)) : Math.max(0, 1 - ((f - 0.62) / 0.38) ** 2.4);
  const y = -lift * 170, flash = Math.exp(-f * 9), jolt = Math.exp(-f * 14) * Math.sin(f * 60) * 5;
  const hot = 0.86 + 0.14 * wave(t, 3);
  const ang = t * 360 * HITS;
  return (
    <AbsoluteFill style={{background: '#0d0807'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="w253" cx=".36" cy=".62" r=".62"><stop offset="0" stopColor="#8f3d15" /><stop offset=".4" stopColor="#4a1f10" /><stop offset="1" stopColor="#120a09" /></radialGradient>
          <linearGradient id="st253" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2a35a" /><stop offset=".12" stopColor="#6b5148" /><stop offset=".5" stopColor="#2e2726" /><stop offset=".9" stopColor="#1a1515" /><stop offset="1" stopColor="#4a3027" /></linearGradient>
          <linearGradient id="sl253" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9c3b0" /><stop offset=".3" stopColor="#8b7f78" /><stop offset="1" stopColor="#37302e" /></linearGradient>
          <linearGradient id="ho253" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5c1a0e" /><stop offset=".25" stopColor="#e0430f" /><stop offset=".5" stopColor="#ffb62e" /><stop offset=".66" stopColor="#fff3b4" /><stop offset=".85" stopColor="#ff9a24" /><stop offset="1" stopColor="#e24a10" /></linearGradient>
          <radialGradient id="gl253"><stop offset="0" stopColor="#ffd27a" stopOpacity=".95" /><stop offset=".3" stopColor="#ff8a2a" stopOpacity=".5" /><stop offset="1" stopColor="#ff5a10" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl253" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a221a" /><stop offset="1" stopColor="#0b0706" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#0d0807" />
        {BR.map((b, i) => <rect key={i} x={b.c * 82 - (b.r % 2) * 41} y={b.r * 66} width={77} height={61} rx={4} fill={['#2b1a15', '#33201a', '#25160f', '#3a241b'][Math.floor(b.v * 4)]} />)}
        <rect width={W} height={H} fill="url(#w253)" opacity={0.62 + 0.2 * flash} style={{mixBlendMode: 'hard-light'}} />
        {/* relau di belakang */}
        <g transform="translate(120 520)"><path d="M-160 330V-30C-160 -140 200 -140 200 -30V330Z" fill="#1c100c" /><path d="M-110 240V-10C-110 -92 150 -92 150 -10V240Z" fill="#050201" /><ellipse cx={20} cy={180} rx={230} ry={170} fill="url(#gl253)" opacity={0.75 * hot} />{COAL.map((c, i) => <circle key={i} cx={-100 + c.x * 240} cy={175 + c.y * 60} r={c.s * 0.8} fill={['#ff7a1c', '#c8330c', '#ffc04a', '#3a120a'][i % 4]} opacity={0.7 + 0.3 * wave(t, 2, c.p)} />)}{EMB.map((e, i) => { const q = (t * e.k + e.p) % 1; return <circle key={i} cx={-110 + e.x + Math.sin(q * 7 + i) * 16} cy={200 - q * 330} r={e.s * Math.sin(q * Math.PI)} fill="#ffb347" />; })}<path d="M-160 240H200V330H-160Z" fill="#2a1812" /></g>
        <path d={`M0 880H${W}V${H}H0Z`} fill="url(#fl253)" /><path d={`M0 882H${W}`} stroke="#8a4a26" strokeWidth={3} opacity={0.6} />
        <ellipse cx={800} cy={920} rx={620} ry={60} fill="#000" opacity={0.55} />
        <g transform={`translate(0 ${jolt * 0.4})`}>
          {/* rangka C */}
          <path d="M1010 900V300C1010 170 940 120 800 120H620V250H760C830 250 850 280 850 350V640L930 720V900Z" fill="url(#st253)" stroke="#0a0606" strokeWidth={4} />
          <path d="M630 128H800C930 128 1002 176 1002 300" stroke="#f0a866" strokeWidth={5} fill="none" opacity={0.7} />
          <g transform="translate(925 330)"><circle r={112} fill="#1a1313" stroke="#5a443b" strokeWidth={10} /><g transform={`rotate(${ang})`}><circle r={92} fill="none" stroke="#7c6358" strokeWidth={22} />{[0, 60, 120].map((a) => <path key={a} d="M-86 0H86" stroke="#5e4a42" strokeWidth={16} transform={`rotate(${a})`} />)}<circle r={26} fill="#b28f7a" /><circle cx={0} cy={-60} r={15} fill="#e4b98f" /></g></g>
          <path d={`M925 270Q820 ${60 + y * 0.15} 690 ${190 + y * 0.55}`} stroke="#2a201e" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M925 262Q820 ${52 + y * 0.15} 690 ${182 + y * 0.55}`} stroke="#a77f66" strokeWidth={6} fill="none" strokeLinecap="round" />
          <rect x={612} y={150} width={156} height={250} fill="#201818" stroke="#5a443b" strokeWidth={5} />
          {/* ram */}
          <g transform={`translate(0 ${y})`}><rect x={638} y={196} width={104} height={360} fill="url(#sl253)" /><path d="M612 540H768L752 652H628Z" fill="url(#sl253)" stroke="#0a0606" strokeWidth={4} /><path d="M628 640H752V656H628Z" fill={`rgba(255,${140 + 60 * flash},60,${0.5 + 0.5 * flash})`} /></g>
          <rect x={600} y={290} width={180} height={34} fill="#3b2f2c" stroke="#7c6054" strokeWidth={3} />
          {/* andas */}
          <path d="M560 722H830L800 770H770L800 900H590L620 770H590Z" fill="url(#sl253)" stroke="#0a0606" strokeWidth={4} /><rect x={560} y={712} width={270} height={18} fill="#b89a86" />
        </g>
        {/* mata bajak membara atas andas, disokong penyokong */}
        <g transform={`translate(0 ${jolt})`}>
          <ellipse cx={690} cy={690} rx={420 + 80 * flash} ry={210 + 60 * flash} fill="url(#gl253)" opacity={0.5 * hot + 0.4 * flash} />
          <path d="M300 704C420 690 560 668 720 660C800 658 850 676 872 706L848 714H560C470 714 380 722 300 716Z" fill="url(#ho253)" /><path d="M330 702C450 688 580 670 720 664" stroke="#fff6cf" strokeWidth={4} fill="none" opacity={0.65} />
          <path d="M350 716V880M310 882H390" stroke="#5a443b" strokeWidth={16} strokeLinecap="round" /><path d="M326 716H374" stroke="#8b6b5a" strokeWidth={12} strokeLinecap="round" />
        </g>
        {SP.map((s, i) => {
          const q = ((T - s.h + HITS) % HITS) / 1.1; if (q > s.l) return null;
          const p = (z: number) => { const x = 700 + Math.cos(s.a) * s.v * z * 1.15, yy = 672 + Math.sin(s.a) * s.v * z * 0.8 + 620 * z * z; return [x, yy]; };
          const [x, yy] = p(q), [x2, y2] = p(Math.max(0, q - 0.03)), o = 1 - q / s.l;
          return yy > 1000 ? null : <path key={i} d={`M${x2} ${y2}L${x} ${yy}`} stroke={o > 0.55 ? '#fff0b0' : '#ff9a35'} strokeWidth={s.s} strokeLinecap="round" opacity={Math.min(1, o * 1.6)} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
