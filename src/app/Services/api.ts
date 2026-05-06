import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly headers = { 'X-API-KEY': '14c34c99-91b6-41a8-ad96-f4d3dc43e35b' };

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post('https://restaurantapi.stepacademy.ge/api/auth/register', data, { headers: this.headers });
  }

  login(data: any) {
     return this.http.post('https://restaurantapi.stepacademy.ge/api/auth/login', data, { headers: this.headers });
  }

  verify(data: any) {
    return this.http.put('https://restaurantapi.stepacademy.ge/api/auth/verify-email', data, { headers: this.headers });
  }
}