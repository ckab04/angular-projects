import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
  name: 'relativeTime',
})
export class RelativeNumberPipe implements PipeTransform {
  transform(value: Date): string {
    const now = new Date();

    const diffMs = now.getTime() - value.getTime();
    const diffMs2 = Math.floor(diffMs / 1000);
    return diffMs2.toString() + 's ago';
  }
}

