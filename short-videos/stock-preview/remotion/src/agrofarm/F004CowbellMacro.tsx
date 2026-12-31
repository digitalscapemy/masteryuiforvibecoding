import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Loceng tembaga berayun pada tali kulit dalam kandang gelap; kilau logam bergerak ikut sudut. */
const PX = 690, PY = -120;
const DUST = (() => { const r = mulberry32(4); return Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 1.2 + r() * 3.4, p: r(), k: 1 + Math.floor(r() * 2)})); })();
const STRAW = (() => { const r = mulberry32(8); return Array.from({length: 190}, () => ({x: r() * (W + 200) - 100, y: 985 + r() * 130, l: 90 + r() * 200, a: -28 + r() * 56 + (r() > 0.5 ? 180 : 0), c: ['#8a5a22', '#b47a30', '#5f3b16', '#d59a45', '#43290f'][Math.floor(r() * 5)], w: 4 + r() * 6})); })();
const BELL = 'M-96 0C-120 6 -132 40 -138 92L-196 420C-204 462 -224 482 -238 500C-120 540 120 540 238 500C224 482 204 462 196 420L138 92C132 40 120 6 96 0C40 -12 -40 -12 -96 0Z';

export const F004CowbellMacro: React.FC = () => {
  const t = useT(), a = 13 * wave(t, 3), lag = 21 * wave(t, 3, -0.09), hx = a / 13;
  return (
    <AbsoluteFill style={{background: '#120b08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f4bg" cx="0.78" cy="0.3" r="0.9"><stop offset="0" stopColor="#6b4022" /><stop offset="0.45" stopColor="#2e1a10" /><stop offset="1" stopColor="#0c0706" /></radialGradient>
          <linearGradient id="f4beam" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf8a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></linearGradient>
          <linearGradient id="f4cu" gradientTransform={`translate(${0.1 * hx} 0)`}><stop offset="0" stopColor="#2a0f07" /><stop offset="0.13" stopColor="#7a3015" /><stop offset="0.24" stopColor="#c8672f" /><stop offset="0.31" stopColor="#ffd9a6" /><stop offset="0.38" stopColor="#dd8242" /><stop offset="0.58" stopColor="#8d3b1b" /><stop offset="0.78" stopColor="#4a1b0c" /><stop offset="0.9" stopColor="#e08a48" /><stop offset="1" stopColor="#5c230f" /></linearGradient>
          <linearGradient id="f4v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0cf" stopOpacity="0.4" /><stop offset="0.2" stopColor="#fff" stopOpacity="0" /><stop offset="0.75" stopColor="#1b0804" stopOpacity="0" /><stop offset="1" stopColor="#1b0804" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="f4lea"><stop offset="0" stopColor="#2b140b" /><stop offset="0.25" stopColor="#8b4f28" /><stop offset="0.6" stopColor="#6a3719" /><stop offset="1" stopColor="#241008" /></linearGradient>
          <linearGradient id="f4iron"><stop offset="0" stopColor="#20191a" /><stop offset="0.35" stopColor="#b9a79a" /><stop offset="1" stopColor="#30262a" /></linearGradient>
          <radialGradient id="f4clap" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#d8bfa4" /><stop offset="0.5" stopColor="#6d574c" /><stop offset="1" stopColor="#1a1213" /></radialGradient>
          <radialGradient id="f4glow"><stop offset="0" stopColor="#ff9d4d" stopOpacity="0.35" /><stop offset="1" stopColor="#ff9d4d" stopOpacity="0" /></radialGradient>
          <linearGradient id="f4fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0706" stopOpacity="0" /><stop offset="1" stopColor="#0c0706" stopOpacity="0.8" /></linearGradient>
          <clipPath id="f4c"><path d={BELL} /></clipPath>
          <filter id="f4b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#f4bg)" />
        {/* dinding papan + celah cahaya */}
        <g filter="url(#f4b)">{Array.from({length: 11}, (_, i) => <g key={i}><rect x={i * 184 - 30} y={-20} width={174} height={1000} fill={i % 2 ? '#3a2114' : '#2f1a10'} opacity={0.75} /><rect x={i * 184 + 145} y={-20} width={i % 3 === 1 ? 12 : 5} height={1000} fill={i > 5 ? '#ffd08a' : '#b06a33'} opacity={i > 4 ? 0.8 : 0.3} /></g>)}</g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1960 - i * 210} -40L${2050 - i * 210} -40L${1010 - i * 230 + 30 * wave(t, 1, i / 4)} 1100L${700 - i * 230 + 30 * wave(t, 1, i / 4)} 1100Z`} fill="url(#f4beam)" opacity={0.34 + 0.12 * wave(t, 1, i * 0.27)} />)}
        <ellipse cx={PX + 200} cy={560} rx={620} ry={520} fill="url(#f4glow)" />
        {/* bayang atas jerami */}
        {STRAW.map((s, i) => <path key={i} d={`M0 0Q${s.l / 2} ${-s.w * 2} ${s.l} 0`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" />)}
        <ellipse cx={PX - a * 20} cy={1030} rx={330} ry={50} fill="#080303" opacity={0.65} />
        <rect y={880} width={W} height={200} fill="url(#f4fade)" />
        <g transform={`translate(${PX} ${PY}) rotate(${a})`}>
          {/* tali kulit */}
          <path d="M-62 -60C-66 130 -58 260 -70 400L70 400C58 260 66 130 62 -60Z" fill="url(#f4lea)" />
          <path d="M-46 -60C-50 130 -42 260 -52 392M46 -60C50 130 42 260 52 392" stroke="#e3a869" strokeWidth={4} strokeDasharray="17 11" fill="none" opacity={0.85} />
          {[150, 215, 280].map((y) => <g key={y}><ellipse cy={y} rx={9} ry={11} fill="#120805" /><path d={`M-8 ${y + 7}A9 11 0 0 0 8 ${y + 7}`} stroke="#c98a55" strokeWidth={2.5} fill="none" /></g>)}
          <rect x={-88} y={300} width={176} height={84} rx={14} fill="none" stroke="url(#f4iron)" strokeWidth={17} /><path d="M0 306V380" stroke="url(#f4iron)" strokeWidth={12} strokeLinecap="round" />
          <g transform={`translate(0 400) rotate(${a * 0.35})`}>
            {/* gelang */}
            <path d="M-54 42C-54 -46 54 -46 54 42" stroke="#230d07" strokeWidth={36} fill="none" /><path d="M-54 42C-54 -46 54 -46 54 42" stroke="#c66a35" strokeWidth={22} fill="none" /><path d="M-50 20C-42 -34 20 -36 36 -14" stroke="#ffe0b0" strokeWidth={6} fill="none" strokeLinecap="round" />
            <g transform="translate(0 34)">
              {/* anak loceng di belakang bibir */}
              <g transform={`rotate(${lag - a} 0 60)`}><path d="M-9 300L-14 560H14L9 300Z" fill="url(#f4iron)" /><circle cy={572} r={46} fill="url(#f4clap)" /></g>
              <path d={BELL} fill="url(#f4cu)" /><path d={BELL} fill="url(#f4v)" />
              <g clipPath="url(#f4c)">
                <path d="M-150 118C-60 142 60 142 150 118M-154 140C-60 164 60 164 154 140" stroke="#3b1408" strokeWidth={6} fill="none" /><path d="M-150 124C-60 148 60 148 150 124" stroke="#ffcf9a" strokeWidth={2.6} fill="none" opacity={0.8} />
                <path d="M-206 408C-90 440 90 440 206 408M-212 440C-90 472 90 472 212 440" stroke="#3b1408" strokeWidth={7} fill="none" /><path d="M-206 415C-90 447 90 447 206 415" stroke="#ffcf9a" strokeWidth={2.8} fill="none" opacity={0.8} />
                {/* ukiran daun gandum */}
                {[-1, 0, 1].map((q) => <g key={q} transform={`translate(${q * 104} ${280 - Math.abs(q) * 8}) rotate(${q * -6}) scale(${1 - Math.abs(q) * 0.12} 1)`}><path d="M0 92C-4 30 4 -30 0 -84" stroke="#36120700" strokeWidth={6} fill="none" /><path d="M0 92V-84" stroke="#3a1409" strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M0 ${40 - i * 28}C-14 ${34 - i * 28} -32 ${10 - i * 28} -26 ${-10 - i * 28}C-8 ${-2 - i * 28} 0 ${14 - i * 28} 0 ${40 - i * 28}C14 ${34 - i * 28} 32 ${10 - i * 28} 26 ${-10 - i * 28}C8 ${-2 - i * 28} 0 ${14 - i * 28} 0 ${40 - i * 28}`} fill="#4a1a0b" stroke="#f2a869" strokeWidth={2.2} /></g>)}</g>)}
                {Array.from({length: 46}, (_, i) => <ellipse key={i} cx={-190 + ((i * 97) % 380)} cy={30 + ((i * 173) % 450)} rx={9 + (i % 4) * 4} ry={7 + (i % 3) * 3} fill={i % 2 ? '#ffd9a6' : '#2c0f06'} opacity={0.1} />)}
                {/* patina hijau halus */}
                <path d="M-230 500C-160 440 -150 470 -110 452C-60 470 0 462 60 474C130 452 160 470 230 500V540H-230Z" fill="#5fae93" opacity={0.2} />
              </g>
              <path d="M-238 500C-120 540 120 540 238 500C240 516 226 524 214 528C100 556 -100 556 -214 528C-226 524 -240 516 -238 500Z" fill="#7a3216" /><path d="M-234 504C-120 544 40 544 120 532" stroke="#ffd19a" strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d="M-126 60C-140 170 -166 310 -188 420" stroke="#fff0d0" strokeWidth={7} fill="none" opacity={0.35 + 0.25 * hx} strokeLinecap="round" />
            </g>
          </g>
        </g>
        {DUST.map((d, i) => { const y = (d.y - d.k * t * H + 2 * H) % H, o = Math.sin((y / H) * Math.PI); return <circle key={i} cx={d.x + 40 * wave(t, 1, d.p)} cy={y} r={d.s} fill="#ffd9a0" opacity={o * (0.3 + 0.3 * Math.sin(TAU * (d.k * t + d.p))) * (0.35 + 0.65 * (d.x / W))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
