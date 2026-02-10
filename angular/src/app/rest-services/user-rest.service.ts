import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../models/user';

const endpoint = 'http://localhost:3000/api/user/';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class UserRestService {
  constructor(private http: HttpClient) {}

  getUser(): Observable<User> {
    return this.http.get<User>(endpoint + 'view', httpOptions);
  }
  updateUser(user: User): Observable<User> {
    return this.http.post<User>(endpoint + 'update', user, httpOptions);
  }
}
