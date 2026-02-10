import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CartItem } from '../../models/cartItem';

const endpoint = 'http://localhost:3000/api/stripe/create-checkout-session';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class StripeRestService {
  constructor(private http: HttpClient) {}

  checkout(cartItems: CartItem[], taxId: number | undefined): Observable<{ url: string }> {
    return this.http.post<{ url: string }>(
      endpoint,
      { cartItems: cartItems , taxId: taxId },
      httpOptions
    );
  }
}
