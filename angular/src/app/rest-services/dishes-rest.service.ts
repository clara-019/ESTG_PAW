import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Dish } from '../../models/dish';
import { OrderBy } from '../../models/orderByEnum';
import { DoseType } from '../../models/doseTypeEnum';

const endpoint = 'http://localhost:3000/api/dishes';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class DishesRestService {
  constructor(private http: HttpClient) {}

  search(
    query: string,
    orderBy: OrderBy,
    doseType: DoseType,
    selectedCategories: string[],
    selectedRestaurant: string[]
  ): Observable<Dish[]> {
    const categoriesParams = selectedCategories
      .map((cat) => `categories=${encodeURIComponent(cat)}`)
      .join('&');
    const restaurantsParams = selectedRestaurant
      .map((res) => `restaurants=${encodeURIComponent(res)}`)
      .join('&');
    return this.http.get<Dish[]>(
      endpoint +
        `?search=${encodeURIComponent(query)}&orderBy=${encodeURIComponent(
          orderBy
        )}&doseType=${encodeURIComponent(
          doseType
        )}&${categoriesParams}&${restaurantsParams}`,
      httpOptions
    );
  }

  getRestaurantDishes(restaurantId: string): Observable<Dish[]> {
    return this.http.get<Dish[]>(
      `${endpoint}/getRestaurantDishes/${restaurantId}`,
      httpOptions
    );
  }

  getTopDishes(): Observable<Dish[]> {
    return this.http.get<Dish[]>(`${endpoint}/top-dishes`, httpOptions);
  }
}
