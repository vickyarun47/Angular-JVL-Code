import { Component, signal, Signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
})
export class CounterComponent {
  // count = 0;

  // doublecount = this.count * 2;

  // increment() {
  //   this.count++;
  // }

  count = signal(0);

  doublecount: Signal<number> = computed(() => this.count() * 2);

  increment() {
    this.count.set(this.count() + 1);
  }

  userName = signal('Vicky');

  changeName() {
    this.userName.set('Arun');
  }

  price = signal(100);
  quantity = signal(2);

  total = computed(() => this.price() * this.quantity());
}
