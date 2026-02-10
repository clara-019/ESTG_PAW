import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DishDetailsComponent } from '../../dish-details/dish-details.component';
import { CartItem } from '../../../models/cartItem';
import { Dish } from '../../../models/dish';
import { CartService } from '../../services/cart.service';
import { getDoseType } from '../../../models/doseTypeEnum';
import { AddToCartComponent } from '../../add-to-cart/add-to-cart.component';
import { DishesRestService } from '../../rest-services/dishes-rest.service';
import { RestaurantRestService } from '../../rest-services/restaurant-rest.service';
import { MenuRestService } from '../../rest-services/menu-rest.service';
import { Menu } from '../../../models/menu';

@Component({
  selector: 'app-restaurant',
  imports: [CommonModule, DishDetailsComponent, AddToCartComponent],
  templateUrl: './restaurant.component.html',
  styleUrl: './restaurant.component.css',
})
export class RestaurantComponent implements OnInit {
  restaurant: any;
  menus: Menu[] = [];
  dishes: Dish[] = [];
  error: string = '';
  copied: boolean = false;
  selectedDish: Dish | null = null;
  showDishDetails: boolean = false;

  selectedDishForCart: Dish | null = null;
  selectedDoseForCart: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantsRestService: RestaurantRestService,
    private menuRestService: MenuRestService,
    private dishRestService: DishesRestService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.restaurantsRestService.getRestaurantById(id).subscribe({
        next: (data) => (this.restaurant = data),
        error: (err) => (this.error = 'Restaurant not found'),
      });
      this.menuRestService.getRestaurantMenus(id).subscribe({
        next: (data) => (this.menus = data),
        error: (err) => (this.error = 'Restaurant not found'),
      });
      this.dishRestService.getRestaurantDishes(id).subscribe({
        next: (data) => (this.dishes = data),
        error: (err) => (this.error = 'Restaurant not found'),
      });
      console.log(this.menus);
    } else {
      this.error = 'No restaurant id provided';
    }
  }

  copyAddress() {
    if (this.restaurant?.address) {
      navigator.clipboard.writeText(this.restaurant.address);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    }
  }

  goBack() {
    this.router.navigate(['/search']);
  }

  getDishesForMenu(menuId: string) {
    return this.dishes.filter((dish) => dish.menuId === menuId);
  }

  viewDetails(dish: Dish) {
    this.selectedDish = dish;
    this.showDishDetails = true;
  }

  closeDishDetails() {
    this.showDishDetails = false;
    this.selectedDish = null;
  }

  openAddToCart(dish: any) {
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
