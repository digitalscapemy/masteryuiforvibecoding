import {H, TAU, useT, W, wave} from '../lib';

const G = 'url(#k388g)', B = '#143a63';
export const K388DoveOlive: React.FC = () => {
  const t = useT(), f = wave(t, 3), up = f * 34, y = wave(t, 3, 0.26) * -26 + wave(t, 1) * 10;
  /** Sayap: tiga tingkat bulu dek, setiap bulu berputar ikut kibasan. */
  const wing = (s: number, back: boolean) => <g transform={`scale(${back ? 0.86 : 1})`}>{[0, 1, 2].map((k) => Array.from({length: 9 - k * 2}, (_, i) => { const n = 9 - k * 2, q = i / (n - 1), a = -168 + q * 92 + up * (1.1 - q * 0.75) + k * 8, L = (420 - k * 118) * (1 - q * 0.26); return <g key={`${k}${i}`} transform={`rotate(${a})`}><path d={`M10 -17H${L - 30}Q${L + 8} 0 ${L - 30} 17H10Z`} fill={back ? ['#a9b8c4', '#bcc9d2', '#cfd9df'][k] : ['#e3e0d2', '#f3f0e4', '#fffdf6'][k]} stroke={back ? '#6a7f92' : B} strokeWidth={5} strokeLinejoin="round" /><path d={`M40 0H${L - 36}`} stroke={back ? '#6a7f92' : G} strokeWidth={5} /></g>; }))}<circle r={36} fill={back ? '#a9b8c4' : '#fffdf6'} stroke={back ? '#6a7f92' : B} strokeWidth={5} /></g>;
  void 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k388g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#d2a040" /><stop offset="0.75" stopColor="#f3d588" /><stop offset="1" stopColor="#a87a28" /></linearGradient><linearGradient id="k388b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2c4e" /><stop offset="1" stopColor="#2a6a94" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k388b)" />
      <g transform="translate(720 560)">{Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9 + t * 18})`} d="M400 -14L1500 -56V56L400 14Z" fill={i % 2 ? '#1f5682' : '#143a63'} opacity={0.7} />)}<circle r={398} fill="#f3dfae" /><circle r={398} fill="none" stroke={G} strokeWidth={15} /><circle r={360} fill="none" stroke={G} strokeWidth={5} />{Array.from({length: 30}, (_, i) => <path key={i} transform={`rotate(${i * 12 - t * 24})`} d="M366 -9L390 0L366 9Z" fill={B} />)}{[300, 240, 180].map((R, i) => <circle key={R} r={R + wave(t, 1, i * 0.2) * 6} fill={['#f7e8c0', '#fbf0d2', '#fffaea'][i]} />)}</g>
      {/* awan dek berlapis */}
      {[[0, 930, 1], [1, 1000, -1]].map(([k, yy, d]) => <g key={k} transform={`translate(${(((t * d) % 1) + 1) % 1 * 320 - 320} ${yy})`}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${i * 320} 0)`}>{[150, 112, 74, 36].map((R, j) => <circle key={R} r={R} fill={j % 2 ? (k ? '#1a4a74' : '#143a63') : (k ? '#f3ead2' : '#cfe0ea')} stroke={G} strokeWidth={5} />)}</g>)}</g>)}
      {/* merpati */}
      <g transform={`translate(740 ${540 + y}) rotate(${-7 + wave(t, 3, 0.1) * 2.5})`}>
        <g transform="translate(40 -26) rotate(26)">{wing(1, true)}</g>
        {/* ekor kipas */}
        <g transform="translate(-190 60)">{[-26, -13, 0, 13, 26].map((a, i) => <g key={a} transform={`rotate(${180 + a * (1 + f * 0.16) - 10})`}><path d="M0 -18H196Q232 0 196 18H0Z" fill={i % 2 ? '#e3e0d2' : '#fffdf6'} stroke={B} strokeWidth={5} /><path d="M30 0H190" stroke={G} strokeWidth={5} /></g>)}</g>
        <path d="M-230 66C-150 -10 -60 -66 70 -70C140 -74 170 -120 232 -120C290 -120 318 -84 312 -44C304 30 220 116 70 128C-60 138 -160 116 -230 66Z" fill="#fffdf6" stroke={B} strokeWidth={6} /><path d="M-170 74C-60 116 100 116 220 40C170 110 60 128 0 124C-80 122 -130 104 -170 74Z" fill="#d9d8cc" /><path d="M306 -78L372 -58L308 -40Z" fill={G} stroke={B} strokeWidth={5} strokeLinejoin="round" /><circle cx={262} cy={-76} r={11} fill={B} /><circle cx={265} cy={-79} r={3.6} fill="#fff" /><path d="M150 -58C176 -20 180 20 160 58M186 -70C212 -30 214 6 198 40" stroke={G} strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform="translate(20 -20) rotate(8)">{wing(1, false)}</g>
        {/* ranting zaitun */}
        <g transform={`translate(352 -52) rotate(${24 + wave(t, 3, 0.4) * 7})`}><path d="M-10 0Q80 -14 176 30" stroke="#5a6a2c" strokeWidth={9} fill="none" strokeLinecap="round" />{[[24, -4, -48], [44, -4, 46], [72, -2, -44], [94, 2, 50], [118, 8, -34], [142, 16, 56], [172, 30, 14]].map(([x, yy, a], i) => <g key={i} transform={`translate(${x} ${yy}) rotate(${a + wave(t, 3, i * 0.1) * 6})`}><path d="M0 0C20 -20 58 -20 78 0C58 18 20 18 0 0Z" fill={i % 2 ? '#7f9a48' : '#a4b85c'} stroke="#3f4f1c" strokeWidth={4} /></g>)}{[[58, 14], [108, 24]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={13} fill="#4a5a2c" stroke={G} strokeWidth={4} />)}</g>
      </g>
      {/* daun jatuh */}
      {Array.from({length: 7}, (_, i) => { const p = (t + i / 7) % 1; return <path key={i} transform={`translate(${1130 + (i * 97) % 560 + wave(t, 2, i * 0.3) * 50} ${460 + p * 640}) rotate(${p * 540 + i * 50}) scale(${Math.min(1, Math.sin(p * Math.PI) * 4)})`} d="M-36 0C-18 -18 18 -18 36 0C18 16 -18 16 -36 0Z" fill={i % 2 ? '#a4b85c' : '#d2a040'} />; })}
      <path d="M1892 28H28V1052" fill="none" stroke={G} strokeWidth={7} /><path d="M28 1052H1892V28" fill="none" stroke={G} strokeWidth={7} />{[[28, 28, 0], [1892, 28, 90], [1892, 1052, 180], [28, 1052, 270]].map(([x, yy, a], i) => <g key={i} transform={`translate(${x} ${yy}) rotate(${a})`}>{[40, 68, 96].map((q) => <path key={q} d={`M0 ${q}H${q}V0`} stroke={G} strokeWidth={5} fill="none" />)}</g>)}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
