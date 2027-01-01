// Las cuatro piezas del símbolo, sobre una retícula de 100 con un 4 % de separación.
// Son las cuatro áreas de Eraldia, en el orden de SERVICE_AREA_IDS. La cuarta va girada.
export const piecesAt = (x: number, y: number) => [
  `M${x + 48} ${y}v48h-48c0-26.5 21.5-48 48-48z`,
  `M${x + 52} ${y}v48h48c0-26.5-21.5-48-48-48z`,
  `M${x + 48} ${y + 100}v-48h-48c0 26.5 21.5 48 48 48z`,
  `M${x + 100} ${y + 52}v48h-48c0-26.5 21.5-48 48-48z`,
];
