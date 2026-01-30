import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.component.html',
  styleUrl: './child1.component.css',
})
export class Child1Component {
  @Output() childMessage = new EventEmitter<string>();

  sendDataToParent() {
    this.childMessage.emit('Hello Parent! This message is from Child!');
  }
}
