import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShortenPipe } from './shorten.pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, ShortenPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // Date pipe
  toDate = new Date();

  //Slice Pipe
  title = 'Hello World';
  items = ['Item1', 'Item2', 'Item3', 'Item4', 'Item5'];

  //Uppercase and Lowercase Pipe
  guest = 'Welcome to angular';

  //Currency Pipe
  price = 240;

  //Custom Pipes
  name = 'Angular Frameworks';
}
