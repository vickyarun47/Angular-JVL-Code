// import { Directive } from '@angular/core';

// @Directive({
//   selector: '[appTextColor]'
// })
// export class TextColorDirective {

//   constructor() { }

// }

import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appTextColor]',
})
export class TextColorDirective implements OnInit {
  @Input() appTextColor = '';

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.el.nativeElement.style.color = this.appTextColor;
  }
}
