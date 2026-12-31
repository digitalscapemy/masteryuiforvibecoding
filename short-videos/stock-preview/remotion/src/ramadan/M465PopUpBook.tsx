import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';

/** Buku pop-up: lapisan kertas bangun dari muka buku satu demi satu dalam CSS 3D, kemudian rebah semula. */
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * q * (q * (6 * q - 15) + 10); };
const up = (t: number, d: number) => { const a = (t - 0.04 - d) / 0.15, b = (t - 0.74 + d * 0.9) / 0.15, e = sm(a); return (e + (a > 0 && a < 3 ? Math.exp(-a * 2.2) * Math.sin(a * 6.4) * 0.12 * sm(a * 3) : 0)) * (1 - sm(b)); };
const Pop: React.FC<{y: number; w: number; h: number; u: number; children: React.ReactNode; x?: number; back?: string}> = ({y, w, h, u, children, x = 800}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotateX(${-90 * u}deg)`, transformStyle: 'preserve-3d'}}>
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', filter: `brightness(${0.9 + 0.1 * u})`, overflow: 'visible'}}>{children}</svg>
  </div>
);
const Shadow: React.FC<{y: number; w: number; u: number; x?: number; d: number}> = ({y, w, u, x = 800, d}) => <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: d * u, background: 'linear-gradient(#5b3a4e44,#5b3a4e00)', transform: `skewX(${-16}deg)`, transformOrigin: '50% 0'}} />;
const arch = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}V${y - h}Q${x - w} ${y - h - w * 0.9} ${x} ${y - h - w * 1.7}Q${x + w} ${y - h - w * 0.9} ${x + w} ${y - h}V${y}Z`;
const Min: React.FC<{x: number; h: number; c: string; r: string}> = ({x, h, c, r}) => <g><rect x={x - 17} y={480 - h} width={34} height={h} fill={c} /><rect x={x - 24} y={480 - h * 0.7} width={48} height={12} fill={r} /><rect x={x - 24} y={480 - h - 6} width={48} height={12} fill={r} /><path d={`M${x - 18} ${474 - h}L${x} ${420 - h}L${x + 18} ${474 - h}Z`} fill={r} /><circle cx={x} cy={414 - h} r={6} fill="#f2b84b" /></g>;
const Palm: React.FC<{x: number; h: number; c: string}> = ({x, h, c}) => <g transform={`translate(${x} 260)`}><path d={`M-8 0L-4 ${-h}H5L9 0Z`} fill="#a86f45" />{[-165, -135, -100, -70, -40, -12, 15, 195].map((a) => <path key={a} transform={`translate(0 ${-h}) rotate(${a})`} d="M0 -4Q50 -34 96 8Q46 -4 0 8Z" fill={c} />)}<circle cx={-6} cy={-h + 8} r={7} fill="#e08a4a" /><circle cx={8} cy={-h + 9} r={7} fill="#c96f38" /></g>;

export const M465PopUpBook: React.FC = () => {
  const t = (useT() + 0.45) % 1;
  const a = up(t, 0.1), b = up(t, 0.06), c = up(t, 0.03), d = up(t, 0), e = up(t, 0.13);
  const st = 'M' + Array.from({length: 10}, (_, i) => { const q = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 11 : 26; return `${30 + Math.cos(q) * r} ${30 + Math.sin(q) * r}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, #fff3e3 0%, #ffd9c0 48%, #e9a58f 100%)', overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><g fill="#fff" opacity={0.4}>{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 223) % 620 + 14 * wave(t, 1, i * 0.17)} r={4 + (i * 7) % 9} />)}</g></svg>
      <div style={{position: 'absolute', left: 160, top: 60, width: 1600, height: 960, perspective: 2100, perspectiveOrigin: '50% 8%'}}>
        <div style={{position: 'absolute', left: 0, top: 130, width: 1600, height: 900, transformStyle: 'preserve-3d', transform: `translateZ(-80px) rotateX(58deg) rotateZ(${1.6 * wave(t, 1)}deg)`, transformOrigin: '50% 70%'}}>
          <div style={{position: 'absolute', inset: '-40px -46px -46px', borderRadius: 26, background: '#7c3b52', boxShadow: '0 60px 80px 20px #6b2f3a66'}} />
          <div style={{position: 'absolute', inset: '-26px -28px -30px', borderRadius: 18, background: 'repeating-linear-gradient(0deg,#fff8ea,#fff8ea 4px,#dccab4 5px)'}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(90deg,#bfe3d6 0%,#d8efe2 40%,#9ccbb9 49.6%,#76a896 50%,#a5d3c1 50.6%,#d8efe2 60%,#bfe3d6 100%)'}} />
          <svg width={1600} height={900} style={{position: 'absolute'}}>
            <path d="M0 640Q300 560 620 640T1180 620T1600 660V900H0Z" fill="#f6d79c" /><path d="M0 740Q400 660 800 740T1600 730V900H0Z" fill="#f0c27c" />
            <path d="M690 900Q760 700 740 520H860Q840 700 930 900Z" fill="#fff4dc" /><path d="M690 900Q760 700 740 520M930 900Q840 700 860 520" stroke="#d99f5b" strokeWidth={5} strokeDasharray="16 12" fill="none" />
            {[[170, 180], [320, 420], [1300, 380], [1450, 170], [480, 120], [1130, 130]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(1.3)`} d={st} fill="#fff" opacity={0.55} />)}
            <rect x={14} y={14} width={1572} height={872} rx={8} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} />
          </svg>
          <Shadow y={300} w={1180} u={a} d={190} /><Shadow y={440} w={1240} u={b} d={170} /><Shadow y={590} x={285} w={290} u={c} d={100} /><Shadow y={590} x={1275} w={290} u={c} d={100} /><Shadow y={760} x={245} w={330} u={d} d={50} /><Shadow y={760} x={1355} w={330} u={d} d={50} />
          <Pop y={300} w={1200} h={560} u={a}>
            <path d="M0 560V380Q80 330 170 360Q220 230 340 280Q420 120 600 120Q780 120 860 280Q980 230 1030 360Q1120 330 1200 380V560Z" fill="#ffb59a" /><path d="M0 560V420Q100 370 190 410Q240 290 360 330Q450 180 600 180Q750 180 840 330Q960 290 1010 410Q1100 370 1200 420V560Z" fill="#ffd0ae" />
            <path d="M560 -8A92 92 0 1 0 676 116A78 78 0 1 1 560 -8Z" transform="translate(-14 -10)" fill="#f2b84b" />
          </Pop>
          <Pop y={440} w={1100} h={480} u={b}>
            <Min x={90} h={360} c="#fff7e8" r="#e8796a" /><Min x={1010} h={360} c="#fff7e8" r="#e8796a" />
            <path d="M190 480V260H910V480Z" fill="#fff7e8" /><rect x={180} y={248} width={740} height={16} fill="#e8796a" /><path d="M390 250C360 90 500 60 550 -40C600 60 740 90 710 250Z" fill="#3a9c93" /><path d="M440 240C424 130 510 100 540 40" stroke="#8ddccb" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M550 -38V-78" stroke="#f2b84b" strokeWidth={7} /><path transform="translate(550 -100)" d="M8 -22A24 24 0 1 0 23 13A19 19 0 1 1 8 -22Z" fill="#f2b84b" />
            {[260, 840].map((x) => <path key={x} transform={`translate(${x} 250)`} d="M-58 0C-66 -62 -20 -76 0 -116C20 -76 66 -62 58 0Z" fill="#54b5a6" />)}
            <path d={arch(550, 480, 62, 110)} fill="#7c3b52" /><path d={arch(550, 480, 44, 92)} fill="#ffcf7a" />{[270, 380, 720, 830].map((x) => <path key={x} d={arch(x, 440, 30, 74)} fill="#f2b84b" stroke="#e8796a" strokeWidth={7} />)}
          </Pop>
          <Pop y={590} w={1360} h={260} u={c}>
            {([[40, 150, 130, '#f59f7e'], [180, 190, 110, '#f7c66f'], [1010, 180, 120, '#7fc4b2'], [1150, 140, 150, '#f59f7e']] as [number, number, number, string][]).map(([x, h, w, f], i) => <g key={i}><rect x={x} y={260 - h} width={w} height={h} fill={f} /><path d={`M${x - 8} ${260 - h}h${w + 16}v-14h-${w + 16}Z`} fill="#fff7e8" /><path d={arch(x + w * 0.3, 214, 14, 32) + arch(x + w * 0.72, 214, 14, 32)} fill="#7c3b52" opacity={0.75} /></g>)}
          </Pop>
          <Pop y={760} w={1440} h={260} u={d}>
            <Palm x={90} h={170} c="#3a9c93" /><Palm x={210} h={120} c="#54b5a6" /><Palm x={1350} h={180} c="#3a9c93" /><Palm x={1230} h={120} c="#54b5a6" />
            <path d="M0 260V226Q70 196 150 222T330 236V260ZM1110 260V232Q1190 200 1280 222T1440 220V260Z" fill="#e8796a" />
          </Pop>
          {[[430, 640, 0], [1170, 640, 0.3]].map(([x, y, p], i) => <Pop key={i} x={x} y={y} w={90} h={210} u={e}><path d="M45 210V120" stroke="#7c3b52" strokeWidth={6} /><path d="M45 6V26M22 56L45 26L68 56V104L57 122H33L22 104Z" fill="#7c3b52" stroke="#7c3b52" strokeWidth={4} /><path d="M29 60L45 40L61 60V100L54 112H36L29 100Z" fill="#ffe08a" opacity={0.75 + 0.25 * wave(t, 4, p)} /></Pop>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
