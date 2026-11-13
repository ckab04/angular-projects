import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'change',
})
export class ChangePipe implements PipeTransform {
  transform(value: number, previousClose: number): string {
    // No valid reference price: a percentage would be Infinity or NaN.
    if (!Number.isFinite(value) || !Number.isFinite(previousClose) || previousClose <= 0) {
      return '—';
    }

    const percent = ((value - previousClose) / previousClose) * 100;
    // Round first, then decide the sign: -0.001 must not display as "-0.00%".
    const rounded = Math.round(percent * 100) / 100;

    if (rounded === 0) {
      return '0.00%';
    }
    // toFixed already adds "-" for negative numbers; only positives need a sign.
    return (rounded > 0 ? '+' : '') + rounded.toFixed(2) + '%';
  }
}
