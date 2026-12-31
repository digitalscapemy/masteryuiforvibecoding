import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro bezel laptop: penutup webcam meluncur menutup dan membuka kanta, LED merah jadi hijau. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (6 * k - 15) + 10); };
const LX = 640, LY = 470;
const DUST = (() => { const r = mulberry32(4); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 860, r: 0.6 + r() * 1.6, o: 0.08 + r() * 0.25})); })();

export const Y302WebcamSlider: React.FC = () => {
  const t = useT(), close = ss(0.14, 0.34, t) - ss(0.7, 0.9, t), sx = LX + 430 * (1 - close), safe = close;
  const led = safe > 0.95 ? '#3dff9a' : safe < 0.05 ? '#ff3b4e' : '#ffb13d';
  const gx = wave(t, 1) * 26;
  return (
    <AbsoluteFill style={{background: '#15181c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a5058" /><stop offset="0.45" stopColor="#2a2e34" /><stop offset="1" stopColor="#14161a" /></linearGradient>
          <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d1d9" /><stop offset="0.5" stopColor="#7b838c" /><stop offset="1" stopColor="#3b4047" /></linearGradient>
          <linearGradient id="slot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050607" /><stop offset="0.75" stopColor="#121417" /><stop offset="1" stopColor="#24282d" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b949e" /><stop offset="0.12" stopColor="#5b636c" /><stop offset="0.8" stopColor="#383d44" /><stop offset="1" stopColor="#1d2024" /></linearGradient>
          <radialGradient id="ring"><stop offset="0.72" stopColor="#0a0b0d" /><stop offset="0.8" stopColor="#50565e" /><stop offset="0.86" stopColor="#1a1c20" /><stop offset="0.95" stopColor="#7d858f" /><stop offset="1" stopColor="#15171a" /></radialGradient>
          <radialGradient id="glass" cx="0.4" cy="0.36" r="0.7"><stop offset="0" stopColor="#5a7dff" /><stop offset="0.22" stopColor="#2b2f8f" /><stop offset="0.5" stopColor="#1b0f3d" /><stop offset="0.8" stopColor="#07060f" /><stop offset="1" stopColor="#1f3a52" /></radialGradient>
          <radialGradient id="iris"><stop offset="0" stopColor="#000" /><stop offset="0.55" stopColor="#0a0512" /><stop offset="0.8" stopColor="#5a1f78" stopOpacity="0.8" /><stop offset="1" stopColor="#2f6aa8" stopOpacity="0" /></radialGradient>
          <radialGradient id="ledg"><stop offset="0" stopColor={led} stopOpacity="0.85" /><stop offset="0.25" stopColor={led} stopOpacity="0.32" /><stop offset="1" stopColor={led} stopOpacity="0" /></radialGradient>
          <linearGradient id="scrn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f7a8c" /><stop offset="0.5" stopColor="#39b6a6" /><stop offset="1" stopColor="#1d4a73" /></linearGradient>
          <linearGradient id="spill" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4fe0cf" stopOpacity="0.35" /><stop offset="1" stopColor="#4fe0cf" stopOpacity="0" /></linearGradient>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff4a5a" stopOpacity="0.42" /><stop offset="1" stopColor="#ff4a5a" stopOpacity="0" /></linearGradient>
          <radialGradient id="shd"><stop offset="0.5" stopColor="#000" stopOpacity="0.75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.09" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="lens"><circle cx={LX} cy={LY} r={168} /></clipPath><clipPath id="slc"><rect x={390} y={240} width={960} height={460} rx={150} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bz)" />
        <rect width={W} height={74} fill="url(#top)" /><rect y={74} width={W} height={5} fill="#0c0d0f" /><rect y={79} width={W} height={3} fill="#6d757e" opacity={0.5} />
        {DUST.map((d, i) => <circle key={i} cx={d.x} cy={d.y + 82} r={d.r} fill="#cfd6dd" opacity={d.o} />)}
        <rect x={-300 + gx * 14} y={82} width={900} height={800} fill="url(#gl)" transform="skewX(-24)" />
        {/* skrin di bawah */}
        <rect y={600} width={W} height={280} fill="url(#spill)" opacity={0.8 + 0.15 * wave(t, 2)} />
        <rect y={878} width={W} height={12} fill="#060708" /><rect y={890} width={W} height={190} fill="url(#scrn)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={120 + i * 200} y={930 + (i % 2) * 44} width={90 + ((i * 53) % 80)} height={18} rx={9} fill="#d9fff8" opacity={0.28 + 0.2 * wave(t, 2, i * 0.13)} />)}
        <rect y={890} width={W} height={5} fill="#c9fff6" opacity={0.7} />
        {/* alur dan kanta */}
        <rect x={384} y={234} width={972} height={472} rx={156} fill="#777f88" opacity={0.35} /><rect x={390} y={240} width={960} height={460} rx={150} fill="url(#slot)" />
        <circle cx={LX} cy={LY} r={205} fill="url(#ring)" /><circle cx={LX} cy={LY} r={168} fill="url(#glass)" />
        <g clipPath="url(#lens)">
          <circle cx={LX} cy={LY} r={110 - 8 * wave(t, 3)} fill="url(#iris)" />
          {[142, 124, 100].map((q, i) => <circle key={q} cx={LX} cy={LY} r={q} fill="none" stroke={['#5f8dff', '#b46bff', '#3fd0c9'][i]} strokeWidth={3} opacity={0.4} />)}
          <ellipse cx={LX - 58 + gx * 0.5} cy={LY - 66} rx={46} ry={28} fill="#dfe9ff" opacity={0.75} transform={`rotate(-38 ${LX - 58} ${LY - 66})`} /><circle cx={LX + 62 - gx * 0.5} cy={LY + 66} r={13} fill="#a9d8ff" opacity={0.6} />
          <path d={`M${LX - 130} ${LY + 90}Q${LX} ${LY + 165} ${LX + 130} ${LY + 90}Q${LX} ${LY + 128} ${LX - 130} ${LY + 90}`} fill="#54e3d2" opacity={0.35} />
        </g>
        {/* gelongsor */}
        <g clipPath="url(#slc)">
          <ellipse cx={sx - 14} cy={LY + 16} rx={262} ry={236} fill="url(#shd)" />
          <rect x={sx - 226} y={LY - 214} width={452} height={428} rx={132} fill="url(#sl)" /><rect x={sx - 222} y={LY - 210} width={444} height={420} rx={128} fill="none" stroke="#b9c2cb" strokeWidth={3} opacity={0.5} />
          {Array.from({length: 7}, (_, i) => <g key={i}><rect x={sx - 96 + i * 30} y={LY - 96} width={12} height={192} rx={6} fill="#17191d" /><rect x={sx - 84 + i * 30} y={LY - 94} width={3} height={188} rx={1.5} fill="#a5afb9" opacity={0.65} /></g>)}
        </g>
        <rect x={390} y={240} width={960} height={460} rx={150} fill="none" stroke="#000" strokeWidth={5} opacity={0.7} />
        {/* LED */}
        <circle cx={262} cy={LY} r={230} fill="url(#ledg)" opacity={0.75 + 0.2 * wave(t, 5)} /><circle cx={262} cy={LY} r={21} fill="#0a0b0c" /><circle cx={262} cy={LY} r={14} fill={led} /><circle cx={257} cy={LY - 5} r={4} fill="#fff" opacity={0.85} />
        {/* mikrofon */}
        {[1480, 1530, 1580].map((x) => <g key={x}><circle cx={x} cy={LY} r={10} fill="#060708" /><path d={`M${x - 9} ${LY + 5}A10 10 0 0 0 ${x + 9} ${LY + 5}`} stroke="#79828c" strokeWidth={2} fill="none" /></g>)}
        <path d={`M${LX - 150} ${LY + 60}L${LX - 420} 878H${LX + 420}L${LX + 150} ${LY + 60}Z`} fill="url(#cone)" opacity={(1 - safe) * (0.55 + 0.2 * wave(t, 4))} clipPath="none" />
      </svg>
    </AbsoluteFill>
  );
};
