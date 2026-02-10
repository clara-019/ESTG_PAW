import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocationService } from '../../services/location.service';
import { Location } from '../../../models/location';
import { TopDishesComponent } from '../../top-dishes/top-dishes.component';
import { TopRestaurantsComponent } from '../../top-restaurants/top-restaurants.component';
import { Dish } from '../../../models/dish';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../../models/cartItem';
import { getDoseType } from '../../../models/doseTypeEnum';
import { DishDetailsComponent } from '../../dish-details/dish-details.component';
import { AddToCartComponent } from '../../add-to-cart/add-to-cart.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, TopDishesComponent, DishDetailsComponent, AddToCartComponent, TopRestaurantsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  showModal: boolean = false;
  searchQuery: string = '';
  suggestions: any[] = [];

  selectedDish: any = null;
  showDishDetails: boolean = false;
  selectedDishForCart: any = null;

  constructor(
    private router: Router,
    private locationService: LocationService,
    private cartService: CartService
  ) {}

  openLocationModal() {
    this.showModal = true;
  }

  closeLocationModal() {
    this.showModal = false;
    this.searchQuery = '';
    this.suggestions = [];
  }

  onSearchChange() {
    if (this.searchQuery.length < 3) return;
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      this.searchQuery
    )}`;

    fetch(url)
      .then((response) => response.json())
      .then((results) => {
        this.suggestions = results;
      });
  }

  selectSuggestion(suggestion: any) {
    const location: Location = new Location(suggestion.lat, suggestion.lon);
    this.locationService.saveLocation(location);
    this.closeLocationModal();
    this.router.navigate(['/search']);
  }

  useCurrentLocation() {
    navigator.geolocation.getCurrentPosition((position) => {
      const location: Location = new Location(
        position.coords.latitude,
        position.coords.longitude
      );

      this.locationService.saveLocation(location);

      this.closeLocationModal();
      this.router.navigate(['/search']);
    });
  }

  viewDetails(dish: any) {
    this.selectedDish = dish;
    this.showDishDetails = true;
  }

  closeDishDetails() {
    this.showDishDetails = false;
    this.selectedDish = null;
  }

  openAddToCart(dish: Dish) {
    const cart = this.cartService.getCart();
    const restaurantId = dish.restaurantId;
    const cartHasOtherRestaurant =
      cart.length > 0 &&
      cart.some((item: CartItem) => item.dish.restaurantId !== restaurantId);

    if (cartHasOtherRestaurant) {
      alert(
        '⚠️ Attention!\n\nYour cart contains dishes from another restaurant.\nIf you continue, the previously selected dishes will be removed from the cart.'
      );
    }
    this.selectedDishForCart = dish;
  }

  goToRestaurant(rest: any) {
    this.router.navigate(['/restaurant', rest._id]);
  }

  addToCart(event: { dish: Dish; doseType: string; quantity: number }) {
    const doseType = getDoseType(event.doseType);
    if (doseType === null) {
      alert('Invalid dose type selected.');
      return;
    }

    this.cartService.addToCart(
      new CartItem(event.dish, doseType, event.quantity)
    );
    this.selectedDishForCart = null;
  }
}
