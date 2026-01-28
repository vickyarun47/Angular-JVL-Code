import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  fullName = 'One way/Two way data Binding';

  getName() {
    return 'Calling Method with Interpolation';
  }

  imageUrl = 'https://picsum.photos/200/300';
  imageAlt = 'Interpolation with Attribute Binding';

  // Property Binding

  title = 'Hi, This is for Property Binding';

  isDisabled = true;

  age = 26;

  user = {
    name: 'Vicky',
    age: 25,
    content: 'Property binding with safe navigation operator',
  };

  user1: any = null;

  user2: any = null;

  ngOnInit() {
    this.user2 = {
      name: 'Arun',
    };
  }

  // Event Binding

  clickcount = 0;

  clickme() {
    this.clickcount++;
  }
}
