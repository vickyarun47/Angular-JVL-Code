import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './Input-Output-Decorator/form/form.component';
import { ListComponent } from './Input-Output-Decorator/list/list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormComponent, ListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  carLists: string[] = [];

  onCarAdded(nameCar: string) {
    console.log(nameCar, 'From App Component');
    this.carLists.push(nameCar);
  }
}
