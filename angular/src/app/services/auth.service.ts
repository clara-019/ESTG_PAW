import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CurrentUser } from '../../models/currentUser';
import { LocationService } from './location.service';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private locationService: LocationService,
    private cartService: CartService
  ) {}

  private loggedIn = new BehaviorSubject<boolean>(
    !!localStorage.getItem('currentUser')
  );
  isLoggedIn$ = this.loggedIn.asObservable();

  isLoggedIn(): boolean {
    return this.loggedIn.getValue();
  }

  login(user: CurrentUser) {
    if (user && user.token) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.loggedIn.next(true);
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.locationService.removeLocation();
    this.cartService.clearCart();
    this.loggedIn.next(false);
  }
}
