import type { CSSProperties } from 'react';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spin: string;
  color: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '6%', size: 12, duration: '17s', delay: '-2s', driftX: '44px', spin: '240deg', color: '#f3b7c8' },
  { id: 2, left: '14%', size: 9, duration: '21s', delay: '-9s', driftX: '-32px', spin: '190deg', color: '#f8ccd9' },
  { id: 3, left: '24%', size: 14, duration: '19s', delay: '-5s', driftX: '52px', spin: '310deg', color: '#eab0c2' },
  { id: 4, left: '38%', size: 10, duration: '23s', delay: '-14s', driftX: '-28px', spin: '220deg', color: '#f6d5df' },
  { id: 5, left: '54%', size: 11, duration: '18s', delay: '-7s', driftX: '36px', spin: '270deg', color: '#f0b6c8' },
  { id: 6, left: '68%', size: 13, duration: '22s', delay: '-11s', driftX: '-42px', spin: '200deg', color: '#f5c7d5' },
  { id: 7, left: '79%', size: 10, duration: '16s', delay: '-4s', driftX: '29px', spin: '290deg', color: '#e8a8bd' },
  { id: 8, left: '89%', size: 12, duration: '20s', delay: '-15s', driftX: '-38px', spin: '250deg', color: '#f9d4df' },
  { id: 9, left: '46%', size: 8, duration: '24s', delay: '-18s', driftX: '26px', spin: '180deg', color: '#efd0aa' },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden no-print"
      aria-hidden="true"
    >
      {PETALS.map((petal) => {
        const style = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 1.35)}px`,
          backgroundColor: petal.color,
          borderRadius: '65% 35% 60% 40% / 55% 45% 55% 45%',
          ['--duration' as string]: petal.duration,
          ['--delay' as string]: petal.delay,
          ['--drift-x' as string]: petal.driftX,
          ['--spin' as string]: petal.spin,
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            style={style}
            className="petal-node absolute -top-6 opacity-60"
          />
        );
      })}
    </div>
  );
}
