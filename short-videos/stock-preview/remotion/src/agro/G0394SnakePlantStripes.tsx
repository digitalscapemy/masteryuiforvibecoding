import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0394SnakePlantStripes: React.FC = () => {
  const t = useT();
  const G = [['#1f6b4c', '#8fcf8a', '#f2d54a'], ['#14524a', '#6fbfa0', '#f6e27a'], ['#2c7a3f', '#b5dc7a', '#f0c93c']];
  const B = useMemo(() => { const r = mulberry32(94), o: {x: number; h: number; w: number; a: number; c: number; p: number; f: number; b: number}[] = []; R(6).forEach((p) => { [-3, 3, -2, 2, -1, 1, 0].forEach((i, n) => o.push({x: p * 350 + 85 + i * 31, h: 690 - Math.abs(i) * 90 + r() * 130, w: 40 + r() * 13, a: i * 3.9, c: Math.floor(r() * 3), p: r(), f: n, b: p})); }); return o; }, []);
  const d = (h: number, w: number) => `M${-w * 0.62} 0C${-w * 1.1} ${-h * 0.35} ${-w * 1.05} ${-h * 0.7} 0 ${-h}C${w * 1.05} ${-h * 0.7} ${w * 1.1} ${-h * 0.35} ${w * 0.62} 0Z`;
  return (
    <Svg bg="#ff9fb8">
      {R(12).map((i) => <path key={i} d={`M${i * 320 - 160 - t * 320} 0H${i * 320 - t * 320}V1080H${i * 320 - 160 - t * 320}Z`} fill="#ffb3c6" />)}{R(6).map((i) => <circle key={i} cx={85 + i * 350} cy={430} r={250} fill={['#ffd75c', '#ff7f8f', '#8fd8cf'][i % 3]} opacity={0.75} />)}
      <path d="M0 940H1920V1080H0Z" fill="#3a2c6b" /><path d="M0 940H1920V958H0Z" fill="#5a48a0" />
      {R(6).map((p) => <g key={p}>{B.filter((b) => b.b === p).map((b, i) => { const c = G[b.c], of = fr(t * 2 + b.p) * 66; return <g key={i} transform={`translate(${b.x} 790) rotate(${b.a + wave(t, 1, b.p) * 1.6})`}><clipPath id={`c${p}${i}`}><path d={d(b.h - 14, b.w - 9)} /></clipPath><path d={d(b.h, b.w)} fill={c[2]} /><path d={d(b.h - 14, b.w - 9)} fill={c[0]} /><g clipPath={`url(#c${p}${i})`}>{R(Math.ceil(b.h / 66) + 2).map((j) => <path key={j} d={`M-60 ${66 - j * 66 - of}l20 -18l20 18l20 -18l20 18l20 -18l20 18v25l-20 -18l-20 18l-20 -18l-20 18l-20 -18l-20 18Z`} fill={c[1]} />)}<path d={`M0 0H70V${-b.h}H0Z`} fill="#0a2c2c" opacity={0.16} /></g></g>; })}
        <g transform={`translate(${p * 350 + 85} 780)`}><path d="M-142 0H142L112 200H-112Z" fill={['#3f6be0', '#ff6a3c', '#fff3dc'][p % 3]} /><path d="M20 0H142L112 200H14Z" fill="#1c1440" opacity={0.15} />{p % 3 === 0 ? [-80, 0, 80].map((x) => <circle key={x} cx={x} cy={96} r={25} fill="#ffd75c" />) : p % 3 === 1 ? <path d="M-130 78L-98 114L-65 78L-32 114L0 78L32 114L65 78L98 114L130 78" stroke="#fff3dc" strokeWidth={17} fill="none" strokeLinejoin="round" /> : <path d="M-134 54H134M-127 100H127M-120 146H120" stroke="#ff7f8f" strokeWidth={15} />}<path d="M-156 -26H156V18H-156Z" fill={['#2c4fb8', '#d94a24', '#ecd9b5'][p % 3]} /></g></g>)}
    </Svg>
  );
};
