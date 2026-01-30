import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormComponent } from './form/form.component';
import { ListComponent } from './list/list.component';
import { ChildComponent } from './child/child.component';
import { Child1Component } from './child1/child1.component';
import { Parent1Component } from './parent1/parent1.component';
import { ParentComponent } from "./parent/parent.component";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormComponent,
    ListComponent,
    Parent1Component,
    ParentComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  carLists: string[] = [];

  onCarAdded(carName: string) {
    console.log(carName, 'From App Component');
    this.carLists.push(carName);
  }
}
