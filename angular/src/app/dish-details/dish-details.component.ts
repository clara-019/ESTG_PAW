import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-dish-details',
  imports: [CommonModule],
  templateUrl: './dish-details.component.html',
  styleUrl: './dish-details.component.css',
})
export class DishDetailsComponent {
  @Input() dish: any;
  @Output() addToCart = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  goToRestaurant() {
    if (this.dish && this.dish.restaurantId) {
      window.location.href = `/restaurant/${this.dish.restaurantId}`;
    }
  }
}
