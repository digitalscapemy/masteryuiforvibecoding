import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kalendar meja CSS 3D: halaman bergambar terbalik satu demi satu melalui gelang, tanpa nombor. */
const PW = 700, PH = 520;
const BG = ['#ff9f7a', '#7a63c9', '#2fa39a', '#f5bf4f', '#e8638c'];
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const Motif: React.FC<{k: number; t: number}> = ({k, t}) => {
  const c = '#fff6e6', d = '#3a2458';
  return (
    <g transform={`translate(${PW / 2} 250)`}>
      <circle r={168} fill="#fff" opacity={0.16} />
      {k === 0 && <><path d="M44 -128A134 134 0 1 0 44 128A106 106 0 1 1 44 -128Z" fill={c} /><path transform={`translate(72 -10) rotate(${wave(t, 1) * 12})`} d="M0 -46L12 -15L45 -14L19 6L28 38L0 19L-28 38L-19 6L-45 -14L-12 -15Z" fill="#ffd45e" /></>}
      {k === 1 && <g transform={`rotate(${wave(t, 2) * 4} 0 -160)`}><path d="M0 -160V-124" stroke={c} strokeWidth={7} /><path d="M-32 -96C-30 -122 30 -122 32 -96L56 -66H-56Z" fill="#ffd45e" /><path d="M-56 -66H56L40 78H-40Z" fill={c} /><path d="M-34 -50H34L24 62H-24Z" fill="#ffb347" /><path d="M0 -44C22 -8 20 22 0 44C-20 22 -22 -8 0 -44Z" fill="#fff3c4" /><path d="M-52 78H52L34 108H-34Z" fill="#ffd45e" /></g>}
      {k === 2 && <><path d="M-150 34C-130 110 130 110 150 34Z" fill={c} /><ellipse cy={34} rx={150} ry={24} fill="#dff3ea" />{[[-86, 14, 12], [-30, 6, -14], [34, 8, 10], [90, 14, -10], [-58, -26, -8], [4, -34, 14], [62, -24, 20], [-20, -66, 8], [32, -64, -14]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={38} ry={21} fill="#7a3216" /><path d="M-22 -6C-6 -16 16 -14 26 -4" stroke="#e59a58" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</>}
      {k === 3 && <><path d="M-140 110V20H-84C-92 -50 -34 -70 0 -118C34 -70 92 -50 84 20H140V110Z" fill={c} /><path d="M-84 20C-92 -50 -34 -70 0 -118C34 -70 92 -50 84 20Z" fill={d} /><path d="M-26 110V62C-26 40 -8 32 0 18C8 32 26 40 26 62V110Z" fill={d} /><path d="M-126 20V-60L-112 -88L-98 -60V20ZM98 20V-60L112 -88L126 -60V20Z" fill="#e8638c" /><path d="M6 -160A17 17 0 1 0 6 -130A13 13 0 1 1 6 -160Z" fill={d} /></>}
      {k === 4 && <>{[0, 1].map((i) => <g key={i} transform={`translate(${i ? 58 : -50} ${i ? 20 : -14}) rotate(${i ? 12 : -10})`}><path d="M0 -96L78 0L0 96L-78 0Z" fill={i ? '#ffd45e' : '#7fd08a'} />{[-1, 0, 1].map((q) => <g key={q}><path d={`M${-52 + q * 0} ${-32 + (q + 1) * 32}L${26} ${-64 + (q + 1) * 32}`} stroke={i ? '#e59a2f' : '#3f9a58'} strokeWidth={14} transform={`translate(${q * 13} 0)`} /></g>)}<path d="M0 -96L78 0L0 96L-78 0Z" fill="none" stroke={c} strokeWidth={8} /><path d="M0 96C-10 126 -24 136 -34 152M0 96C8 124 14 136 26 150" stroke={i ? '#ffd45e' : '#7fd08a'} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</>}
    </g>
  );
};
const Page: React.FC<{k: number; t: number}> = ({k, t}) => (
  <svg width={PW} height={PH} viewBox={`0 0 ${PW} ${PH}`} style={{position: 'absolute', borderRadius: 18}}>
    <rect width={PW} height={PH} fill={BG[k]} /><path d={`M0 ${PH}V${PH - 70}C160 ${PH - 130} 320 ${PH - 20} 480 ${PH - 80}C580 ${PH - 116} 650 ${PH - 90} ${PW} ${PH - 100}V${PH}Z`} fill="#fff" opacity={0.2} /><Motif k={k} t={t} />
    {Array.from({length: 5}, (_, i) => <circle key={i} cx={PW / 2 + (i - 2) * 44} cy={PH - 42} r={i === k ? 13 : 8} fill="#fff6e6" opacity={i === k ? 1 : 0.55} />)}
    {Array.from({length: 13}, (_, i) => <circle key={i} cx={50 + i * 50} cy={20} r={9} fill="#2c1a45" opacity={0.55} />)}
  </svg>
);

export const M274PageFlipCalendar: React.FC = () => {
  const t = useT();
  const q = t * 5, k = Math.floor(q) % 5, p = ss(((q % 1) - 0.42) / 0.5), a = p * 212, nxt = (k + 1) % 5;
  const face: React.CSSProperties = {position: 'absolute', width: PW, height: PH, backfaceVisibility: 'hidden', borderRadius: 18, overflow: 'hidden'};
  const lay = (z: number, c: string) => <div key={z} style={{position: 'absolute', width: PW, height: PH, background: c, borderRadius: 18, transform: `translateZ(${z}px)`}} />;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#ffe3d1 0%,#ffd0bd 58%,#f0a893 58.2%,#e08f80 100%)', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="s"><stop offset="0" stopColor="#5a2348" stopOpacity="0.55" /><stop offset="1" stopColor="#5a2348" stopOpacity="0" /></radialGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0.1" /></linearGradient><linearGradient id="v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d78dd" /><stop offset="0.35" stopColor="#c0b0f5" /><stop offset="1" stopColor="#5b45a6" /></linearGradient></defs>
        <g transform={`translate(${wave(t, 1) * 26} 0) skewX(-14)`} opacity={0.55}>{[0, 1].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={420 + i * 230} y={60 + j * 270} width={210} height={250} fill="url(#w)" />))}</g>
        <ellipse cx={1290} cy={905} rx={560} ry={74} fill="url(#s)" />
        {/* pasu kecil + dahan kering */}
        <ellipse cx={470} cy={912} rx={150} ry={24} fill="url(#s)" />{[-28, -8, 14, 34].map((r, i) => <g key={i} transform={`translate(470 700) rotate(${r + wave(t, 1, i * 0.2) * 2})`}><path d="M0 0C-6 -90 8 -170 0 -280" stroke="#8a5566" strokeWidth={6} fill="none" />{Array.from({length: 7}, (_, j) => <ellipse key={j} cx={(j % 2 ? 17 : -17)} cy={-110 - j * 26} rx={17} ry={11} transform={`rotate(${j % 2 ? -34 : 34} ${j % 2 ? 17 : -17} ${-110 - j * 26})`} fill={j % 3 ? '#fff0e2' : '#ffb9a3'} />)}</g>)}<path d="M430 690H510C506 730 560 770 560 830C560 890 520 912 470 912C420 912 380 890 380 830C380 770 434 730 430 690Z" fill="url(#v)" />
      </svg>
      <div style={{position: 'absolute', left: 1300 - PW / 2, top: 330, width: PW, height: PH, perspective: 2100, perspectiveOrigin: '40% -10%'}}>
        <div style={{position: 'absolute', width: PW, height: PH, transformStyle: 'preserve-3d', transform: `rotateY(${-20 + wave(t, 1) * 2.4}deg) rotateX(9deg)`}}>
          {/* kaki belakang dan alas depan */}
          <div style={{position: 'absolute', width: PW, height: PH + 30, transformOrigin: '50% 0', transform: 'rotateX(-44deg)', background: 'linear-gradient(#4a3280,#2f1d5c)', borderRadius: 18}} />
          <div style={{position: 'absolute', left: -16, top: -14, width: PW + 32, height: PH + 58, background: 'linear-gradient(120deg,#6a4fb5,#4a3280)', borderRadius: 26, transform: 'translateZ(-3px)'}} />
          {[0, 2, 4].map((z) => lay(z, z === 4 ? '#fff6ea' : '#e9d9cf'))}
          <div style={{...face, transform: 'translateZ(6px)'}}><Page k={nxt} t={t} /><div style={{position: 'absolute', inset: 0, background: '#2c1a45', opacity: 0.4 * Math.sin(Math.PI * Math.min(1, p * 1.3)) * (1 - p)}} /></div>
          <div style={{position: 'absolute', width: PW, height: PH, transformStyle: 'preserve-3d', transformOrigin: '50% 2px', transform: `translateZ(6.2px) rotateX(${a}deg)`, opacity: a > 205 ? (212 - a) / 7 : 1}}>
            <div style={face}><Page k={k} t={t} /><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.5))', opacity: Math.sin(Math.PI * Math.min(1, p * 2))}} /></div>
            <div style={{...face, transform: 'rotateX(180deg)', background: 'linear-gradient(#fff6ea,#ecd6c8)'}} />
          </div>
          {Array.from({length: 13}, (_, i) => <div key={i} style={{position: 'absolute', left: 43 + i * 50, top: -26, width: 14, height: 52, borderRadius: 9, border: '5px solid #ffdf9b', borderBottomColor: '#c98f3a', boxSizing: 'border-box', transform: 'translateZ(14px)'}} />)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
