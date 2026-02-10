import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/cartItem';
import { StripeRestService } from '../rest-services/stripe-rest.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  taxId: number | undefined = undefined;

  @Output() close = new EventEmitter<void>();

  countdown: number = 600; // segundos (10 minutos)
  countdownDisplay: string = '';
  timerSub: Subscription | null = null;

  constructor(
    private cartService: CartService,
    private stripeRestService: StripeRestService
  ) {
    this.loadCart();
  }

  ngOnInit() {
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
    });
    this.cartService.cartStartTime$.subscribe((cartStartTime: Date) => {
      this.startCountdown(cartStartTime);
    });
  }

  startCountdown(cartStartTime: Date) {
    if (this.timerSub) {
      this.timerSub.unsubscribe();
      this.timerSub = null;
    }

    const startTime = Number(cartStartTime);
    if (!startTime) {
      this.countdown = 600;
      this.countdownDisplay = this.formatCountdown(this.countdown);
      return;
    }
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    this.countdown = Math.max(600 - elapsed, 0);
    this.countdownDisplay = this.formatCountdown(this.countdown);

    this.timerSub = interval(1000).subscribe(() => {
      this.countdown--;
      this.countdownDisplay = this.formatCountdown(this.countdown);
      if (this.countdown <= 0) {
        this.cartService.clearCart();
        this.timerSub?.unsubscribe();
        this.timerSub = null;
      }
    });
  }

  formatCountdown(seconds: number): string {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
  }

  removeItem(index: number) {
    this.cartService.removeFromCart(index);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  getCartTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }

  checkout() {
    this.stripeRestService.checkout(this.cartItems, this.taxId).subscribe((response) => {
      window.location.href = response.url;
      this.clearCart();
    });
  }

  hasLocation(): boolean {
    return !!localStorage.getItem('deliveryLocation');
  }

  get isTaxIdValid(): boolean {
    return /^\d{9}$/.test(this.taxId?.toString() || '') || this.taxId === undefined;
  }
}
