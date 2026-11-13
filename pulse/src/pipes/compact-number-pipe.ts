import { PipeTransform, Pipe } from '@angular/core';

// Largest first, so the first unit that fits is the right one.
const UNITS = [
  { value: 1_000_000_000_000, suffix: 'T' },
  { value: 1_000_000_000, suffix: 'B' },
  { value: 1_000_000, suffix: 'M' },
  { value: 1_000, suffix: 'K' },
];

@Pipe({
  name: 'compactNumber',
})
export class CompactNumberPipe implements PipeTransform {
  transform(value: number, decimals = 1): string {
    if (!Number.isFinite(value)) {
      return '—';
    }

    const sign = value < 0 ? '-' : '';
    const abs = Math.abs(value);

    for (let i = 0; i < UNITS.length; i++) {
      const unit = UNITS[i];
      if (abs >= unit.value) {
        return sign + (abs / unit.value).toFixed(decimals) + unit.suffix;
      }

      // Rounding can push a value into the next unit: 999_950 would be "1000.0K".
      // If the rounded result reaches 1000 of the smaller unit, use this unit instead.
      const next = UNITS[i + 1];
      if (next && Number((abs / next.value).toFixed(decimals)) >= 1000) {
        return sign + (abs / unit.value).toFixed(decimals) + unit.suffix;
      }
    }

    return sign + abs.toString();
  }
}
