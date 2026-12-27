// Placeholder UK size chart — replace with the shop's verified brand chart.
export interface SizeChartRow {
  minCm: number;
  maxCm: number;
  uk: number;
  eu: number;
  isPlaceholder: true;
}

export const PLACEHOLDER_SIZE_CHART: SizeChartRow[] = [
  { minCm: 23.0, maxCm: 23.8, uk: 5, eu: 38, isPlaceholder: true },
  { minCm: 23.9, maxCm: 24.7, uk: 6, eu: 39, isPlaceholder: true },
  { minCm: 24.8, maxCm: 25.5, uk: 7, eu: 41, isPlaceholder: true },
  { minCm: 25.6, maxCm: 26.4, uk: 8, eu: 42, isPlaceholder: true },
  { minCm: 26.5, maxCm: 27.3, uk: 9, eu: 43, isPlaceholder: true },
  { minCm: 27.4, maxCm: 28.2, uk: 10, eu: 44, isPlaceholder: true },
  { minCm: 28.3, maxCm: 29.5, uk: 11, eu: 45, isPlaceholder: true },
];

export function cmToUkSize(cm: number): SizeChartRow {
  if (cm <= PLACEHOLDER_SIZE_CHART[0].maxCm) return PLACEHOLDER_SIZE_CHART[0];
  for (const row of PLACEHOLDER_SIZE_CHART) {
    if (cm >= row.minCm && cm <= row.maxCm) return row;
  }
  return PLACEHOLDER_SIZE_CHART[PLACEHOLDER_SIZE_CHART.length - 1];
}
