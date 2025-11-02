import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sliceGroups',
})
export class SliceGroupsPipe implements PipeTransform {
  transform(items: any[], groupSize: number): any[][] {
    if (!items || groupSize <= 0) return [];
    const groups: any[][] = [];
    for (let i = 0; i < items.length; i += groupSize) {
      groups.push(items.slice(i, i + groupSize));
    }
    return groups;
  }
}
