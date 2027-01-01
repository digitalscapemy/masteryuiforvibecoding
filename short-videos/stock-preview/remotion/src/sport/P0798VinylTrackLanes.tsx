import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, seq, Sv} from './P0601StartCorral';

const r = mulberry32(1291), SP = seq(620, () => [r() * W, r() * H, 0.8 + r() * 1.9, r()]);
/** Piring hitam beralur lorong balapan di meja putar; poster retro. */
export const P0798VinylTrackLanes: React.FC = () => {
  const t = useT(), CX = 1180, CY = 540, B = '#c4472a', K = '#1d1a1b', C = '#f4e4c5', Y = '#e9a63a', arm = 2.6 * wave(t, 1) , ov = (q: number, e = 92) => `M${-e} ${-q}H${e}A${q} ${q} 0 0 1 ${e} ${q}H${-e}A${q} ${q} 0 0 1 ${-e} ${-q}Z`;
  return (
    <Sv bg={C}>
      <path d={`M0 0H${W}V${H}H0Z`} fill={C} />{seq(5, (i) => <path key={i} d={`M${CX} ${CY}L-500 ${-240 + i * 330}L-500 ${-90 + i * 330}Z`} fill={[Y, B, '#2f7f7a', Y, B][i]} opacity={0.95} />)}
      <circle cx={CX} cy={CY} r={520} fill={C} /><circle cx={CX + 9} cy={CY + 15} r={478} fill={K} opacity={0.25} />
      <g transform={`translate(${CX} ${CY})`}><circle r={474} fill={K} /><circle r={474} fill="none" stroke="#3a3536" strokeWidth={5} />
        <g transform={`rotate(${720 * t})`}>{seq(13, (i) => <circle key={i} r={232 + i * 18} fill="none" stroke="#35302f" strokeWidth={3} />)}{seq(9, (i) => <circle key={i} r={250 + i * 25} fill="none" stroke="#4a4342" strokeWidth={2} strokeDasharray={`${90 + i * 30} ${60 + i * 17}`} />)}
          {/* label tengah = balapan */}<circle r={222} fill={B} />{seq(6, (i) => <path key={i} d={ov(64 + i * 13, 82)} fill="none" stroke={C} strokeWidth={i === 0 || i === 5 ? 5 : 2.6} />)}<path d={ov(58, 82)} fill="#2f7f7a" /><path d="M-82 -129V-64" stroke={C} strokeWidth={9} strokeDasharray="8 8" /><path d="M-74 -129V-64" stroke={K} strokeWidth={8} strokeDasharray="8 8" /><path d="M-170 0A170 170 0 0 1 0 -170" stroke={Y} strokeWidth={9} fill="none" strokeLinecap="round" transform="scale(1.19)" /><path d="M170 0A170 170 0 0 1 0 170" stroke={Y} strokeWidth={9} fill="none" strokeLinecap="round" transform="scale(1.19)" /><circle r={17} fill={C} /><circle r={8} fill={K} /></g>
        {/* kilau tetap */}{[[-60, 0.1], [120, 0.1]].map(([a], i) => <g key={i} transform={`rotate(${a + 2.5 * wave(t, 3)})`}><path d="M0 0L-64 -466A470 470 0 0 1 64 -466Z" fill="#fff" opacity={0.075} /><path d="M0 0L-24 -470A470 470 0 0 1 24 -470Z" fill="#fff" opacity={0.085} /></g>)}<circle r={222} fill="none" stroke={K} strokeWidth={5} />
        {/* titik pelari mengikut alur lingkaran */}{seq(4, (i) => { const R = 448 - i * 52, a = TAU * ((4 - i) * t * 1 + i * 0.27); return <g key={i}>{seq(14, (k) => <circle key={k} cx={Math.cos(a - k * 0.045) * R} cy={Math.sin(a - k * 0.045) * R} r={11 * (1 - k / 14)} fill={[Y, B, C, '#2f9f95'][i]} opacity={(1 - k / 14) ** 1.3} />)}</g>; })}
      </g>
      {/* lengan jarum */}
      <g transform={`translate(1730 190) rotate(${24 + arm})`}><path d="M10 16L-60 420L-170 560" stroke={K} strokeWidth={26} fill="none" opacity={0.22} strokeLinejoin="round" /><path d="M0 0V-96" stroke="#8a8078" strokeWidth={30} strokeLinecap="round" /><rect x={-38} y={-142} width={76} height={74} rx={12} fill={K} /><path d="M0 0L-70 404L-176 542" stroke="#f9f1de" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M-5 0L-75 400L-181 538" stroke="#b9ac98" strokeWidth={5} fill="none" strokeLinejoin="round" /><g transform="translate(-184 552) rotate(38)"><rect x={-30} y={-14} width={60} height={104} rx={9} fill={B} /><rect x={-30} y={-14} width={60} height={22} rx={8} fill={Y} /><path d="M0 90V108" stroke={K} strokeWidth={7} /></g></g><circle cx={1730} cy={190} r={68} fill={K} /><circle cx={1730} cy={190} r={50} fill={Y} /><circle cx={1730} cy={190} r={17} fill={K} />
      {/* tombol dan penanda kiri: gelung suara */}
      <circle cx={1740} cy={900} r={60} fill={K} /><g transform={`translate(1740 900) rotate(${40 * wave(t, 1)})`}><circle r={45} fill={B} /><path d="M0 -14V-40" stroke={C} strokeWidth={9} strokeLinecap="round" /></g>{seq(9, (i) => { const a = (-210 + i * 30) * (Math.PI / 180); return <circle key={i} cx={1740 + Math.cos(a) * 84} cy={900 + Math.sin(a) * 84} r={5.5} fill={i < 4.5 + 4 * wave(t, 1) ? B : K} />; })}
      {seq(11, (i) => { const h = 30 + 90 * Math.abs(wave(t, 2 + (i % 3), i * 0.17)); return <rect key={i} x={110 + i * 40} y={960 - h} width={24} height={h} rx={12} fill={K} />; })}
      {SP.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill={p > 0.6 ? K : C} opacity={0.2} />)}<path d={`M0 0H${W}V${H}H0ZM30 30V${H - 30}H${W - 30}V30Z`} fillRule="evenodd" fill={C} /><rect x={32} y={32} width={W - 64} height={H - 64} fill="none" stroke={K} strokeWidth={7} />{fr(0) < 0 ? <path d="M0 0" /> : null}
    </Sv>
  );
};
