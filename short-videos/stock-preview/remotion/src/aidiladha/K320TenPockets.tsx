import {H, pulse, TAU, useT, W, wave} from '../lib';

const PC = ['#c9663f', '#e3b04b', '#7d9a78', '#d98f6c', '#4f7f86'];
const Face: React.FC<{k: number; bl: number}> = ({k, bl}) => {
  const eye = (x: number, y: number) => <ellipse cx={x} cy={y} rx={7} ry={9 * bl} fill="#2c1e18" />;
  if (k === 0) return <g>{Array.from({length: 9}, (_, i) => <circle key={i} cx={Math.cos((i / 9) * TAU) * 52} cy={Math.sin((i / 9) * TAU) * 50 - 6} r={27} fill="#fffaf0" />)}<path d="M-46 -4Q-98 -14 -98 22Q-62 30 -40 12ZM46 -4Q98 -14 98 22Q62 30 40 12Z" fill="#5a4035" /><ellipse cy={8} rx={43} ry={52} fill="#6b4c3f" />{eye(-16, 0)}{eye(16, 0)}<path d="M-8 28Q0 36 8 28" stroke="#f3b9a2" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  if (k === 1) return <g><path d="M-34 -44Q-84 -50 -74 -96Q-46 -88 -18 -62ZM34 -44Q84 -50 74 -96Q46 -88 18 -62Z" fill="#f2dfbd" /><path d="M-46 -16Q-104 -26 -100 10Q-64 20 -42 2ZM46 -16Q104 -26 100 10Q64 20 42 2Z" fill="#8a5636" /><path d="M-52 -40Q0 -76 52 -40Q60 20 34 56Q0 72 -34 56Q-60 20 -52 -40Z" fill="#a56a43" /><ellipse cy={40} rx={43} ry={25} fill="#f3c7ac" />{eye(-22, -8)}{eye(22, -8)}<circle cx={-13} cy={38} r={5} fill="#8a5636" /><circle cx={13} cy={38} r={5} fill="#8a5636" /></g>;
  if (k === 2) return <g><path d="M-30 90Q-40 30 -20 -10L20 -10Q44 30 34 90Z" fill="#d9a45c" /><path d="M-30 -50Q-46 -84 -20 -80ZM30 -50Q46 -84 20 -80Z" fill="#b57f3b" /><path d="M-38 -44Q0 -84 38 -44Q46 0 40 26Q0 58 -40 26Q-46 0 -38 -44Z" fill="#e3b26c" /><ellipse cy={18} rx={40} ry={26} fill="#f3d6a2" />{eye(-20, -18)}{eye(20, -18)}<path d="M-14 24Q0 34 14 24" stroke="#8a5a2b" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  if (k === 3) return <g><path d="M-22 -50Q-50 -110 -10 -120Q-22 -90 -2 -58ZM22 -50Q50 -110 10 -120Q22 -90 2 -58Z" fill="#7a6a5c" /><path d="M-40 -20Q-94 -16 -92 14Q-60 18 -36 2ZM40 -20Q94 -16 92 14Q60 18 36 2Z" fill="#cfc4b4" /><path d="M-44 -46Q0 -72 44 -46Q46 10 22 52Q0 66 -22 52Q-46 10 -44 -46Z" fill="#f4ede0" /><path d="M-12 56L0 96L12 56Z" fill="#cfc4b4" />{eye(-20, -12)}{eye(20, -12)}<path d="M-9 34H9L0 44Z" fill="#d98f6c" /></g>;
  return <g><circle r={66} fill="#e3b04b" />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-13 -62L0 -100L13 -62Z" fill="#e3b04b" />)}<circle r={50} fill="#f2cd78" />{eye(-18, -6)}{eye(18, -6)}<path d="M-14 16Q0 30 14 16" stroke="#8a5a2b" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
};
const sh = {fill: 'none', stroke: '#fff4dc', strokeWidth: 5, strokeDasharray: '15 11', strokeLinecap: 'round'} as const;
export const K320TenPockets: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k320b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe6dd" /><stop offset="1" stopColor="#b9c7bb" /></linearGradient><pattern id="k320p" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M1 3l5 2M8 9l3 -3M3 10l2 1" stroke="#7a5a3a" strokeOpacity={0.16} strokeWidth={1.7} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k320b)" /><path d="M0 0H900L300 1080H0Z" fill="#fff" opacity={0.18} />
      <path d="M200 300H1720L1712 1080H208Z" fill="#5f6f62" opacity={0.32} transform="translate(18 24)" />
      <rect x={150} y={262} width={1620} height={34} rx={17} fill="#a9744a" /><circle cx={150} cy={279} r={27} fill="#8a5636" /><circle cx={1770} cy={279} r={27} fill="#8a5636" />
      <path d="M200 290H1720V1080H200Z" fill="#f3e6cd" /><path d="M200 290H1720V1080H200Z" fill="url(#k320p)" /><path d="M222 312H1698V1070H222Z" {...sh} stroke="#c9663f" />
      {Array.from({length: 10}, (_, i) => {
        const x = 350 + (i % 5) * 305, y = 520 + Math.floor(i / 5) * 340, up = pulse(t, (i + 0.5) / 10, 0.11), rise = 22 + up * 96, k = [0, 2, 1, 3, 4, 3, 4, 0, 2, 1][i];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <clipPath id={`k320${i}`}><rect x={-140} y={-300} width={280} height={372} /></clipPath>
            <rect x={-116} y={-6} width={232} height={46} rx={10} fill="#8a6a48" opacity={0.6} />
            <g clipPath={`url(#k320${i})`}><g transform={`translate(0 ${104 - rise * 1.0 - 30}) rotate(${up * wave(t, 6, i * 0.1) * 9})`}><g transform="translate(6 8)" opacity={0.2} /><Face k={k} bl={1 - pulse(t, (i + 0.62) / 10, 0.008)} /></g></g>
            <path d="M-120 20Q0 40 120 20V176Q120 200 96 200H-96Q-120 200 -120 176Z" transform="translate(6 9)" fill="#7a5a3a" opacity={0.28} />
            <path d="M-120 20Q0 40 120 20V176Q120 200 96 200H-96Q-120 200 -120 176Z" fill={PC[(i * 2 + Math.floor(i / 5)) % 5]} /><path d="M-120 20Q0 40 120 20V176Q120 200 96 200H-96Q-120 200 -120 176Z" fill="url(#k320p)" /><path d="M-106 46Q0 64 106 46V172Q106 186 92 186H-92Q-106 186 -106 172Z" {...sh} />
            <path transform={`translate(0 122) scale(${1 + up * 0.25}) rotate(${up * 36})`} d="M0 -34L9 -10L34 -9L14 6L22 31L0 17L-22 31L-14 6L-34 -9L-9 -10Z" fill="#fff4dc" />
          </g>);
      })}
    </svg>
  );
};
