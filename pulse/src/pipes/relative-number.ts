import { PipeTransform, Pipe } from '@angular/core';

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

@Pipe({
  name: 'relativeTime',
})
export class RelativeNumberPipe implements PipeTransform {
  // `now` is an argument (not read inside) so the pipe stays pure:
  // it re-runs only when the caller passes a new `now`, e.g. every second.
  transform(value: Date, now: number): string {
    const time = value.getTime();
    if (!Number.isFinite(time)) {
      return '—';
    }

    // Clamp at 0: a date slightly in the future (clock skew) shouldn't show "-2s ago".
    const seconds = Math.max(0, Math.floor((now - time) / 1000));

    if (seconds < MINUTE) return `${seconds}s ago`;
    if (seconds < HOUR) return `${Math.floor(seconds / MINUTE)}m ago`;
    if (seconds < DAY) return `${Math.floor(seconds / HOUR)}h ago`;
    return `${Math.floor(seconds / DAY)}d ago`;
  }
}
