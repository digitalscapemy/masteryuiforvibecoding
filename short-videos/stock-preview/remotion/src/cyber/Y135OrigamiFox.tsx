import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Origami: musang kertas berjinjit di hutan kertas sambil menggigit surat curi. */
type Q = [number, number];
const T: React.FC<{p: Q[]; f: string}> = ({p, f}) => <path d={'M' + p.map((q) => q.join(' ')).join('L') + 'Z'} fill={f} stroke={f} strokeWidth={1.5} strokeLinejoin="round" />;
const Tree: React.FC<{x: number; s: number; c: [string, string, string]; y: number}> = ({x, s, c, y}) => <g transform={`translate(${x} ${y}) scale(${s})`}><T p={[[-16, 0], [0, -120], [0, 0]]} f="#8a5a44" /><T p={[[16, 0], [0, -120], [0, 0]]} f="#6b4334" />{[0, 1, 2].map((i) => { const b = -70 - i * 130, w = 150 - i * 34, h = 210 - i * 14; return <g key={i}><T p={[[-w, b], [0, b - h], [-w * 0.2, b + 26]]} f={c[0]} /><T p={[[-w * 0.2, b + 26], [0, b - h], [w * 0.3, b + 14]]} f={c[1]} /><T p={[[w * 0.3, b + 14], [0, b - h], [w, b - 8]]} f={c[2]} /></g>; })}</g>;

export const Y135OrigamiFox: React.FC = () => {
  const t = useT();
  const bob = Math.abs(wave(t, 4)) * 12, tail = wave(t, 2) * 9, ear = Math.max(0, wave(t, 3, 0.2)) ** 6 * 16;
  const row = (n: number, gap: number, k: number, f: (x: number, i: number) => React.ReactNode) => Array.from({length: n}, (_, i) => { const L = n * gap, x = (((i * gap - t * gap * k) % L) + L) % L - gap; return f(x, i); });
  const leg = (x: number, y: number, ph: number, c: [string, string], s = 1) => { const a = wave(t, 4, ph) * 24, b = Math.max(0, wave(t, 4, ph + 0.25)) * 34; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><T p={[[-36, -20], [34, -20], [6, 120]]} f={c[0]} /><g transform={`translate(4 104) rotate(${b})`}><T p={[[-14, -8], [14, -8], [8, 92]]} f={c[1]} /><T p={[[-14, -8], [8, 92], [-34, 96]]} f="#3a2230" /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#cfe3f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cdea" /><stop offset=".7" stopColor="#f3e6dc" /></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfdff" /><stop offset="1" stopColor="#c3d3e6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g transform="translate(420 250)"><T p={[[0, -110], [110, 0], [0, 0]]} f="#fff6dc" /><T p={[[110, 0], [0, 110], [0, 0]]} f="#f7dfa8" /><T p={[[0, 110], [-110, 0], [0, 0]]} f="#eecb82" /><T p={[[-110, 0], [0, -110], [0, 0]]} f="#fbe9bd" /></g>
        {row(6, 480, 2, (x, i) => <g key={i}><T p={[[x, 720], [x + 260, 330 + (i % 2) * 90], [x + 220, 720]]} f="#93b4d4" /><T p={[[x + 220, 720], [x + 260, 330 + (i % 2) * 90], [x + 560, 720]]} f="#7a9dc2" /><T p={[[x + 214, 410 + (i % 2) * 80], [x + 260, 330 + (i % 2) * 90], [x + 316, 412 + (i % 2) * 80], [x + 258, 440 + (i % 2) * 80]]} f="#fff" /></g>)}
        {row(10, 250, 2, (x, i) => <Tree key={i} x={x} y={770} s={0.62 + (i % 2) * 0.16} c={['#7fb0a8', '#639a93', '#4d837f']} />)}
        <rect y={750} width={W} height={330} fill="url(#gr)" />{row(8, 320, 4, (x, i) => <T key={i} p={[[x, 760 + (i % 4) * 50], [x + 210, 800 + (i % 4) * 56], [x + 60, 850 + (i % 4) * 50]]} f="#dbe6f2" />)}
        {row(8, 420, 4, (x, i) => <Tree key={i} x={x} y={850} s={1.15 + (i % 2) * 0.16} c={['#4f938b', '#357a75', '#235f5e']} />)}
        <path d="M640 984L1500 984L1400 1024L760 1024Z" fill="#8ba3c2" opacity={0.45} />
        <g transform={`translate(0 ${-bob})`}>
          {/* ekor */}
          <g transform={`rotate(${tail} 800 700)`}><T p={[[810, 690], [640, 560], [600, 720]]} f="#f08a3c" /><T p={[[640, 560], [440, 480], [600, 720]]} f="#ffab5e" /><T p={[[440, 480], [470, 640], [600, 720]]} f="#e06a22" /><T p={[[440, 480], [350, 420], [470, 640]]} f="#fffaf2" /><T p={[[350, 420], [350, 560], [470, 640]]} f="#e8dfe0" /></g>
          {leg(850, 760, 0.5, ['#c9571a', '#7d3a2c'])}{leg(1130, 760, 0.0, ['#c9571a', '#7d3a2c'])}
          <T p={[[780, 640], [1000, 590], [860, 800]]} f="#ff9d4a" /><T p={[[1000, 590], [1180, 640], [1060, 800]]} f="#ffb066" /><T p={[[1000, 590], [1060, 800], [860, 800]]} f="#ef7f2e" /><T p={[[1180, 640], [1220, 780], [1060, 800]]} f="#fff6ec" /><T p={[[780, 640], [860, 800], [790, 780]]} f="#d9641c" />
          {leg(880, 780, 0, ['#f08a3c', '#a34a26'])}{leg(1160, 780, 0.5, ['#ffab5e', '#a34a26'])}
          {/* kepala */}
          <g transform={`rotate(${wave(t, 2, 0.1) * 3} 1180 600)`}>
            <g transform={`rotate(${-ear} 1190 480)`}><T p={[[1150, 490], [1160, 340], [1240, 450]]} f="#e06a22" /><T p={[[1170, 470], [1168, 380], [1218, 448]]} f="#5c2c34" /></g><g transform={`rotate(${ear} 1310 470)`}><T p={[[1270, 440], [1360, 330], [1370, 480]]} f="#ffab5e" /><T p={[[1296, 446], [1350, 374], [1356, 470]]} f="#7d3a2c" /></g>
            <T p={[[1140, 480], [1270, 430], [1240, 640]]} f="#ff9d4a" /><T p={[[1270, 430], [1390, 480], [1240, 640]]} f="#ffb670" /><T p={[[1140, 480], [1240, 640], [1150, 630]]} f="#fff6ec" /><T p={[[1390, 480], [1400, 590], [1240, 640]]} f="#fffaf4" /><T p={[[1240, 640], [1400, 590], [1450, 650]]} f="#eadfe2" /><T p={[[1240, 640], [1450, 650], [1330, 690]]} f="#d5c5cc" /><T p={[[1420, 612], [1470, 640], [1440, 662]]} f="#2b1a26" />
            <path d="M1296 548L1338 534L1328 562Z" fill="#2b1a26" /><path d="M1190 560L1226 560L1206 582Z" fill="#2b1a26" />
            <g transform={`translate(1390 706) rotate(${-8 + wave(t, 4, 0.1) * 5})`}><T p={[[-120, -50], [0, 24], [-120, 90]]} f="#f4f0ff" /><T p={[[120, -50], [120, 90], [0, 24]]} f="#e3dcf4" /><T p={[[-120, 90], [0, 24], [120, 90]]} f="#fff" /><T p={[[-120, -50], [120, -50], [0, 40]]} f="#cbd6f5" /><T p={[[-24, 4], [0, -18], [24, 4], [0, 34]]} f="#e8475f" /><T p={[[0, -18], [24, 4], [0, 8]]} f="#ff8093" /></g>
            <T p={[[1300, 664], [1450, 650], [1400, 682]]} f="#c4b1ba" />
          </g>
        </g>
        {row(6, 560, 8, (x, i) => <g key={i}><T p={[[x, 1090], [x + 70, 940 + (i % 2) * 40], [x + 110, 1090]]} f="#2f6f6c" /><T p={[[x + 110, 1090], [x + 170, 900 + (i % 2) * 60], [x + 210, 1090]]} f="#235f5e" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
