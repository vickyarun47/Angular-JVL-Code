import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './Input-Output-Decorator/form/form.component';
import { ListComponent } from './Input-Output-Decorator/list/list.component';
import { ChildComponent } from './Input-Decorator/child/child.component';
import { ParentComponent } from './Input-Decorator/parent/parent.component';
import { Parent1Component } from './Output-Decorator/parent1/parent1.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormComponent,
    ListComponent,
    ChildComponent,
    ParentComponent,
    Parent1Component,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  carLists: string[] = [];
  userName: string = 'Angular Beginner';

  onCarAdded(nameCar: string) {
    console.log(nameCar, 'From App Component');
    this.carLists.push(nameCar);
  }
}
