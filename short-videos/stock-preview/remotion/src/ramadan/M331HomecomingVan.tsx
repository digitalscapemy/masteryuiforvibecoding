import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Balik kampung: van dari belakang di jalan kampung, pokok, tiang dan rumah meluncur ke arah kamera. */
const HX = 960, HY = 470, CAM = 620; // titik lenyap, tinggi unjuran pada z=1
const pr = (x: number, z: number): [number, number, number] => { const s = 1 / z; return [HX + x * CAM * s, HY + CAM * s, s]; };
const N = 12, D = 13; // jarak 1..13, setiap slot 1 unit; satu loop = 6 slot (corak ulang 2 slot)
const zOf = (i: number, t: number) => 0.62 + ((((i - 6 * t) % N) + N) % N) * (D / N);
const Palm: React.FC<{t: number; ph: number; f?: boolean}> = ({t, ph, f}) => (
  <g transform={f ? 'scale(-1 1)' : undefined}><path d="M-13 0C-10 -120 10 -220 50 -330H70C36 -220 18 -110 17 0Z" fill="#6f4a3a" /><path d="M4 0C6 -120 30 -230 62 -330H70C36 -220 18 -110 17 0Z" fill="#a9764f" />
    <g transform="translate(60 -334)">{[-192, -164, -136, -108, -80, -52, -24, 4, 28].map((a, i) => <path key={a} transform={`rotate(${a + wave(t, 2, ph + i * 0.07) * 4})`} d="M0 0C50 -40 130 -34 190 24L160 12L150 34L124 6L108 28L84 0L66 20L46 2L30 14Z" fill={i % 2 ? '#1f6b52' : '#3a9468'} />)}{[-16, 6, 24].map((x, i) => <circle key={x} cx={x} cy={14 + (i % 2) * 8} r={14} fill="#8a5a34" />)}</g></g>
);
const House: React.FC<{f?: boolean; c: string}> = ({f, c}) => (
  <g transform={f ? 'scale(-1 1)' : undefined}>{[-150, -60, 30, 120].map((x) => <rect key={x} x={x} y={-70} width={14} height={72} fill="#5a3a30" />)}<rect x={-166} y={-196} width={312} height={130} fill={c} /><path d="M-166 -168H146M-166 -140H146M-166 -112H146M-166 -88H146" stroke="#5a2f2a" strokeOpacity={0.25} strokeWidth={4} /><path d="M-206 -190L-130 -300H110L186 -190Z" fill="#8c3b34" /><path d="M-130 -300L-60 -352H40L110 -300Z" fill="#b14c3c" /><path d="M-206 -190H186" stroke="#f7d08a" strokeWidth={9} strokeDasharray="10 12" />
    {[-126, 44].map((x) => <g key={x}><rect x={x} y={-172} width={62} height={66} fill="#ffe08a" /><path d={`M${x + 31} -172V-106M${x} -140H${x + 62}`} stroke="#5a2f2a" strokeWidth={6} /></g>)}<rect x={-38} y={-174} width={54} height={108} fill="#5a2f2a" /><path d="M-46 -66H26L46 0H-66Z" fill="#a9764f" />{[-40, -20].map((y) => <path key={y} d={`M${-56} ${y}H36`} stroke="#5a3a30" strokeWidth={5} />)}</g>
);
const Lamp: React.FC<{t: number; f?: boolean; k: number}> = ({t, f, k}) => <g transform={f ? 'scale(-1 1)' : undefined}><rect x={-6} y={-330} width={12} height={332} fill="#5a3a30" /><path d="M0 -322H70" stroke="#5a3a30" strokeWidth={9} /><g transform={`translate(66 -318) rotate(${wave(t, 3, k) * 7})`}><circle cy={50} r={90} fill="url(#gl)" /><path d="M0 0V18" stroke="#5a3a30" strokeWidth={5} /><path d="M-22 18H22L32 40L22 84H-22L-32 40Z" fill="#c8503c" /><path d="M-15 28H15L21 42L14 76H-14L-21 42Z" fill="#fff0b0" /></g></g>;
export const M331HomecomingVan: React.FC = () => {
  const t = useT(), b = wave(t, 9) * 3 + wave(t, 14, 0.2) * 2, sw = wave(t, 1) * 34, roll = wave(t, 1, 0.25) * 1.1 + wave(t, 7) * 0.35;
  const items: {z: number; el: React.ReactNode}[] = [];
  for (let i = 0; i < N; i++) {
    const z = zOf(i, t), fade = Math.min(1, (z - 0.62) * 9), far = Math.min(1, (0.62 + D - z) * 1.2), m = i % 2;
    const put = (x: number, k: number, el: React.ReactNode, key: string) => { const [X, Y, s] = pr(x, z); items.push({z, el: <g key={key + i} opacity={Math.max(0, Math.min(fade, far))} transform={`translate(${X} ${Y}) scale(${s * k})`}>{el}</g>}); };
    if (m) { put(-1.75, 1.35, <Palm t={t} ph={0.2} />, 'a'); put(1.95, 1.45, <Palm t={t} ph={0.6} f />, 'b'); put(3.9, 1.2, <Palm t={t} ph={0.4} />, 'c'); }
    else { put(-2.9, 1.5, <House c="#e39a5b" />, 'd'); put(-1.2, 1.12, <Lamp t={t} k={0.1} />, 'e'); put(1.2, 1.12, <Lamp t={t} k={0.4} f />, 'f'); put(3.2, 1.45, <House c="#4fa39a" f />, 'g'); }
  }
  items.sort((a, c) => c.z - a.z);
  const bg = items.filter((q) => q.z > 1.62), fg = items.filter((q) => q.z <= 1.62);
  const dash = Array.from({length: 24}, (_, i) => { const z = 0.6 + ((((i / 2 - 6 * t) % N) + N) % N) * (D / N), a = pr(-0.022, z), c = pr(0.022, z), d = pr(0.022, z + 0.24), e = pr(-0.022, z + 0.24); return <path key={i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}L${d[0]} ${d[1]}L${e[0]} ${e[1]}Z`} fill="#fff0c8" />; });
  const band = Array.from({length: N}, (_, i) => { const z = 0.45 + ((((i - 6 * t) % N) + N) % N) * (D / N), y0 = pr(0, z)[1], y1 = pr(0, z + D / N / 2)[1]; return <rect key={i} y={y1} width={W} height={Math.max(0, y0 - y1)} fill="#8fb85a" />; });
  return (
    <AbsoluteFill style={{background: '#ffc37a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f5f8f" /><stop offset="0.5" stopColor="#d98a86" /><stop offset="1" stopColor="#ffd890" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd070" stopOpacity="0" /></radialGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#52b3a6" /><stop offset="1" stopColor="#2a7f7c" /></linearGradient><linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd890" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={HY + 40} fill="url(#s)" />
        <path transform="translate(1390 170)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#fff3cc" />
        {[[420, 170, 1.1], [980, 110, 0.7], [1720, 300, 0.9]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${y}) scale(${s})`} d="M-190 20Q-150 -24 -90 -10Q-50 -60 20 -30Q80 -56 120 -10Q180 -16 200 20Z" fill="#f3b596" opacity={0.75} />)}
        <path d={`M0 ${HY + 8}V390L180 330L330 380L520 290L700 390L860 420L1060 400L1240 320L1420 380L1620 280L1800 350L1920 330V${HY + 8}Z`} fill="#8a6a90" /><path d={`M0 ${HY + 8}Q300 400 620 440T1260 430T1920 410V${HY + 8}Z`} fill="#5a7f74" />
        <rect y={HY} width={W} height={H - HY} fill="#7aa650" />{band}
        <path d={`M${HX} ${HY}L${pr(-0.9, 0.55)[0]} ${pr(0, 0.55)[1]}H${pr(0.9, 0.55)[0]}Z`} fill="#d9a765" /><path d={`M${HX} ${HY}L${pr(-0.76, 0.55)[0]} ${pr(0, 0.55)[1]}H${pr(0.76, 0.55)[0]}Z`} fill="#6b5a68" />
        {dash}<rect y={HY} width={W} height={90} fill="url(#fog)" opacity={0.8} />
        {bg.map((q) => q.el)}
        {/* van dari belakang */}
        <g transform={`translate(${900 + sw} ${930 + b}) rotate(${roll})`}>
          <ellipse cy={8} rx={300} ry={36} fill="#2a1c30" opacity={0.5} />
          {[-196, 196].map((x) => <rect key={x} x={x - 38} y={-86} width={76} height={98} rx={20} fill="#241c2a" />)}
          <path d="M-250 -60C-262 -200 -246 -300 -214 -352Q-206 -372 -176 -374H176Q206 -372 214 -352C246 -300 262 -200 250 -60Z" fill="url(#v)" /><path d="M-250 -60C-256 -130 -256 -170 -252 -206H252C256 -170 256 -130 250 -60Z" fill="#fff0d2" /><path d="M-252 -206H252" stroke="#c8503c" strokeWidth={9} />
          <path d="M-186 -336H186Q206 -290 212 -236H-212Q-206 -290 -186 -336Z" fill="#28405c" /><path d="M-186 -336H-60L-120 -236H-212Q-206 -290 -186 -336Z" fill="#8fd0d8" opacity={0.5} />
          <path d="M-206 -240Q-206 -262 -176 -262H-60Q-40 -262 -40 -240ZM50 -240V-268H150V-240ZM86 -268V-292H132V-268Z" fill="#c8503c" /><path d="M96 -292V-268M50 -254H150" stroke="#ffd98a" strokeWidth={6} />
          <path d="M0 -206V-66" stroke="#d9c4a0" strokeWidth={4} /><rect x={-70} y={-158} width={140} height={44} rx={6} fill="#f7c64a" stroke="#5a3a30" strokeWidth={4} /><path transform="translate(0 -136) scale(0.17)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#5a3a30" />
          {[-218, 218].map((x) => <g key={x}><rect x={x - 22} y={-186} width={44} height={70} rx={10} fill="#e0402f" /><rect x={x - 22} y={-138} width={44} height={22} rx={8} fill="#ffb14a" /></g>)}
          <rect x={-262} y={-74} width={524} height={26} rx={12} fill="#cfd6d6" /><path d="M-262 -66H262" stroke="#fff" strokeWidth={5} opacity={0.8} />
          {[-1, 1].map((q) => <g key={q}><path d={`M${q * 246} -262H${q * 288}`} stroke="#241c2a" strokeWidth={7} /><rect x={q * 304 - 20} y={-294} width={40} height={58} rx={8} fill="#2a7f7c" /></g>)}
          {/* bagasi */}
          <path d="M-210 -380H210M-190 -380V-396M190 -380V-396" stroke="#cfd6d6" strokeWidth={11} />
          <g transform={`rotate(${wave(t, 7, 0.1) * 0.5})`}><rect x={-196} y={-486} width={176} height={98} rx={10} fill="#a5653a" /><path d="M-160 -486V-388M-56 -486V-388" stroke="#e8b86a" strokeWidth={11} /><path d="M-128 -486q0 -20 20 -20t20 20" stroke="#5a3a30" strokeWidth={8} fill="none" />
            <rect x={-10} y={-468} width={104} height={80} fill="#e8b86a" /><path d="M42 -468V-388M-10 -430H94" stroke="#c8503c" strokeWidth={11} /><path d="M42 -468C20 -500 0 -480 42 -466C84 -480 64 -500 42 -468Z" fill="#c8503c" />
            <path d="M108 -390Q96 -470 150 -476Q206 -470 194 -390Z" fill="#7b4fa0" /><path d="M136 -474Q150 -500 166 -474" stroke="#7b4fa0" strokeWidth={12} fill="none" /><rect x={-150} y={-550} width={196} height={66} rx={9} fill="#2f6f8f" /><path d="M-110 -550V-484M8 -550V-484" stroke="#fff0d2" strokeWidth={9} />
            <g transform="translate(96 -478)"><rect x={-34} y={-66} width={68} height={66} fill="#d9d2c4" /><rect x={-34} y={-46} width={68} height={12} fill="#c8503c" /></g>
            <path d="M-200 -392Q-60 -600 30 -556T204 -392" stroke="#fff0d2" strokeWidth={5} fill="none" /></g>
          {[0, 1, 2].map((i) => { const u = (4 * t + i / 3) % 1; return <circle key={i} cx={-150 - u * 60} cy={-20 - u * 34} r={10 + u * 34} fill="#fff0d2" opacity={0.5 * (1 - u)} />; })}
        </g>
        {fg.map((q) => q.el)}
      </svg>
    </AbsoluteFill>
  );
};
