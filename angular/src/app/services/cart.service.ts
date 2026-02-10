import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../../models/cartItem';
import { Dish } from '../../models/dish';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>(this.getCart());
  cartItems$ = this.cartItems.asObservable();

  private cartStartTime = new BehaviorSubject<Date>(this.getCartStartTime());
  cartStartTime$ = this.cartStartTime.asObservable();

  getCart(): CartItem[] {
    const raw = JSON.parse(localStorage.getItem('cart') || '[]');
    return raw.map(
      (item: any) =>
        new CartItem(
          new Dish(
            item.dish._id,
            item.dish.name,
            item.dish.description,
            item.dish.prices,
            item.dish.menuId,
            item.dish.restaurantId,
            item.dish.image,
            item.dish.category,
            item.dish.nutritionalInformation
          ),
          item.doseType,
          item.quantity
        )
    );
  }

  getCartStartTime(): Date {
    return JSON.parse(localStorage.getItem('cartStartTime')|| Date.now().toString());
  }

  addToCart(item: CartItem) {
    const cart = this.getCart();
    const restaurantId = item.dish.restaurantId;
    const cartHasOtherRestaurant =
      cart.length > 0 &&
      cart.some((item: CartItem) => item.dish.restaurantId !== restaurantId);

    if (cartHasOtherRestaurant) {
      this.clearCart();
    }

    if (
      cart.some(
        (i: CartItem) =>
          i.dish._id === item.dish._id && i.doseType === item.doseType
      )
    ) {
      cart.forEach((i: CartItem) => {
        if (i.dish._id === item.dish._id && i.doseType === item.doseType) {
          i.quantity += item.quantity;
        }
      });
      localStorage.setItem('cart', JSON.stringify(cart));
      this.cartItems.next(this.getCart());
    } else {
      cart.push(item);
      localStorage.setItem('cart', JSON.stringify(cart));
      this.cartItems.next(this.getCart());
    }

    localStorage.setItem('cartStartTime', Date.now().toString());
    this.cartStartTime.next(this.getCartStartTime());
  }

  removeFromCart(index: number) {
    const cart = this.getCart();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartItems.next(this.getCart());
    localStorage.setItem('cartStartTime', Date.now().toString());
    this.cartStartTime.next(this.getCartStartTime());
  }

  clearCart() {
    localStorage.removeItem('cart');
    localStorage.removeItem('cartStartTime');
    this.cartItems.next(this.getCart());
    this.cartStartTime.next(this.getCartStartTime());
  }
}
