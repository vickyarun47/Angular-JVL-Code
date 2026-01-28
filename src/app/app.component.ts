import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  vijayMovies = ['Ghilli', 'Thuppaki', 'Pokkiri', 'Leo', 'Mersal'];
  suryaMovies = ['Ayan', 'Singam', 'Aadhavan', 'JaiBheem', 'Friends'];
  rajiniMovies = ['Bhasha', 'Muthu', 'Sivaji', 'Enthiran', 'Coolie'];
  ajithMovies = ['Mankatha', 'Alwar', 'Veeram', 'Vivegam', 'Billa'];
}
