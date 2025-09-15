import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'longText',
})
export class LongTextPipe implements PipeTransform {
  transform(value: string, arg: number): string {
    return value.length > arg ? value.substring(0, arg) + '...' : value;
  }
}
