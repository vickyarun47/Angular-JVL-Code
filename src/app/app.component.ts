import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // ngFor Example
  vijayMovies = ['Ghilli', 'Thuppaki', 'Pokkiri', 'Leo', 'Mersal'];
  suryaMovies = ['Ayan', 'Singam', 'Aadhavan', 'JaiBheem', 'Friends'];
  rajiniMovies = ['Bhasha', 'Muthu', 'Sivaji', 'Enthiran', 'Coolie'];
  ajithMovies = ['Mankatha', 'Alwar', 'Veeram', 'Vivegam', 'Billa'];

  // ngIf Example

  showMe = true;

  //ngSwitch

  role = ''; // default

  //ngClass Example

  applyRed = true;
}
