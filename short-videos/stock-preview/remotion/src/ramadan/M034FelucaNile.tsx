import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Feluca di Nil, geometri Bauhaus: bulatan, segi tiga dan jalur; layar berayun, tebing berlalu satu period. */
const OR = '#f0642c', BL = '#123a6b', TQ = '#1f8fa3', CR = '#f7e8cc', YE = '#f6b63c', RD = '#c5302f', PK = '#f4a48a';
const PER = 960; // period tebing
const GR = (() => { const r = mulberry32(5); return Array.from({length: 800}, () => [r() * W, r() * H, 0.8 + r() * 1.8, r()]); })();
const Unit: React.FC = () => (
  <g>
    {/* rumah kiub, kubah separuh bulat, palma kipas */}
    <path d="M40 0V-90H130V0Z" fill={CR} /><path d="M130 0V-60H200V0Z" fill={PK} /><path d="M60 -90A35 35 0 0 1 130 -90Z" fill={RD} /><path d="M66 0V-44A18 18 0 0 1 102 -44V0Z" fill={BL} /><path d="M148 -40H166V-20H148ZM174 -40H190V-20H174Z" fill={BL} />
    <path d="M250 0L262 -190H274L286 0Z" fill={BL} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`translate(268 -190) rotate(${-165 + i * 30})`} d="M0 0L104 -18A104 104 0 0 1 104 18Z" fill={i % 2 ? TQ : BL} />)}
    <path d="M350 0L450 -150L550 0Z" fill={YE} /><path d="M450 -150L550 0H450Z" fill={OR} /><path d="M500 0L570 -100L640 0Z" fill={RD} /><path d="M570 -100L640 0H570Z" fill="#8a1f2c" />
    <path d="M680 0V-120H716V0Z" fill={CR} /><path d="M674 -120H722V-134H674Z" fill={BL} /><path d="M680 -134A18 18 0 0 1 716 -134Z" fill={TQ} /><path d="M698 -152V-176" stroke={BL} strokeWidth={5} /><path d="M716 0V-70H810V0Z" fill={PK} /><path d="M728 -70A35 35 0 0 1 798 -70Z" fill={TQ} />{[732, 760, 788].map((x) => <path key={x} d={`M${x - 8} 0V-30A8 8 0 0 1 ${x + 8} -30V0Z`} fill={BL} />)}
    <path d="M850 0L858 -120H866L874 0Z" fill={BL} />{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(862 -120) rotate(${-160 + i * 35})`} d="M0 0L72 -14A72 72 0 0 1 72 14Z" fill={i % 2 ? BL : TQ} />)}
  </g>
);
const Bird: React.FC<{x: number; y: number; f: number; s: number}> = ({x, y, f, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-46 ${-24 * f}A46 ${Math.abs(24 * f) + 5} 0 0 1 0 0A46 ${Math.abs(24 * f) + 5} 0 0 1 46 ${-24 * f}L0 14Z`} fill={BL} /></g>;

export const M034FelucaNile: React.FC = () => {
  const t = useT(), sw = 3.4 * wave(t, 2), bob = 9 * wave(t, 2, 0.2), BX = 1180, BY = 790;
  const sail = 20 * wave(t, 2, 0.1);
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="wt"><rect y={690} width={W} height={390} /></clipPath><clipPath id="sn"><circle cx={1290} cy={400} r={290} /></clipPath></defs>
        <rect width={W} height={700} fill={CR} />
        {/* langit: cincin konsentrik + matahari berjalur */}
        {[620, 500, 390].map((r, i) => <circle key={r} cx={1290} cy={400} r={r + 10 * wave(t, 1, -i * 0.16)} fill={['#fbdcb0', '#f9c98d', '#f6b266'][i]} opacity={0.8} />)}
        <circle cx={1290} cy={400} r={290} fill={OR} /><g clipPath="url(#sn)">{Array.from({length: 9}, (_, i) => { const y = 420 + (((i + t * 3) % 9) / 9) * 280, h = 3 + ((y - 420) / 280) * 22; return <rect key={i} x={980} y={y} width={640} height={h} fill={YE} />; })}</g>
        <path d="M0 0H300A300 300 0 0 1 0 300Z" fill={TQ} /><path d="M0 0H200A200 200 0 0 1 0 200Z" fill={BL} /><path d="M0 0H100A100 100 0 0 1 0 100Z" fill={YE} />
        {[[430, 330, 0.9], [560, 270, 0.6], [340, 420, 0.55]].map(([x, y, s], i) => <Bird key={i} x={x + 60 * wave(t, 1, i * 0.08)} y={y + 12 * wave(t, 2, i * 0.2)} f={0.35 + 0.65 * wave(t, 8, i * 0.21)} s={s} />)}
        {/* tebing dua lapis: dash satu period */}
        <g transform={`translate(${-t * PER} 0)`}>{[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${k * PER} 690)`} d="M0 0L150 -84L300 0L420 -120L600 0L760 -70L960 0Z" fill="#e7a878" opacity={0.75} />)}</g>
        <g transform={`translate(${-t * PER} 690)`}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * PER} 0)`}><Unit /></g>)}</g>
        <rect y={684} width={W} height={18} fill={YE} />
        {/* air: jalur separuh bulat bergerak pada kelajuan berbeza */}
        <g clipPath="url(#wt)">
          <rect y={700} width={W} height={380} fill={TQ} />
          <g opacity={0.35} transform={`translate(${-t * PER} 706) scale(1 -0.55)`}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * PER} 0)`}><Unit /></g>)}</g>
          {/* pantulan matahari */}
          {Array.from({length: 9}, (_, i) => <rect key={i} x={1290 - 200 + i * 9 + 30 * wave(t, 2, i * 0.17)} y={716 + i * 40} width={400 - i * 18} height={13} rx={6.5} fill={i % 2 ? YE : OR} />)}
          {[0, 1, 2, 3, 4].map((r) => { const s = 60 + r * 22, y = 742 + r * 74, off = ((t * (r + 2)) % 1) * s * 2; return <path key={r} d={Array.from({length: 24}, (_, i) => { const x = i * s * 2 - off - s; return `M${x} ${y}A${s / 2} ${s * 0.22} 0 0 0 ${x + s} ${y}`; }).join('')} stroke={r % 2 ? CR : BL} strokeWidth={5 + r * 2} fill="none" strokeLinecap="round" opacity={0.75} />; })}
        </g>
        {/* feluca */}
        <g transform={`translate(${BX} ${BY + bob})`}>
          <g opacity={0.4} transform={`translate(0 74) scale(1 -0.36) rotate(${-sw})`}><path d="M-20 -30L-120 -640L330 -20Z" fill={CR} /></g>
          <g transform={`rotate(${sw})`}>
            <path d="M-8 60H8L4 -470H-4Z" fill={BL} />
            {/* andang + layar lateen */}
            <path d={`M-196 -96L170 -700`} stroke={BL} strokeWidth={13} strokeLinecap="round" />
            <path d={`M-186 -108L164 -688Q${330 + sail * 2.4} -360 ${300 + sail} -40Q${60 + sail} ${-30 + sail * 0.4} -186 -108Z`} fill="#fff8ea" /><path d={`M42 -486L164 -688Q${330 + sail * 2.4} -360 ${300 + sail} -40Q${210 + sail} -34 ${120 + sail * 0.8} -44Q${190 + sail * 1.4} -260 42 -486Z`} fill={PK} /><path d={`M106 -592L164 -688Q${330 + sail * 2.4} -360 ${300 + sail} -40L${236 + sail} -36Q${270 + sail * 2} -330 106 -592Z`} fill={RD} />
            <path d={`M-186 -108Q${60 + sail} ${-30 + sail * 0.4} ${300 + sail} -40`} stroke={BL} strokeWidth={6} fill="none" /><path d={`M${300 + sail} -40L250 26`} stroke={BL} strokeWidth={5} />
            {/* badan */}
            <path d="M-330 6H350C330 96 230 118 120 118H-170C-260 118 -316 80 -330 6Z" fill={BL} /><path d="M-330 6H350L342 36H-324Z" fill={YE} /><path d="M-306 70C-290 96 -240 118 -170 118H120C200 118 280 106 322 66Z" fill={RD} />{[-240, -160, -80, 0, 80, 160, 240].map((x) => <circle key={x} cx={x} cy={53} r={9} fill={CR} />)}
            <path d="M-300 6A46 46 0 0 1 -208 6ZM150 6V-34H230V6Z" fill={TQ} /><path d="M150 -34H230L190 -64Z" fill={OR} />
          </g>
          {/* ombak haluan */}
          {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={`M${330 - u * 760} 114A${46} ${18} 0 0 1 ${430 - u * 760} 114Z`} fill={CR} opacity={Math.sin(Math.PI * u)} />; })}<path d="M-380 116H400V136H-380Z" fill={TQ} />
        </g>
        {GR.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={g[3] > 0.5 ? '#fff' : BL} opacity={0.12} />)}
      </svg>
    </AbsoluteFill>
  );
};
