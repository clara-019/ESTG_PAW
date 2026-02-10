import { CommonModule } from '@angular/common';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { RestaurantRestService } from '../rest-services/restaurant-rest.service';

@Component({
  selector: 'app-top-restaurants',
  imports: [CommonModule],
  templateUrl: './top-restaurants.component.html',
  styleUrls: ['./top-restaurants.component.css'],
})
export class TopRestaurantsComponent implements OnInit {
  topRestaurants: any[] = [];

  @Output() viewDetails = new EventEmitter<any>();

  constructor(private restaurantRest: RestaurantRestService) {}

  ngOnInit() {
    this.restaurantRest.getTopRestaurants().subscribe((restaurants: any[]) => {
      this.topRestaurants = restaurants;
    });
  }

  onViewDetails(rest: any) {
    this.viewDetails.emit(rest);
  }
}
