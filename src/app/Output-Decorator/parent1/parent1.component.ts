import { Component } from '@angular/core';
import { Child1Component } from "../child1/child1.component";

@Component({
  selector: 'app-parent1',
  imports: [Child1Component],
  templateUrl: './parent1.component.html',
  styleUrl: './parent1.component.css',
})
export class Parent1Component {
  messageFromChild: string = '';

  receiveMessage(message: string) {
    this.messageFromChild = message;
  }
}
