/**
 * Turkish locale numeric formatters (50.093, %49,01, 0,7264)
 * Ensures consistent formatting across KPI cards, ECharts tooltips, tables, and drawers.
 */

const trIntFormatter = new Intl.NumberFormat('tr-TR', {
  maximumFractionDigits: 0,
});

export function formatTrInt(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return trIntFormatter.format(Math.round(value));
}

export function formatTrDecimal(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatTrPercent(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '%0,00';
  return `%${formatTrDecimal(value, decimals)}`;
}

export function formatTrSignedPoints(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0,00 puan';
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${formatTrDecimal(Math.abs(value), decimals)} puan`;
}

export function formatTrSignedDelta(value: number, decimals = 2, suffix = ''): string {
  if (!Number.isFinite(value)) return `0${suffix}`;
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${formatTrDecimal(Math.abs(value), decimals)}${suffix}`;
}

export function formatCompactTr(value: number): string {
  if (!Number.isFinite(value)) return '0';
  if (Math.abs(value) >= 1000) {
    return `${formatTrDecimal(value / 1000, 1)} B`;
  }
  return formatTrInt(value);
}
