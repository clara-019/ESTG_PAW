import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MatPaginatorModule } from '@angular/material/paginator';
import { MatPaginator } from '@angular/material/paginator';

import { DoseType, getDoseType } from '../../../models/doseTypeEnum';
import { OrderBy } from '../../../models/orderByEnum';
import { Dish } from '../../../models/dish';
import { CartItem } from '../../../models/cartItem';
import { RestaurantName } from '../../../models/restaurantName';

import { AddToCartComponent } from '../../add-to-cart/add-to-cart.component';
import { DishDetailsComponent } from '../../dish-details/dish-details.component';

import { CartService } from '../../services/cart.service';
import { CategoriesRestService } from '../../rest-services/categories-rest.service';
import { DishesRestService } from '../../rest-services/dishes-rest.service';
import { RestaurantRestService } from '../../rest-services/restaurant-rest.service';

@Component({
  selector: 'app-search',
  imports: [
    CommonModule,
    FormsModule,
    DishDetailsComponent,
    AddToCartComponent,
    MatPaginatorModule,
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent implements OnInit {
  query: string = '';

  selectedOrderBy: OrderBy = OrderBy.PriceAsc;
  orderByOptions = Object.values(OrderBy);

  selectedDoseType: DoseType = DoseType.Individual;
  doseTypeOptions = Object.values(DoseType);

  categories: string[] = [];
  selectedCategories: string[] = [];

  minPrice: number = 0;
  maxPrice: number = 0;
  selectedMinPrice: number = 0;
  selectedMaxPrice: number = 0;

  restaurants: RestaurantName[] = [];
  selectedRestaurant: string[] = [];

  selectedDish: Dish | null = null;
  showDishDetails: boolean = false;

  dishes: Dish[] = [];

  selectedDishForCart: Dish | null = null;
  selectedDoseForCart: string = '';

  pageSize = 6;
  pageIndex = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantsRestService: RestaurantRestService,
    private categoriesRestService: CategoriesRestService,
    private dishesRestService: DishesRestService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.query = params['q'] || '';
      this.searchDishes();
    });

    this.categoriesRestService.getCategories().subscribe((data) => {
      this.categories = data;
    });

    this.restaurantsRestService.getNames().subscribe((data) => {
      this.restaurants = data;
    });
  }

  goToRestaurant(restaurant: string) {
    this.router.navigate(['/restaurant/', restaurant]);
  }

  getImageUrl(dishImage: string) {
    return 'http://localhost:3000/dishImages/' + dishImage;
  }

  searchDishes() {
    this.dishesRestService
      .search(
        this.query,
        this.selectedOrderBy,
        this.selectedDoseType,
        this.selectedCategories,
        this.selectedRestaurant
      )
      .subscribe((data) => {
        this.dishes = data;
        this.newMaxMinPrices();
      });
  }

  get filteredDishes() {
    return this.dishes.filter((dish) => {
      const price = dish.prices?.[this.selectedDoseType];
      return (
        price !== undefined &&
        price !== null &&
        price >= this.selectedMinPrice &&
        price <= this.selectedMaxPrice
      );
    });
  }

  newMaxMinPrices() {
    const prices = this.dishes
      .map((dish) => dish.prices?.[this.selectedDoseType])
      .filter(
        (price): price is number =>
          price !== undefined && price !== null && price >= 0
      );

    if (prices.length > 0) {
      this.minPrice = Math.min(...prices);
      this.maxPrice = Math.max(...prices);
      this.selectedMinPrice = this.minPrice;
      this.selectedMaxPrice = this.maxPrice;
    } else {
      this.minPrice = 0;
      this.maxPrice = 0;
      this.selectedMinPrice = 0;
      this.selectedMaxPrice = 0;
    }
  }

  // --- Funções de seleção e detalhes ---
  viewDetails(dish: Dish) {
    this.selectedDish = dish;
    this.showDishDetails = true;
  }

  closeDishDetails() {
    this.showDishDetails = false;
    this.selectedDish = null;
  }

  onCategoryChange(category: string) {
    if (!this.selectedCategories.includes(category)) {
      this.selectedCategories.push(category);
    } else {
      this.selectedCategories = this.selectedCategories.filter(
        (c) => c !== category
      );
    }
    this.searchDishes();
  }

  onRestaurantChange(restaurant: string) {
    if (!this.selectedRestaurant.includes(restaurant)) {
      this.selectedRestaurant.push(restaurant);
    } else {
      this.selectedRestaurant = this.selectedRestaurant.filter(
        (c) => c !== restaurant
      );
    }
    this.searchDishes();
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

  get paginatedDishes() {
    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredDishes.slice(start, end);
  }

  onPageChange(event: any) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }
}
