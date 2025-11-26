import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'card',
})
export class CardPipe implements PipeTransform {
transform(value: string): string {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length !== 16) {
      return value;
    }
    return cleaned.match(/.{1,4}/g)?.join(' - ') || value;
  }

}
