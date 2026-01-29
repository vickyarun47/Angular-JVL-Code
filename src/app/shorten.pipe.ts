// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'shorten'
// })
// export class ShortenPipe implements PipeTransform {

//   transform(value: unknown, ...args: unknown[]): unknown {
//     return null;
//   }

// }

//CUSTOM PIPES IN ANGULAR

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shorten',
})
export class ShortenPipe implements PipeTransform {
  transform(value: string, limit: number): string {
    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}
