import React from 'react';

/* İzometrik çizim: x sağa, y sola doğru derinleşir, z yukarı çıkar */
const COS30 = Math.cos(Math.PI / 6);
const point = (x: number, y: number, z: number) =>
  `${((x - y) * COS30).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;

type Tone = [top: string, left: string, right: string];
type Vec = [number, number, number];

const PAPER: Tone = ['#eef4f3', '#b9cac8', '#8fa5a3'];
const DARK: Tone = ['#33453f', '#22312c', '#182420'];
const MINT: Tone = ['#5ff5d0', '#2bbf9f', '#1b8b76'];
const CORK: Tone = ['#f4b468', '#cb8a42', '#a66b2e'];

const Box: React.FC<{ at: Vec; size: Vec; tone: Tone }> = ({ at: [x, y, z], size: [w, d, h], tone }) => (
  <>
    <polygon
      fill={tone[1]}
      points={[point(x, y + d, z + h), point(x + w, y + d, z + h), point(x + w, y + d, z), point(x, y + d, z)].join(' ')}
    />
    <polygon
      fill={tone[2]}
      points={[point(x + w, y, z + h), point(x + w, y + d, z + h), point(x + w, y + d, z), point(x + w, y, z)].join(' ')}
    />
    <polygon
      fill={tone[0]}
      points={[point(x, y, z + h), point(x + w, y, z + h), point(x + w, y + d, z + h), point(x, y + d, z + h)].join(' ')}
    />
  </>
);

const COLUMNS = 6;
const ROWS = 3;

const isRaised = (column: number, row: number) => column === 4 && row === 1;

export const CigarettePack: React.FC = () => (
  <svg
    className="pack-art"
    viewBox="-125 -172 250 316"
    role="img"
    aria-label="Açık sigara paketi çizimi. Sigaralardan biri yeşil ve ötekilerden yüksek."
  >
    <Box at={[-34, -34, -14]} size={[160, 120, 8]} tone={DARK} />
    <Box at={[-16, -16, -6]} size={[124, 84, 6]} tone={MINT} />
    <Box at={[0, 0, 0]} size={[92, 50, 62]} tone={PAPER} />
    <Box at={[0, 0, 62]} size={[92, 50, 22]} tone={DARK} />
    <Box at={[0, 0, 84]} size={[92, 50, 34]} tone={PAPER} />
    <polygon fill="#0b1512" points={[point(3, 3, 118), point(89, 3, 118), point(89, 47, 118), point(3, 47, 118)].join(' ')} />
    {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
      const column = i % COLUMNS;
      const row = Math.floor(i / COLUMNS);
      const raised = isRaised(column, row);
      return (
        <Box
          key={i}
          at={[6 + column * 14.2, 5 + row * 14, 118]}
          size={[11, 11, raised ? 62 : 14 + ((column * 5 + row * 3) % 4) * 2]}
          tone={raised ? MINT : CORK}
        />
      );
    })}
  </svg>
);
