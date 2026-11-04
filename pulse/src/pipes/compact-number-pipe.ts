import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
  name: 'compactNumber',
})
export class CompactNumberPipe implements PipeTransform {
  transform(value: number): string {
    const divM = value / 1000000;
    //const divK = value / 1000;

    return divM.toFixed(2) + 'M';
  }
}
