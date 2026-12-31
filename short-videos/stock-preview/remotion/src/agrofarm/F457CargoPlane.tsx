import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Papercut: kapal terbang kargo gemuk penuh buah melintasi awan kertas berlapis di atas petak ladang. */
const Sh: React.FC<{d: string; f: string; dx?: number; dy?: number; o?: number; e?: number}> = ({d, f, dx = 10, dy = 14, o = 0.2, e = 0.35}) => <><path d={d} fill="#10284d" opacity={o} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeWidth={2.5} opacity={e} /></>;
const cloud = (w: number, h: number) => `M${-w} ${h}C${-w * 1.15} ${h * 0.2} ${-w * 0.85} ${-h * 0.1} ${-w * 0.66} ${h * 0.05}C${-w * 0.62} ${-h * 0.75} ${-w * 0.18} ${-h * 0.95} ${-w * 0.02} ${-h * 0.4}C${w * 0.12} ${-h * 0.85} ${w * 0.55} ${-h * 0.7} ${w * 0.55} ${-h * 0.05}C${w * 0.82} ${-h * 0.25} ${w * 1.12} ${h * 0.25} ${w} ${h}Z`;
const Pine: React.FC = () => <g><Sh d="M-26 -20C-34 20 -22 54 0 56C22 54 34 20 26 -20C16 -36 -16 -36 -26 -20Z" f="#f5ab35" dx={4} dy={5} /><path d="M-24 0L10 -30M-26 24L26 -22M-14 48L29 8M24 0L-10 -30M26 24L-26 -22M14 48L-29 8" stroke="#c9761b" strokeWidth={4} /><path d="M0 -28C-30 -40 -40 -60 -38 -74C-22 -64 -14 -54 -8 -46C-12 -70 -4 -86 2 -96C10 -82 12 -64 8 -46C16 -58 28 -66 40 -70C38 -50 26 -36 0 -28Z" fill="#2f8f6b" /></g>;
const Ban: React.FC = () => <g><Sh d="M-46 -30C-40 20 0 48 56 36L60 26C20 26 -14 4 -28 -36L-42 -40Z" f="#ffd447" dx={4} dy={5} /><path d="M-38 -24C-28 12 6 32 50 32" stroke="#e0a51e" strokeWidth={4} fill="none" /></g>;
const App: React.FC<{c: string}> = ({c}) => <g><Sh d="M0 -18C24 -34 44 -14 36 14C30 38 12 42 0 36C-12 42 -30 38 -36 14C-44 -14 -24 -34 0 -18Z" f={c} dx={4} dy={5} /><path d="M0 -16C0 -30 4 -36 10 -42" stroke="#6b3a24" strokeWidth={5} fill="none" /><path d="M6 -30C16 -46 32 -44 38 -38C30 -26 16 -22 6 -30Z" fill="#2f8f6b" /></g>;
const LAY: [number, number, number, number, string, number, number][] = [ // x,y,w,h,warna,laju,lapis
  [200, 250, 210, 80, '#dff1fb', 1, 0], [1120, 170, 260, 90, '#dff1fb', 1, 0], [1700, 330, 190, 70, '#dff1fb', 1, 0],
  [560, 880, 330, 120, '#f2f9fd', 2, 1], [1640, 840, 300, 110, '#f2f9fd', 2, 1],
];

export const F457CargoPlane: React.FC = () => {
  const t = useT(), PER = 2500;
  const by = 22 * wave(t, 1) + 6 * wave(t, 3), br = 1.6 * wave(t, 1, 0.2) - 3;
  const pan = (x: number, k: number) => ((((x - t * k * PER) % PER) + PER) % PER) - 380;
  return (
    <AbsoluteFill style={{background: '#7cc4e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f9fd4" /><stop offset="0.7" stopColor="#a5dbf0" /><stop offset="1" stopColor="#d3f0f2" /></linearGradient>
          <clipPath id="door"><path d="M-120 20H190V104C190 120 180 128 164 128H-94C-110 128 -120 120 -120 104Z" /></clipPath>
          <pattern id="pp" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M8 20l14 5M60 12l10 -7M34 60l16 3M76 70l-9 10M14 78l9 -6" stroke="#fff" strokeWidth="1.6" opacity="0.22" /><path d="M40 30l9 7M70 44l12 -3M6 50l8 6" stroke="#123" strokeWidth="1.6" opacity="0.07" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        {/* sinar kertas */}
        <g transform={`rotate(${6 * wave(t, 1)} 1650 -120)`}>{Array.from({length: 9}, (_, i) => <path key={i} d="M1650 -120L1500 2800L1800 2800Z" transform={`rotate(${-58 + i * 17} 1650 -120)`} fill="#fff" opacity={0.09} />)}</g>
        {LAY.filter((l) => l[6] === 0).map(([x, y, w, h, c, k], i) => <g key={i} transform={`translate(${pan(x, k)} ${y})`}><Sh d={cloud(w, h)} f={c} dx={8} dy={10} o={0.12} /></g>)}
        {/* bumi ladang berlapis */}
        {[0, 1].map((n) => <g key={n} transform={`translate(${n * 2400 - ((t * 2400) % 2400)} 0)`}>
          <Sh d="M-4 860C200 790 420 800 640 850C900 906 1080 800 1320 800C1560 800 1720 880 1960 870C2140 862 2260 830 2404 860V1090H-4Z" f="#8fd0a8" dx={0} dy={-12} o={0.13} e={0} />
          {Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${60 + i * 212} ${880 + ((i * 53) % 40)})`}><path d="M0 0L150 -26L178 22L20 46Z" fill={['#f7d774', '#57b08a', '#f2a65a', '#c5e59a'][i % 4]} /><path d="M20 4L36 38M52 -4L70 34M86 -10L104 30M118 -16L140 26" stroke="#fff" strokeWidth={4} opacity={0.4} /></g>)}
          <Sh d="M-4 960C240 900 500 930 760 970C1040 1010 1300 930 1560 930C1820 930 2100 1010 2404 960V1090H-4Z" f="#4fae8b" dx={0} dy={-12} o={0.16} e={0} />
        </g>)}
        {/* kapal terbang */}
        <g transform={`translate(830 ${470 + by}) rotate(${br}) scale(1.22)`}>
          <Sh d="M-380 -60L-470 -210H-386L-262 -70Z" f="#ff7d6b" /><Sh d="M-430 -30L-520 -70H-440L-330 -34Z" f="#e85d56" dx={6} dy={8} />
          <Sh d="M-420 -46C-300 -96 -160 -130 60 -130C230 -130 340 -80 372 -10C396 44 330 110 190 132C40 154 -170 130 -260 70C-330 30 -390 -10 -420 -46Z" f="#fffaf0" dx={14} dy={20} />
          <path d="M-352 -14C-240 56 -110 90 60 92C210 94 340 74 376 20C378 70 310 116 190 132C40 154 -170 130 -260 70C-300 46 -330 14 -352 -14Z" fill="#ff7d6b" /><path d="M-352 -14C-240 56 -110 90 60 92C210 94 340 74 376 20" stroke="#ffd447" strokeWidth={11} fill="none" />
          <Sh d="M262 -84C312 -66 346 -36 358 -4H268C258 -4 252 -10 252 -20V-74C252 -82 256 -86 262 -84Z" f="#2f7fb8" dx={4} dy={5} /><path d="M270 -70L300 -58L282 -8H266Z" fill="#a7dcf2" />
          {[-240, -190].map((x) => <g key={x}><circle cx={x} cy={-52} r={17} fill="#2f7fb8" /><path d={`M${x - 9} -58a11 11 0 0 1 10 -7`} stroke="#a7dcf2" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
          {/* petak kargo */}
          <path d="M-132 -88H204V6C204 14 198 18 190 18H-118C-126 18 -132 14 -132 6Z" fill="#c9553f" transform="translate(0 0)" /><g clipPath="url(#cg)"><clipPath id="cg"><path d="M-124 -80H196V10H-124Z" /></clipPath><path d="M-124 -80H196V10H-124Z" fill="#7d2e3c" />
            {[[-84, -6, 0], [-20, 4, 1], [44, -8, 2], [104, 6, 0], [160, -4, 1], [-54, -26, 3], [76, -30, 3], [14, -30, 1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 3, i * 0.17)}) rotate(${(i * 47) % 40 - 20 + 5 * wave(t, 2, i * 0.13)}) scale(0.86)`}>{k === 0 ? <Pine /> : k === 1 ? <App c={i % 2 ? '#e8453c' : '#8cc63f'} /> : k === 2 ? <Ban /> : <App c="#ff9a3c" />}</g>)}</g>
          <path d="M-124 -14H196M-124 -46H196M-74 -80V10M-20 -80V10M34 -80V10M88 -80V10M142 -80V10" stroke="#fffaf0" strokeWidth={4} opacity={0.75} /><path d="M-128 -84H200V14H-128Z" fill="none" stroke="#fffaf0" strokeWidth={9} />
          {/* sayap */}
          <Sh d="M-30 34H150L20 196C6 212 -40 214 -58 200Z" f="#ffd447" dx={12} dy={20} /><path d="M-10 60H110M-24 106H76M-38 152H40" stroke="#e0a51e" strokeWidth={6} />
          <Sh d="M20 84H150C172 84 184 96 184 110C184 124 172 136 150 136H20C6 136 -2 124 -2 110C-2 96 6 84 20 84Z" f="#2f7fb8" dx={6} dy={9} />
          <g transform="translate(192 110)"><ellipse rx={10} ry={96} fill="#fff" opacity={0.3} />{[0, 0.5].map((p) => { const c = Math.cos(Math.PI * 2 * (t * 25 + p)); return <path key={p} d={`M-6 0C-10 ${-50 * c} -7 ${-92 * c} 2 ${-94 * c}C10 ${-90 * c} 8 ${-40 * c} 6 0Z`} fill="#f2f9fd" stroke="#2f7fb8" strokeWidth={2} />; })}<circle r={13} fill="#ff7d6b" /></g>
        </g>
        {/* awan depan */}
        {LAY.filter((l) => l[6] === 1).map(([x, y, w, h, c, k], i) => <g key={i} transform={`translate(${pan(x, k)} ${y + 60})`}><Sh d={cloud(w, h)} f={c} dx={0} dy={-14} o={0.1} /><path d={cloud(w * 0.8, h * 0.72)} transform={`translate(20 ${h * 0.32})`} fill="#fff" /></g>)}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
