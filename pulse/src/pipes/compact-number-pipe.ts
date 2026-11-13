import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
  name: 'compactNumber',
})
export class CompactNumberPipe implements PipeTransform {
  transform(value: number): string {
    const numDigits = value.toString().length;

    let divM = 0;
    if (numDigits > 5 && numDigits <= 10) {
      divM = value / 1000000;
      return divM.toFixed(2) + 'M';
    } else if (numDigits < 4) {
      divM = value / 1000;
      return divM.toFixed(2) + 'K';
    }

    return value.toString();
    //const divK = value / 1000;
  }
}
