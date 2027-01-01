import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, iso, L, mod, P2, rnd, S, sh} from './kit1720';

/** Isometrik: khemah mekanik di paddock, basikal di dirian dengan roda diuji. */
export const P0862MechanicTent: React.FC = () => {
  const t = useT(), P = iso(960, 560, 1.0);
  const box = (x: number, y: number, w: number, d: number, h: number, c: string, z = 0) => <g><path d={L([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], true)} fill={sh(c, -0.1)} /><path d={L([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], true)} fill={sh(c, -0.32)} /><path d={L([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], true)} fill={sh(c, 0.18)} /></g>;
  const inx = (x: number, y: number, z: number, e: React.ReactNode) => { const [a, b] = P(x, y, z); return <g transform={`translate(${a} ${b}) matrix(0.866 0.5 0 1 0 0)`}>{e}</g>; };
  const bike = (x: number, y: number, z: number, f: string, a: number, s = 0.72) => inx(x, y, z, <Bike s={s} a={a} k={a / 2 + 20} n={12} deep={8} c={{f, tire: '#1d2733', rim: '#55647a', seat: '#1d2733', bar: '#1d2733'}} />), fl = 8 * wave(t, 2);
  return <S bg="#f5c84b">
    <defs><G id="b" r s={[[0, '#fbdc7d'], [1, '#eeb52e']]} v={[0.5, 0.5, 0.7]} /></defs><rect width={1920} height={1080} fill="url(#b)" />
    {arr(21, (i) => <g key={i} stroke="#e0a423" strokeWidth={2} opacity={0.6}><path d={`M${P(-1000 + i * 100, -1000)}L${P(-1000 + i * 100, 1000)}M${P(-1000, -1000 + i * 100)}L${P(1000, -1000 + i * 100)}`} /></g>)}
    <g transform="translate(960 610) scale(0.84) translate(-960 -520)">
    <path d={L([P(-430, -360), P(470, -360), P(470, 420), P(-430, 420)], true)} fill="#1f3552" opacity={0.18} transform="translate(24 30)" /><path d={L([P(-430, -360), P(470, -360), P(470, 420), P(-430, 420)], true)} fill="#3f6ea8" />{arr(9, (i) => arr(8, (j) => (i + j) % 2 ? <path key={i + '-' + j} d={L([P(-430 + i * 100, -360 + j * 97.5), P(-330 + i * 100, -360 + j * 97.5), P(-330 + i * 100, -262.5 + j * 97.5), P(-430 + i * 100, -262.5 + j * 97.5)], true)} fill="#4b7cb8" /> : null))}
    {/* dinding belakang dan roda ganti */}
    <path d={L([P(-430, -360), P(470, -360), P(470, -360, 330), P(-430, -360, 330)], true)} fill="#e9eef5" /><path d={L([P(-430, -360), P(-430, 420), P(-430, 420, 330), P(-430, -360, 330)], true)} fill="#c9d4e2" />
    {arr(5, (i) => inx(-320 + i * 165, -352, 190, <g><circle r={66} fill="none" stroke="#1d2733" strokeWidth={11} /><circle r={56} fill="none" stroke={['#e4572e', '#55647a', '#3f6ea8', '#55647a', '#e4572e'][i]} strokeWidth={9} /><g transform={`rotate(${(i % 2 ? -1 : 1) * 12 * wave(t, 1, i * 0.2)})`}>{arr(12, (k) => <path key={k} d="M0 0V-52" stroke="#8b99ab" strokeWidth={2} transform={`rotate(${k * 30})`} />)}</g><circle r={8} fill="#55647a" /><path d="M0 -66V-112" stroke="#8b99ab" strokeWidth={6} /></g>))}
    {arr(4, (i) => { const [a, b] = P(-424, -220 + i * 160, 230); return <g key={i} transform={`translate(${a} ${b}) matrix(0.866 -0.5 0 1 0 0)`}><rect x={-50} y={0} width={100} height={70} rx={8} fill="#fff" stroke="#8fa3bd" strokeWidth={4} />{arr(4, (k) => <path key={k} d={`M${-34 + k * 23} 12v${24 + ((k * 7 + i * 3) % 4) * 8}`} stroke={k % 2 ? '#e4572e' : '#55647a'} strokeWidth={8} strokeLinecap="round" />)}</g>; })}
    {box(-400, -330, 300, 90, 90, '#e4572e')}{arr(3, (i) => <path key={i} d={`M${P(-380 + i * 96, -239, 46)}L${P(-320 + i * 96, -239, 46)}`} stroke="#fff" strokeWidth={6} />)}{arr(5, (i) => <g key={i}>{box(-385 + i * 55, -310, 30, 40, 24 + (i % 3) * 16, ['#f5c84b', '#3f6ea8', '#fff', '#55647a', '#f5c84b'][i], 90)}</g>)}
    {bike(260, -200, 0, '#ffffff', 10 * wave(t, 1))}
    {/* dirian kerja */}
    {box(-20, 96, 120, 90, 12, '#55647a')}<path d={L([P(36, 140, 10), P(36, 140, 300)])} stroke="#55647a" strokeWidth={20} strokeLinecap="round" /><path d={L([P(36, 140, 10), P(36, 140, 300)])} stroke="#a9b7c8" strokeWidth={6} strokeLinecap="round" />
    {bike(60, 150, 104, '#e4572e', t * 360 * 6, 0.86)}<path d={L([P(36, 140, 300), P(-20, 160, 300)])} stroke="#f5c84b" strokeWidth={22} strokeLinecap="round" />
    {/* alat terapung dalam gerakan kerja */}
    {inx(250, 190, 214, <g transform={`rotate(${30 * wave(t, 3)})`}><path d="M-9 -84V10A22 22 0 1 0 9 10V-84A22 22 0 1 0 -9 -84Z" fill="#a9b7c8" stroke="#1d2733" strokeWidth={4} /></g>)}
    {bike(-170, 330, 0, '#3bb273', 0)}{bike(210, 360, 0, '#8a5fbf', 10 * wave(t, 1, 0.4))}
    {box(380, 60, 70, 180, 110, '#1f3552')}{arr(3, (i) => <path key={i} d={`M${P(451, 74, 24 + i * 32)}L${P(451, 226, 24 + i * 32)}`} stroke={i === Math.floor(mod(t * 2) * 3) ? '#f5c84b' : '#55647a'} strokeWidth={9} />)}
    {/* bumbung khemah separa telus */}
    {([[-430, 420], [470, 420], [470, -360]] as P2[]).map(([x, y], i) => <path key={i} d={L([P(x, y), P(x, y, 330)])} stroke="#f7f9fc" strokeWidth={14} strokeLinecap="round" />)}
    <path d={L([P(-460, 450, 330), P(500, 450, 330), P(20, 30, 540)], true)} fill="#2f5b94" opacity={0.42} /><path d={L([P(500, 450, 330), P(500, -390, 330), P(20, 30, 540)], true)} fill="#1f4273" opacity={0.5} /><path d={L([P(-460, 450, 330), P(-460, -390, 330), P(20, 30, 540)], true)} fill="#6f9dd6" opacity={0.6} /><path d={L([P(500, -390, 330), P(-460, -390, 330), P(20, 30, 540)], true)} fill="#4b7cb8" opacity={0.6} />
    {arr(12, (i) => { const a = P(-460 + i * 80, 450, 330), b = P(-380 + i * 80, 450, 330); return <path key={i} d={`M${a}L${b}L${b[0]} ${b[1] + 30}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 52 + fl * 0.4} ${a[0]} ${a[1] + 30}Z`} fill={i % 2 ? '#fff' : '#3f6ea8'} />; })}{arr(10, (i) => { const a = P(500, 450 - i * 84, 330), b = P(500, 366 - i * 84, 330); return <path key={i} d={`M${a}L${b}L${b[0]} ${b[1] + 30}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 52 + fl * 0.4} ${a[0]} ${a[1] + 30}Z`} fill={i % 2 ? '#dfe7f1' : '#2f5b94'} />; })}
    <path d={L([P(20, 30, 540), P(20, 30, 620)])} stroke="#fff" strokeWidth={8} /><path d={`M${P(20, 30, 620)}q40 ${-10 + fl} 84 ${fl}v40q-44 ${-fl} -84 0z`} fill="#e4572e" />
    {rnd(3, 5, (r, i) => { const [x, y] = P(-700 + i * 60 + r() * 20, 540 - i * 30); return <g key={i}><path d={`M${x - 22} ${y}L${x - 6} ${y - 66}H${x + 6}L${x + 22} ${y}Z`} fill="#e4572e" /><path d={`M${x - 15} ${y - 24}L${x - 10} ${y - 44}H${x + 10}L${x + 15} ${y - 24}Z`} fill="#fff" /></g>; })}
    </g>
  </S>;
};
