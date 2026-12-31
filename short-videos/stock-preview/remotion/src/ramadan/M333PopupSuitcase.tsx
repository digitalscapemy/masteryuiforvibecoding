import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Beg kembara terbuka; bandar kertas timbul berdiri selapis demi selapis dan rebah semula (CSS 3D). */
const BW = 1060, BD = 560;
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const Panel: React.FC<{y: number; w: number; h: number; x?: number; k: number; children: React.ReactNode}> = ({y, w, h, x = 0, k, children}) => (
  <div style={{position: 'absolute', left: BW / 2 + x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotateX(${-90 * k + 0}deg)`, transformStyle: 'preserve-3d'}}><svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{overflow: 'visible', filter: `brightness(${0.72 + 0.28 * k})`}}>{children}</svg></div>
);
const Dome = ({x, y, r, c, e}: {x: number; y: number; r: number; c: string; e: string}) => <g transform={`translate(${x} ${y})`}><path d={`M${-r} 0C${-r * 1.18} ${-r * 0.7} ${-r * 0.4} ${-r * 0.95} 0 ${-r * 1.5}C${r * 0.4} ${-r * 0.95} ${r * 1.18} ${-r * 0.7} ${r} 0Z`} fill={c} /><path d={`M0 0V${-r * 1.5}C${r * 0.4} ${-r * 0.95} ${r * 1.18} ${-r * 0.7} ${r} 0Z`} fill={e} /><path d={`M0 ${-r * 1.48}V${-r * 1.9}`} stroke="#f2b84b" strokeWidth={5} /><circle cy={-r * 1.94} r={7} fill="#f2b84b" /></g>;
export const M333PopupSuitcase: React.FC = () => {
  const t = (useT() + 0.5) % 1, e = 0.5 - 0.5 * Math.cos(TAU * t), k = (d: number) => 0.1 + 0.9 * ease((e - d) / 0.62), yaw = wave(t, 1) * 5;
  const win = (x: number, y: number, c = '#ffe29a', s = 1) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`} d="M-13 22V-6Q-12 -20 0 -28Q12 -20 13 -6V22Z" fill={c} />;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, #c5ecdf, #7cc7b7 60%, #4a9c97)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><radialGradient id="sh"><stop offset="0" stopColor="#123f44" stopOpacity="0.6" /><stop offset="1" stopColor="#123f44" stopOpacity="0" /></radialGradient></defs>
        <path d={`M0 700H${W}V${H}H0Z`} fill="#e9d2a8" /><path d={`M0 700H${W}V712H0Z`} fill="#fff1d2" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 260 - 80} 712L${(i * 260 - 80 - 960) * 1.5 + 960} 1080`} stroke="#c9a874" strokeWidth={4} opacity={0.5} />)}
        <ellipse cx={960} cy={940} rx={800} ry={130} fill="url(#sh)" />
        {[[260, 200, 1], [1650, 150, 0.85], [1500, 330, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`}><path d="M-120 30Q-140 -10 -84 -18Q-60 -74 0 -50Q50 -80 86 -24Q140 -20 120 30Z" fill="#2c7f7c" opacity={0.25} transform="translate(8 14)" /><path d="M-120 30Q-140 -10 -84 -18Q-60 -74 0 -50Q50 -80 86 -24Q140 -20 120 30Z" fill="#f8fffa" /><path d={`M-40 -56V${-y}M50 -56V${-y}`} stroke="#f8fffa" strokeWidth={2.5} opacity={0.6} /></g>)}
      </svg>
      <div style={{position: 'absolute', left: 960 - BW / 2, top: 420, width: BW, height: BD, perspective: 1700, perspectiveOrigin: '50% -46%'}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(64deg) rotateZ(${yaw}deg)`, transformOrigin: '50% 60%'}}>
          {/* penutup beg di belakang */}
          <div style={{position: 'absolute', left: 0, top: -BD, width: BW, height: BD, transformOrigin: '50% 100%', transform: 'rotateX(-104deg)'}}><svg viewBox={`0 0 ${BW} ${BD}`} width={BW} height={BD} style={{overflow: 'visible'}}><rect x={-14} y={-14} width={BW + 28} height={BD + 14} rx={46} fill="#8f2b34" /><rect x={16} y={16} width={BW - 32} height={BD - 24} rx={30} fill="#f3dfb6" />
            {Array.from({length: 40}, (_, i) => <g key={i} transform={`translate(${80 + (i % 8) * 130} ${70 + Math.floor(i / 8) * 108})`} opacity={0.5} fill="none" stroke="#d9a45c" strokeWidth={5}><rect x={-24} y={-24} width={48} height={48} /><rect x={-24} y={-24} width={48} height={48} transform="rotate(45)" /></g>)}
            <path d={`M16 380H${BW - 16}`} stroke="#c8434a" strokeWidth={16} /><g transform={`translate(${BW / 2 - 260} 170) scale(1.2)`}><path d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#f2b84b" /></g></svg></div>
          {/* dasar + dinding */}
          <div style={{position: 'absolute', left: -14, top: -6, width: BW + 28, height: BD + 20, background: '#8f2b34', borderRadius: 40, transform: 'translateZ(-60px)'}} />
          <div style={{position: 'absolute', left: -14, top: BD + 14 - 60, width: BW + 28, height: 60, transformOrigin: '50% 100%', transform: 'rotateX(90deg)', background: 'linear-gradient(#d2484c,#a5323c)', borderRadius: 14}}><div style={{position: 'absolute', left: '50%', top: 12, width: 190, height: 30, marginLeft: -95, border: '10px solid #5a2a2c', borderTop: 'none', borderRadius: '0 0 26px 26px'}} />{[220, BW - 250].map((x) => <div key={x} style={{position: 'absolute', left: x, top: -4, width: 52, height: 42, background: '#f2b84b', borderRadius: 6}} />)}</div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'linear-gradient(#5fb59c,#8fd0a8)', boxShadow: '0 0 0 14px #c8434a'}}><svg viewBox={`0 0 ${BW} ${BD}`} width={BW} height={BD}><path d="M420 560C470 470 640 440 560 330C500 250 520 190 560 110H610C580 200 580 240 650 330C740 450 620 480 600 560Z" fill="#f3dfb6" /><path d="M0 330C160 300 260 380 330 560H0Z" fill="#3f9fb8" /><path d="M20 380q40 -20 80 0t80 0M30 440q40 -20 80 0t80 0t80 0M40 500q40 -20 80 0t80 0t80 0" stroke="#d2f1f2" strokeWidth={8} fill="none" strokeDasharray="60 20" strokeDashoffset={-80 * t * 2} /></svg></div>
          {/* gunung */}
          <Panel y={70} w={1000} h={330} k={k(0)}><path d="M0 330L150 130L240 210L390 30L560 230L680 90L820 220L900 150L1000 330Z" fill="#6a7fb8" /><path d="M390 30L560 230L640 330H470L420 200ZM150 130L240 210L280 330H190ZM680 90L820 220L860 330H730Z" fill="#4f629c" /><path d="M390 30L340 92L380 80L400 110L430 78ZM680 90L646 130L684 122L716 136Z" fill="#fff" /></Panel>
          {/* bandar */}
          <Panel y={190} w={900} h={250} x={-20} k={k(0.08)}>{[[0, 120, 120, '#e58a5a'], [110, 90, 90, '#f0b06a'], [640, 100, 110, '#e58a5a'], [740, 130, 160, '#d9704e']].map(([x, y, w, c], i) => <g key={i}><rect x={x as number} y={y as number} width={w as number} height={250 - (y as number)} fill={c as string} /><path d={`M${x} ${y}h${w}v14h-${w}Z`} fill="#fff1d2" />{win(+x + +w * 0.3, +y + 60)}{win(+x + +w * 0.7, +y + 60, '#8f2b34')}</g>)}</Panel>
          {/* masjid */}
          <Panel y={300} w={620} h={430} x={60} k={k(0.16)}><rect x={96} y={230} width={428} height={200} fill="#fff6e2" /><rect x={310} y={230} width={214} height={200} fill="#ecd9b8" /><Dome x={310} y={232} r={104} c="#2f9f9a" e="#1f7f80" /><Dome x={158} y={236} r={46} c="#2f9f9a" e="#1f7f80" /><Dome x={462} y={236} r={46} c="#2f9f9a" e="#1f7f80" />
            {[30, 566].map((x) => <g key={x}><rect x={x - 24} y={120} width={48} height={310} fill="#fff6e2" /><rect x={x} y={120} width={24} height={310} fill="#ecd9b8" /><rect x={x - 34} y={196} width={68} height={16} fill="#f2b84b" /><rect x={x - 32} y={110} width={64} height={13} fill="#f2b84b" /><Dome x={x} y={110} r={24} c="#2f9f9a" e="#1f7f80" />{win(x, 164, '#8f2b34', 0.8)}</g>)}
            <path d="M252 430V332Q254 280 310 250Q366 280 368 332V430Z" fill="#c8434a" /><path d="M272 430V338Q274 298 310 276Q346 298 348 338V430Z" fill="#ffe29a" />{[140, 200, 420, 480].map((x) => win(x, 340, '#2f9f9a', 1.5))}</Panel>
          {/* palma */}
          {[[-360, 380, 0.24, 1], [400, 390, 0.26, 1.1], [-250, 470, 0.32, 0.8]].map(([x, y, d, s], i) => <Panel key={i} x={x} y={y} w={220} h={280 * s} k={k(d)}><g transform={`translate(110 ${280 * s}) scale(${s})`}><path d="M-10 0Q-6 -100 6 -170H20Q12 -90 12 0Z" fill="#8a5a3a" />{[-190, -156, -122, -90, -58, -24, 10].map((a, q) => <path key={a} transform={`translate(12 -172) rotate(${a + wave(t, 2, q * 0.08 + i * 0.3) * 4})`} d="M0 0C30 -26 80 -22 116 18L96 10L88 24L70 6L58 18L42 2L30 12Z" fill={q % 2 ? '#2f8a5c' : '#52b078'} />)}</g></Panel>)}
          {/* unta + khemah + perahu depan */}
          <Panel x={-130} y={530} w={230} h={170} k={k(0.34)}><path d="M0 170L115 20L230 170Z" fill="#c8434a" /><path d="M115 20L230 170H150Z" fill="#9c2f3c" /><path d="M56 170L115 20L88 170ZM142 170L115 20L174 170Z" fill="#fff1d2" /><path d="M96 170L115 84L134 170Z" fill="#5a2a2c" /><path d="M115 20V0" stroke="#5a2a2c" strokeWidth={6} /></Panel>
          <Panel x={270} y={530} w={280} h={210} k={k(0.36)}><path d="M40 210L52 120C40 80 80 76 96 84C108 40 150 36 164 82C190 84 204 80 214 58L222 26C226 6 262 6 268 28L278 36L262 48L246 46C244 90 226 124 200 130L208 210H192L180 140H84L70 210H56L62 140L54 210Z" fill="#c98f52" /><path d="M96 84C108 40 150 36 164 82L172 118H88Z" fill="#c8434a" /><path d="M90 104H170" stroke="#f2b84b" strokeWidth={8} strokeDasharray="10 7" /><circle cx={252} cy={24} r={4} fill="#3a2020" /></Panel>
          <Panel x={-420} y={530} w={180} h={170} k={k(0.3)}><path d="M10 120H170C160 160 130 170 90 170C50 170 20 160 10 120Z" fill="#8a5a3a" /><path d="M20 108L130 4Q120 70 150 108Z" fill="#fff6e2" /><path d="M14 114L136 0" stroke="#5a2a2c" strokeWidth={6} /></Panel>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 26}, (_, i) => { const u = (i * 0.618 + t) % 1, x = 960 + ((i * 197) % 1000) - 500 + wave(u, 1, i * 0.3) * 30, y = 640 - u * 560, s = 5 + (i % 4) * 3; return <path key={i} transform={`translate(${x} ${y}) rotate(${45 * u}) scale(${Math.sin(u * Math.PI)})`} d={`M0 ${-s * 2}L${s * 0.5} ${-s * 0.5}L${s * 2} 0L${s * 0.5} ${s * 0.5}L0 ${s * 2}L${-s * 0.5} ${s * 0.5}L${-s * 2} 0L${-s * 0.5} ${-s * 0.5}Z`} fill={i % 2 ? '#fff6d8' : '#f2b84b'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
