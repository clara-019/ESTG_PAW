import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Menu } from '../../models/menu';

const endpoint = 'http://localhost:3000/api/menus/';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class MenuRestService {
  constructor(private http: HttpClient) {}

  getRestaurantMenus(id: string): Observable<Menu[]> {
    return this.http.get<Menu[]>(endpoint + id, httpOptions);
  }
}