import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Claymation: ikon e-mel tanah liat memegang topeng karnival; topeng turun mendedahkan segi tiga amaran. */
const PRINT = Array.from({length: 26}, (_, i) => ({x: ((i * 97) % 520) - 260, y: ((i * 61) % 320) - 160, r: 12 + (i % 4) * 6, a: (i * 47) % 180}));

export const Y108MaskSlip: React.FC = () => {
  const t = useT();
  const st = t;
  const u = 0.5 - 0.5 * Math.cos(2 * Math.PI * st), e = u * u * (3 - 2 * u);
  const wob = (k: number) => Math.sin(2 * Math.PI * (st * ((k % 3) + 2) + k * 0.37)) * 2.4;
  return (
    <AbsoluteFill style={{background: '#ffb59b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".36" cy=".3" r=".9"><stop offset="0" stopColor="#ffd3bd" /><stop offset=".6" stopColor="#ff9f85" /><stop offset="1" stopColor="#d9695a" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58a72" /><stop offset="1" stopColor="#c95748" /></linearGradient>
          <linearGradient id="w" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset=".6" stopColor="#f4dcc4" /><stop offset="1" stopColor="#cf9f82" /></linearGradient>
          <linearGradient id="w2" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f0cfb2" /></linearGradient>
          <linearGradient id="tl" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#5fe0d0" /><stop offset=".5" stopColor="#17a398" /><stop offset="1" stopColor="#0b5f63" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stopColor="#ffe79a" /><stop offset=".6" stopColor="#f2b134" /><stop offset="1" stopColor="#b06f12" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stopColor="#ff7b74" /><stop offset=".6" stopColor="#dc2f3c" /><stop offset="1" stopColor="#8e1427" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#7c2a24" stopOpacity=".6" /><stop offset="1" stopColor="#7c2a24" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 800C500 776 1300 776 1920 800V1080H0Z" fill="url(#fl)" />
        {[[260, 880, 46, 'tl'], [420, 940, 30, 'gd'], [160, 960, 26, 'w'], [1700, 900, 40, 'gd'], [1800, 960, 28, 'tl']].map(([x, y, r, c], i) => <g key={i}><ellipse cx={+x + 14} cy={+y + +r * 0.8} rx={+r * 1.4} ry={+r * 0.4} fill="url(#sh)" /><path transform={`translate(${x} ${y}) rotate(${wob(i) * 6 + i * 40})`} d={`M${-r} 0C${-r} ${-+r * 1.25} ${r} ${-+r * 1.1} ${r} 0C${r} ${+r * 1.15} ${-r} ${+r * 1.1} ${-r} 0Z`} fill={`url(#${c})`} /></g>)}
        <ellipse cx={890} cy={908} rx={520} ry={70} fill="url(#sh)" />
        <g transform={`translate(860 590) rotate(${wob(1) * 0.7 - 3 + e * 2}) scale(1.16)`}>
          {/* kaki */}
          {[-130, 130].map((x) => <path key={x} d={`M${x - 26} 170C${x - 30} 220 ${x - 34} 250 ${x - 52} 262C${x - 66} 284 ${x + 56} 284 ${x + 44} 256C${x + 30} 240 ${x + 28} 210 ${x + 26} 170Z`} fill="url(#tl)" />)}
          <path d={`M-292 -178C-296 -204 -270 -214 -240 -212H244C280 -214 300 -200 296 -170L${300 + wob(2)} 164C302 196 280 208 246 206H-246C-286 208 -300 194 -298 160Z`} fill="url(#w)" />
          <path d="M-280 188L-70 20M280 188L70 20" stroke="#c39474" strokeWidth={13} strokeLinecap="round" opacity={0.7} />
          <path d={`M-292 -178C-290 -210 -262 -214 -240 -212H244C276 -214 298 -206 294 -176L38 ${44 + wob(3)}C14 62 -16 62 -40 44Z`} fill="url(#w2)" stroke="#d2a384" strokeWidth={9} strokeLinejoin="round" />
          {PRINT.map((p, i) => <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} d={`M${-p.r} 0Q0 ${-p.r * 0.7} ${p.r} 0M${-p.r * 0.7} 7Q0 ${-p.r * 0.3} ${p.r * 0.7} 7`} stroke="#c79a7b" strokeWidth={2.5} fill="none" opacity={0.35} />)}
          {/* amaran tersembunyi */}
          <g transform={`translate(0 -66) scale(${0.86 + e * 0.2 + wob(4) * 0.004})`}>
            <path d="M-10 -120C-2 -134 14 -134 22 -120L128 62C136 80 126 92 108 92H-108C-126 92 -134 80 -124 62Z" fill="url(#rd)" /><path d="M-6 -104L-104 64" stroke="#ffb3ab" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
            <path d="M4 -58C22 -58 22 -40 18 -14L12 16C10 26 -4 26 -6 16L-12 -14C-16 -40 -14 -58 4 -58Z" fill="#fff3df" /><circle cx={3} cy={54} r={16} fill="#fff3df" />
          </g>
          {/* lengan kiri di pinggang */}
          <path d="M-296 10C-372 24 -382 110 -300 120" stroke="url(#tl)" strokeWidth={36} fill="none" strokeLinecap="round" />
          {/* topeng + batang */}
          <g transform={`translate(${70 + e * 70} ${e * 236}) rotate(${e * 24} 200 200)`}>
            <g transform="translate(16 26)" opacity={0.26}><path d="M-250 -130C-160 -186 -70 -150 -40 -112C-10 -150 90 -186 180 -130C196 -40 130 24 60 16C10 10 -20 -20 -36 -40C-52 -20 -84 10 -130 16C-200 24 -266 -40 -250 -130Z" fill="#5a1d18" /></g>
            <path d="M160 -30L236 250" stroke="url(#gd)" strokeWidth={25} strokeLinecap="round" />
            {[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} transform={`translate(-35 -128) rotate(${k * 19 + wob(k + 5)})`} d="M-15 0C-34 -60 -20 -126 0 -140C20 -126 34 -60 15 0Z" fill={k % 2 ? 'url(#rd)' : 'url(#gd)'} />)}
            <path fillRule="evenodd" d="M-250 -130C-160 -186 -70 -150 -35 -112C0 -150 90 -186 180 -130C196 -40 130 24 60 16C10 10 -20 -20 -35 -40C-50 -20 -84 10 -130 16C-200 24 -266 -40 -250 -130ZM-196 -84C-176 -44 -116 -42 -88 -70C-110 -104 -164 -112 -196 -84ZM126 -84C106 -44 46 -42 18 -70C40 -104 94 -112 126 -84Z" fill="url(#tl)" stroke="#0b5f63" strokeWidth={5} />
            <path d="M-236 -122C-160 -166 -80 -138 -40 -98" stroke="#b6fff2" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />
            {[-226, -196, 126, 156].map((x, i) => <circle key={i} cx={x} cy={i % 3 ? -20 : -46} r={12} fill="url(#gd)" />)}<circle cx={-35} cy={-86} r={20} fill="url(#rd)" /><circle cx={-41} cy={-93} r={6} fill="#ffd0cb" />
          </g>
          {/* lengan kanan memegang batang */}
          <path d={`M294 60C${360 + e * 60} ${80 + e * 50} ${370 + e * 60} ${150 + e * 140} ${300 + e * 26} ${216 + e * 150}`} stroke="url(#tl)" strokeWidth={36} fill="none" strokeLinecap="round" /><circle cx={300 + e * 26} cy={216 + e * 150} r={30} fill="url(#tl)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
