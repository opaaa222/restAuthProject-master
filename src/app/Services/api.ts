import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}

  register(data:any){
    return this.http.post('https://restaurantapi.stepacademy.ge/api/auth/register',data,{
      headers : {
        'X-API-KEY': '14c34c99-91b6-41a8-ad96-f4d3dc43e35b'
      }
    })
 
  }
  login(data:any){
     return this.http.post('https://restaurantapi.stepacademy.ge/api/auth/login',data,{
      headers : {
        'X-API-KEY': '14c34c99-91b6-41a8-ad96-f4d3dc43e35b'
      }
    })
  }


  verify(data:any){
    return this.http.put('https://restaurantapi.stepacademy.ge/api/auth/verify-email',data,{
      headers :{
        'X-API-KEY':'14c34c99-91b6-41a8-ad96-f4d3dc43e35b'
      }
    })
  }

  // http = inject(HttpClient)
}
