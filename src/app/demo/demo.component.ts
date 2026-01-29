import { Component } from '@angular/core';
import { HighlightDirective } from '../highlight.directive';
import { TextColorDirective } from "../text-color.directive";

@Component({
  selector: 'app-demo',
  imports: [HighlightDirective, TextColorDirective],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css',
})
export class DemoComponent {}
