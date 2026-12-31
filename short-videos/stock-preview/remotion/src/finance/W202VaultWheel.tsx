import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu peti besi bulat makro: roda kemudi berputar, dua belas bolt keluar masuk, kilau logam konik. */
const CX = 1330, CY = 540;
const conic = (n: number, a: string, b: string, c: string) => `conic-gradient(${Array.from({length: n * 2 + 1}, (_, i) => `${i % 2 ? b : i % 4 ? c : a} ${(i / (n * 2)) * 100}%`).join(',')})`;
const Disc: React.FC<{r: number; bg: string; rot?: number; sh?: string}> = ({r, bg, rot = 0, sh}) => <div style={{position: 'absolute', left: CX - r, top: CY - r, width: r * 2, height: r * 2, borderRadius: '50%', background: bg, transform: `rotate(${rot}deg)`, boxShadow: sh}} />;
const RIV = (() => { const r = mulberry32(2); return Array.from({length: 6}, (_, j) => Array.from({length: 8}, (_, i) => ({x: 60 + i * 260, y: 60 + j * 192, o: 0.7 + r() * 0.3}))).flat(); })();
const SCR = (() => { const r = mulberry32(12); return Array.from({length: 70}, () => ({x: r() * W, y: r() * H, l: 40 + r() * 190, a: r() * 0.12})); })();

export const W202VaultWheel: React.FC = () => {
  const t = useT(), ease = t - Math.sin(TAU * 2 * t) / (TAU * 2) * 0.92, rot = ease * 288, ext = 0.5 + 0.5 * Math.sin(TAU * (2 * t - 0.25)), hl = wave(t, 1) * 16;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(105deg,#39444f 0%,#5b6975 34%,#2b343d 70%,#1a2027 100%)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="rv" cx="0.35" cy="0.3"><stop offset="0" stopColor="#dbe4ea" /><stop offset="0.5" stopColor="#7d8a95" /><stop offset="1" stopColor="#262e36" /></radialGradient>
          <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.13" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
        {SCR.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l} ${-s.l * 0.06}`} stroke={i % 2 ? '#fff' : '#000'} strokeWidth={1.6} opacity={s.a} />)}
        <path d="M0 348H1920M0 732H1920M450 0V1080" stroke="#1b2229" strokeWidth={7} /><path d="M0 353H1920M0 737H1920M455 0V1080" stroke="#8c9aa5" strokeWidth={2} opacity={0.5} />
        {RIV.map((p, i) => <g key={i}><circle cx={p.x + 3} cy={p.y + 5} r={15} fill="#141a20" opacity={0.6} /><circle cx={p.x} cy={p.y} r={13} fill="url(#rv)" opacity={p.o} /></g>)}
        <rect x={-500 + ((t + 0.4) % 1) * 2700} y={-100} width={420} height={1300} transform="skewX(-16)" fill="url(#sw)" />
      </svg>
      <Disc r={522} bg="#10151a" sh="0 30px 90px 20px rgba(0,0,0,.6)" />
      <Disc r={512} bg={conic(9, '#f0f5f8', '#5b6771', '#b9c5cd')} rot={hl} />
      <Disc r={466} bg="#0d1216" />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5a22" /><stop offset="0.3" stopColor="#ffe7a6" /><stop offset="0.6" stopColor="#c08c36" /><stop offset="1" stopColor="#4a3312" /></linearGradient></defs>
        {Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${CX} ${CY}) rotate(${i * 30 + 15})`}>
          <rect x={372 + ext * 52} y={-29} width={104} height={58} rx={9} fill="url(#bt)" /><path d={`M${466 + ext * 52 - 6} -26v52`} stroke="#fff2c8" strokeWidth={4} opacity={0.6} />
          <rect x={370} y={-44} width={30} height={88} rx={6} fill="#6c7983" /><rect x={370} y={-44} width={30} height={12} rx={6} fill="#d6e0e7" />
        </g>)}
      </svg>
      <Disc r={384} bg={conic(7, '#dfe7ec', '#46525c', '#9fadb7')} rot={-hl * 0.8} sh="0 14px 44px rgba(0,0,0,.65)" />
      <Disc r={340} bg="radial-gradient(circle at 40% 30%,#77858f,#38434c 60%,#20282f)" />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 48}, (_, i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 7.5})`} d={`M${i % 4 ? 312 : 296} 0H330`} stroke={i % 4 ? '#9fb0bb' : '#f3d48a'} strokeWidth={i % 4 ? 3 : 6} />)}
        {[0, 90, 180, 270].map((a) => <circle key={a} cx={CX + Math.cos((a + 45) * TAU / 360) * 256} cy={CY + Math.sin((a + 45) * TAU / 360) * 256} r={20} fill="#8c9aa5" stroke="#1b2229" strokeWidth={5} />)}
        <defs><linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" /><stop offset="0.35" stopColor="#d9a548" /><stop offset="0.7" stopColor="#8a5f1f" /><stop offset="1" stopColor="#e9c06a" /></linearGradient>
          <radialGradient id="kn" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff6d6" /><stop offset="0.4" stopColor="#dca94c" /><stop offset="1" stopColor="#5a3c12" /></radialGradient></defs>
        {[[16, 26, '#0b0f13', 0.5], [0, 0, '', 1]].map(([dx, dy, c, o], k) => (
          <g key={k} transform={`translate(${CX + +dx} ${CY + +dy}) rotate(${rot})`} opacity={+o}>
            {Array.from({length: 5}, (_, i) => <g key={i} transform={`rotate(${i * 72})`}>
              <path d="M34 -19L232 -12V12L34 19Z" fill={c ? String(c) : 'url(#br)'} /><circle cx={286} r={36} fill={c ? String(c) : 'url(#kn)'} /><rect x={222} y={-11} width={40} height={22} fill={c ? String(c) : '#b07f30'} />
            </g>)}
            <circle r={218} fill="none" stroke={c ? String(c) : '#6d4a18'} strokeWidth={38} />{!c && <><circle r={222} fill="none" stroke="#d9a548" strokeWidth={24} /></>}
            <circle r={74} fill={c ? String(c) : '#a87a2c'} />
          </g>
        ))}
        <circle cx={CX} cy={CY} r={222} fill="none" stroke="#fff3c9" strokeWidth={7} strokeLinecap="round" strokeDasharray="180 1215" transform={`rotate(${-140 + hl} ${CX} ${CY})`} opacity={0.9} />
        <circle cx={CX} cy={CY} r={60} fill="url(#kn)" stroke="#5a3c12" strokeWidth={4} /><circle cx={CX} cy={CY} r={22} fill="#5a3c12" /><circle cx={CX - 3} cy={CY - 4} r={16} fill="#e9c06a" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 60% 45%,rgba(0,0,0,0) 45%,rgba(6,9,12,.6) 100%)'}} />
    </AbsoluteFill>
  );
};
