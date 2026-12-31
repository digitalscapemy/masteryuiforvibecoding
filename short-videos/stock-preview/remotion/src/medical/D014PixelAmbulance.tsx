import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Permainan pixel: ambulans 8-bit menatal bandar; setiap lapis bergerak tepat satu petak ulangan. */
const U = 10, SPR = ['..................BBB...........', '..WWWWWWWWWWWWWWWWWWWW..........', '.WWWWWWWWWWWWWWWWWWWWWWK........', '.WWKKKKWWWWWGGWWWWWKKKWKK.......', '.WWKCCKWWWWWGGWWWWWKCKKWKK......', '.WWKKKKWWWGGGGGGWWWKCCKKWKK.....', '.WWWWWWWWWGGGGGGWWWKCCCKKWWWWW..', '.WWWWWWWWWWWGGWWWWWKKKKKKWWWWWW.', '.RWWWWWWWWWWGGWWWWWWWWWWWWWWWWY.', '.OOGGOOGGOOGGOOGGOOGGOOGGOOGGOY.', '.OOGGOOGGOOGGOOGGOOGGOOGGOOGGOO.', '.SSSSKKKKSSSSSSSSSSSSSKKKKSSSSS.', '.SSSKKKKKKSSSSSSSSSSSKKKKKKSSSS.', '..SSKKDDKKSSSSSSSSSSSKKDDKKSSS..', '....KKDDKK...........KKDDKK.....', '....KKKKKK...........KKKKKK.....', '.....KKKK.............KKKK......'];
const PAL: Record<string, string> = {W: '#f8f8f0', K: '#20203a', C: '#6fd3f7', G: '#18a868', O: '#f8c030', S: '#b8c4d8', R: '#e84850', Y: '#fff890', D: '#a8b0c8', B: '#38a0f8'};
const px = (m: string[], c: string) => { let d = ''; m.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === c) { let n = 1; while (r[x + n] === c) n++; d += `M${x * U} ${y * U}h${n * U}v${U}h${-n * U}z`; x += n - 1; } }); return d; };
const PARTS = Object.keys(PAL).map((k) => [k, px(SPR, k)]);
const B1 = L(12, 4, (r, i) => ({x: i * 160, w: 100 + Math.floor(r() * 6) * 10, h: 160 + Math.floor(r() * 24) * 10, c: r()})), B2 = L(8, 9, (r, i) => ({x: i * 240, w: 170 + Math.floor(r() * 5) * 10, h: 150 + Math.floor(r() * 16) * 10, c: Math.floor(r() * 4), k: i}));
const q = (v: number) => Math.round(v / U) * U;
export const D014PixelAmbulance: React.FC = () => {
  const t = useT(), cyc = mod(t * 5), jump = cyc < 0.3 ? q(Math.sin((cyc / 0.3) * Math.PI) * 90) : 0, bob = q(4 + 5 * wave(t, 20)), on = mod(t * 20) < 0.5, gy = 860;
  return (
    <Sv bg="#58b8f0">
      {['#4898e8', '#60b0f0', '#80c8f8', '#a8e0f8', '#d0f0f0'].map((c, i) => <rect key={i} y={i * 150} width={W} height={160} fill={c} />)}
      <path d="M1500 120h120v20h20v20h20v120h-20v20h-20v20h-120v-20h-20v-20h-20v-120h20v-20h20z" fill="#fff8a0" />
      {[[200, 170], [900, 110], [1500, 250], [2100, 160]].map(([x, y], i) => <path key={i} transform={`translate(${q(mod(x / 2400 - t) * 2400) - 260} ${y})`} d="M40 40h40v-20h40v-20h60v20h30v20h40v20h20v30H20v-30h20z" fill="#fff" />)}
      <g transform={`translate(${-q(t * W)} 0)`}>{[0, W].map((o) => B1.map((b, i) => <g key={`${o}${i}`} transform={`translate(${b.x + o} ${780 - b.h})`}><rect width={b.w} height={b.h} fill={b.c > 0.5 ? '#6890d8' : '#789ce0'} /><path d={N(Math.floor(b.h / 40) - 1).map((j) => N(Math.floor(b.w / 30) - 1).map((k) => (i * 7 + j * 3 + k * 5) % 4 ? `M${20 + k * 30} ${20 + j * 40}h10v20h-10z` : '').join('')).join('')} fill="#a8c8f8" /></g>))}</g>
      <g transform={`translate(${-q(t * W * 2)} 0)`}>{[0, W, 2 * W].map((o) => B2.map((b) => <g key={`${o}${b.k}`} transform={`translate(${b.x + o} ${800 - b.h})`}><rect width={b.w} height={b.h} fill={['#e87858', '#f0b050', '#58a878', '#c868a0'][b.c]} /><path d={`M0 0h${b.w}v20H0z`} fill="#fff" opacity={0.35} /><path d={`M${b.w - 20} 20h20v${b.h}h-20z`} fill="#20203a" opacity={0.2} /><path d={N(Math.floor((b.h - 80) / 60)).map((j) => N(Math.floor((b.w - 30) / 50)).map((k) => `M${20 + k * 50} ${50 + j * 60}h30v30h-30z`).join('')).join('')} fill="#fff0a8" /><path d={`M30 ${b.h - 50}h40v50h-40z`} fill="#604038" />{b.k % 3 === 0 && <path d={`M${b.w / 2 - 30} -70h60v60h-60z`} fill="#fff" />}{b.k % 3 === 0 && <path d={`M${b.w / 2 - 10} -60h20v10h10v20h-10v10h-20v-10h-10v-20h10z`} fill="#18a868" />}</g>))}</g>
      <g transform={`translate(${-q(mod(t * 10) * 320)} 0)`}>{N(8).map((i) => <g key={i} transform={`translate(${i * 320} 790)`}><path d="M20 0h40v-20h20v-40h-20v-20h-60v20h-20v40h20v20z" fill="#30a050" /><path d="M10 -70h30v20h-30z" fill="#70d070" /><path d="M20 0h20v30h-20z" fill="#805030" /></g>)}</g>
      <rect y={810} width={W} height={270} fill="#505878" /><rect y={800} width={W} height={20} fill="#c8d0e0" /><rect y={820} width={W} height={10} fill="#383c58" />
      <g transform={`translate(${-q(mod(t * 20) * 240)} 0)`}>{N(10).map((i) => <rect key={i} x={i * 240} y={960} width={120} height={20} fill="#f8f8f0" />)}</g>
      <g transform={`translate(${-q(mod(t * 5) * 1920) + 1180} 0)`}>{[-1920, 0, 1920].map((x) => <path key={x} transform={`translate(${x} ${gy + 60})`} d="M0 0h200v-10h-20v-10h-30v-10h-100v10h-30v10h-20z" fill="#f8c030" />)}</g>
      <path d="M700 910h340v20h-340z" fill="#20203a" opacity={0.4} />
      <g transform={`translate(560 ${gy - 242 - jump}) scale(2)`}><g transform={`translate(0 ${jump ? 0 : bob / 2})`}>{PARTS.map(([k, d]) => <path key={k} d={d} fill={k === 'B' ? (on ? '#38a0f8' : '#e8f8ff') : PAL[k]} />)}{on && <path d="M170 -20h50v10h-50zM150 0h10v10h-10zM230 0h10v10h-10z" fill="#a8e8ff" />}
        {[60, 230].map((x) => <path key={x} d={mod(t * 40) < 0.5 ? `M${x} 130h20v20h-20z` : `M${x + 0} 130h10v10h10v10h-10v-10h-10z`} fill="#20203a" opacity={0.6} />)}</g></g>
      {!jump && N(3).map((i) => { const p = mod(t * 20 + i / 3); return <rect key={i} x={q(540 - p * 160)} y={q(880 - p * 50 - i * 10)} width={p > 0.5 ? 10 : 20} height={p > 0.5 ? 10 : 20} fill="#e8eef8" />; })}
      {[0, 1, 2].map((i) => { const x = mod(i / 3 - t * 4) * 2100 - 90; return <g key={i} transform={`translate(${q(x)} ${520 + q(12 * wave(t, 8, i / 3))})`}><path d="M10 0h20v10h10v-10h20v10h10v30h-10v10h-10v10h-10v10h-10v-10h-10v-10h-10v-10h-10v-30h10z" fill="#e84870" /><path d="M20 10h10v10h-10z" fill="#ffd0e0" /></g>; })}
    </Sv>
  );
};
