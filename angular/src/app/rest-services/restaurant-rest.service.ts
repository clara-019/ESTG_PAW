import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RestaurantName } from '../../models/restaurantName';
import { Restaurant } from '../../models/restaurant';

const endpoint = 'http://localhost:3000/api/restaurant/';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class RestaurantRestService {
  constructor(private http: HttpClient) {}

  getNames(): Observable<RestaurantName[]> {
    return this.http.get<RestaurantName[]>(endpoint + 'getNames', httpOptions);
  }

  getRestaurantById(id: string): Observable<Restaurant> {
    return this.http.get<Restaurant>(endpoint + id, httpOptions);
  }

  getTopRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(`${endpoint}/top-restaurants`, httpOptions);
  }
}
