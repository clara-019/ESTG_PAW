import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CurrentUser } from '../../models/currentUser';

const endpoint = 'http://localhost:3000/api/auth/';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class AuthRestService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<CurrentUser> {
    return this.http.post<CurrentUser>(
      endpoint + 'login',
      { email: email, password: password },
      httpOptions
    );
  }

  register(
    name: string,
    email: string,
    contact: string,
    address: string,
    password: string
  ): Observable<CurrentUser> {
    return this.http.post<CurrentUser>(
      endpoint + 'register',
      {
        name: name,
        email: email,
        contact: contact,
        address: address,
        password: password,
      },
      httpOptions
    );
  }
}
