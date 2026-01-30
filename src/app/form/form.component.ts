import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css',
})
export class FormComponent {
  // carName: string = '';
  // onSubmit() {
  //   console.log(this.carName);
  //   this.carName = '';
  // }

  //SENDING THE VALUE OUTSIDE

  carName: string = '';
  @Output() carAdded = new EventEmitter<string>();
  onSubmit() {
    console.log(this.carName);
    this.carAdded.emit(this.carName);
    this.carName = '';
  }
}
