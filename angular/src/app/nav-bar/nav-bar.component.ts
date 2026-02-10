import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LocationService } from '../services/location.service';
import { Location } from '../../models/location';
import { CartService } from '../services/cart.service';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, FormsModule, CartComponent],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent implements OnInit {
  isLogged: boolean = false;
  query: string = '';
  location: string = '';
  showCart = false;
  cartCount = 0;

  constructor(
    private router: Router,
    private authService: AuthService,
    private locationService: LocationService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.authService.isLoggedIn$.subscribe((status) => {
      this.isLogged = status;
    });

    this.locationService.currentLocation$.subscribe((loc) => {
      if (loc && typeof loc.latitude === 'number' && typeof loc.longitude === 'number') {
        this.location = `${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`;
      } else {
        this.location = "";
      }
      console.log('Current location:', typeof loc.latitude === 'number');
    });

    this.cartService.cartItems$.subscribe((items) => {
      this.cartCount = items.length;
    });
  }

  logout() {
    this.authService.logout();
    
    this.router.navigate(['/']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }
  goToLogin() {
    this.router.navigate(['/login']);
  }
  goToRegister() {
    this.router.navigate(['/register']);
  }

  goToHomePage() {
    this.router.navigate(['']);
  }

  search() {
    this.router.navigate(['/search'], {
      queryParams: { q: this.query.trim() },
    });
  }

  toggleCart() {
    this.showCart = !this.showCart;
  }
}
