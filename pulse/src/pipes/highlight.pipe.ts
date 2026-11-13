import { PipeTransform, Pipe } from '@angular/core';
import { MatchingValue } from '../models/matching-value';

@Pipe({
  name: 'highlight',
})
export class HighLightPipe implements PipeTransform {
  transform(value: string, enteredSearchValue: string): MatchingValue[] {
    const term = enteredSearchValue.trim().toLowerCase();
    if (!term) {
      return [{ text: value, match: false }];
    }

    // Search in a lowercased copy, but cut the pieces from the original
    // so the original capital letters are kept. Positions are the same in both.
    // (indexOf, not RegExp: "." and "(" in the term are matched literally.)
    const lower = value.toLowerCase();
    const pieces: MatchingValue[] = [];
    let start = 0;
    let index = lower.indexOf(term, start);

    while (index !== -1) {
      if (index > start) {
        pieces.push({ text: value.slice(start, index), match: false });
      }
      pieces.push({ text: value.slice(index, index + term.length), match: true });
      start = index + term.length;
      index = lower.indexOf(term, start);
    }

    if (start < value.length) {
      pieces.push({ text: value.slice(start), match: false });
    }

    return pieces;
  }
}
