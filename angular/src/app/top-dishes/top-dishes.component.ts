import { CommonModule } from '@angular/common';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Dish } from '../../models/dish';
import { DishesRestService } from '../rest-services/dishes-rest.service';

@Component({
  selector: 'app-top-dishes',
  imports: [CommonModule],
  templateUrl: './top-dishes.component.html',
  styleUrls: ['./top-dishes.component.css'],
})
export class TopDishesComponent implements OnInit {
  topDishes: Dish[] = [];

  @Output() viewDetails = new EventEmitter<any>();
  @Output() addToCart = new EventEmitter<any>();

  constructor(private dishRest: DishesRestService) {}

  ngOnInit() {
    this.dishRest.getTopDishes().subscribe((dishes: Dish[]) => {
      this.topDishes = dishes;
    });
  }

  onViewDetails(dish: Dish) {
    this.viewDetails.emit(dish);
  }

  onAddToCart(dish: Dish) {
    this.addToCart.emit(dish);
  }
}
