import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../../models/order';

const endpoint = 'http://localhost:3000/api/orders';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class OrdersRestService {
  constructor(private http: HttpClient) {}

  getClientOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(endpoint + '/getAll', httpOptions);
  }
}
